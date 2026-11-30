import axios from 'axios';
import {createCommunicationsClient,communicationsEndpoint} from './communicationsCore.js';
const override=import.meta.env.VITE_COMMUNICATIONS_URL;
const hash=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),b=>b.toString(16).padStart(2,'0')).join('');
const client=createCommunicationsClient({namespace:'paf-public-comms-v1',hash,uuid:()=>crypto.randomUUID(),
  storage:{getItem:key=>localStorage.getItem(key),setItem:(key,value)=>localStorage.setItem(key,value)},
  lock:(key,fn)=>{if(!navigator.locks)throw Error('Please use an up-to-date browser to send this message safely.');return navigator.locks.request(key,fn);}});
export function sendCommunication(base,path,payload,operationId){const url=communicationsEndpoint(base,override)+path;
  return client.send({url,path,body:payload,operationId,region:payload.host||'',identity:[payload.newUserId||'',payload.to||'',payload.client||''],
    supportsReceipts:!!override&&new URL(url).origin===new URL(override).origin,
    transport:key=>axios.post(url,payload,{headers:{'Idempotency-Key':key}})});}
