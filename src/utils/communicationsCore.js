// Shared caller protocol v1. Sync copies with scripts/sync-callers.cjs.
export function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map(k=>[k,stable(value[k])]));
  return value;
}
const clean = value => String(value || '').trim().replace(/\/+$/,'');
export function communicationsEndpoint(current, override, kind='email') {
  const base=clean(current), target=clean(override);
  if (!target) return base;
  const parsed=new URL(target);
  if (parsed.origin!==target || parsed.username || parsed.password ||
      (parsed.protocol!=='https:' && !(parsed.protocol==='http:' && ['localhost','127.0.0.1','[::1]'].includes(parsed.hostname)))) throw new Error('Invalid Communications origin.');
  // Only migrate known legacy destinations. Keep custom tenants/local testing intact.
  const legacy=kind==='push' ? ['https://notifications.predictaf.com/notify','http://notifications.predictaf.com/notify']
    : ['https://email.predictaf.com','http://email.predictaf.com'];
  if (!base || legacy.includes(base) || base===target || base===target+'/notify') return target+(kind==='push'?'/notify':'');
  return base;
}
export function deliveryError(code, receipt) {
  const text = code==='COMMUNICATIONS_STORAGE_UNAVAILABLE'
    ? 'This attempt was stopped because its delivery record could not be saved or read safely. Please check device storage before trying again.'
    : 'Delivery could not be confirmed. Please ask your administrator to check before sending again.';
  return Object.assign(new Error(text+(receipt?' Reference: '+receipt:'')),{code,receipt,communications:true});
}

// Save identity and fingerprints only, never the message, password or tokens.
// A failed/unfinished action keeps its key across restarts. No automatic retry.
export function createCommunicationsClient({storage,hash,uuid,namespace,lock=(_key,fn)=>fn()}) {
  const inflight=new Map();
  async function send({url,path,body,identity,operationId,region='',supportsReceipts=false,transport}) {
    const slot=namespace+':'+await hash(JSON.stringify(stable([path,region,operationId||identity])));
    const fingerprint=await hash(JSON.stringify(stable(body)));
    const singleflight=slot+':'+fingerprint;
    if(inflight.has(singleflight))return inflight.get(singleflight);
    // Different payloads in the same action are serialized too, so an uncertain
    // submission cannot be bypassed just by editing the message or recipients.
    const previous=inflight.get(slot)||Promise.resolve();
    const task=previous.catch(()=>{}).then(()=>lock(slot,async()=>{
      const origin=new URL(url).origin;
      let record;
      try {const raw=await storage.getItem(slot);record=raw?JSON.parse(raw):null;}
      catch {throw deliveryError('COMMUNICATIONS_STORAGE_UNAVAILABLE');}
      if(record && (!['pending','done'].includes(record.state) ||
        typeof record.key!=='string' || !/^[A-Za-z0-9][A-Za-z0-9._:-]{7,127}$/.test(record.key) ||
        typeof record.fingerprint!=='string' || !record.fingerprint ||
        typeof record.origin!=='string' || typeof record.canReplay!=='boolean'))throw deliveryError('COMMUNICATIONS_STORAGE_UNAVAILABLE');
      if(record?.state==='pending' || record?.state==='done'&&operationId) {
        if(record.fingerprint!==fingerprint)throw deliveryError('IDEMPOTENCY_CONFLICT',record.receipt);
        if(record.state==='done')return {status:200,data:{ok:true,success:true,duplicate:true},headers:{}};
        if(record.origin!==origin || record.blocked || !record.canReplay)throw deliveryError('DELIVERY_REVIEW_REQUIRED',record.receipt);
      } else {
        const key=operationId?'paf-'+await hash(JSON.stringify([namespace,path,region,operationId])):uuid();
        record={key,fingerprint,origin,state:'pending',canReplay:supportsReceipts,createdAt:new Date().toISOString()};
      }
      async function save() {try{await storage.setItem(slot,JSON.stringify(record));}catch{throw deliveryError('COMMUNICATIONS_STORAGE_UNAVAILABLE');}}
      await save(); // Must complete before any network side effect.
      let response;
      try {response=await transport(record.key);}
      catch(error) {
        // Axios rejects non-2xx responses; retain the same outcome contract as fetch.
        if(error.response)response=error.response;
        else throw deliveryError('DELIVERY_REVIEW_REQUIRED',record.receipt);
      }
      record.receipt=response.headers?.['x-request-receipt'] || response.headers?.get?.('x-request-receipt') || record.receipt;
      if(response.status<200 || response.status>=300 || response.data?.success===false || response.data?.ok===false || response.data?.errors?.length) {
        record.blocked=response.status===409 || !record.canReplay || response.status>=200&&response.status<300;
        try {await save();}catch {throw deliveryError('DELIVERY_REVIEW_REQUIRED',record.receipt);}
        throw deliveryError(response.status===409?'DELIVERY_REVIEW_REQUIRED':'COMMUNICATIONS_DELIVERY_FAILED',record.receipt);
      }
      record.state='done';record.completedAt=new Date().toISOString();
      try {await save();}catch {throw deliveryError('DELIVERY_REVIEW_REQUIRED',record.receipt);}
      return response;
    }));
    inflight.set(slot,task);inflight.set(singleflight,task);
    try{return await task;}finally{if(inflight.get(slot)===task)inflight.delete(slot);inflight.delete(singleflight);}
  }
  return {send};
}
