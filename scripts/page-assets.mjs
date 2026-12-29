const pages = {
  '/': 'Home', '/pilot': 'Pilot', '/explore-demo': 'ExploreDemo',
  '/about': 'About', '/hoa-maintenance': 'Solution', '/reserve-planning': 'Solution',
  '/multifamily-cmms': 'Solution',
  '/asset-inventory-template': 'AssetInventoryTemplate',
  '/multifamily-preventive-maintenance-checklist': 'MaintenanceChecklist',
  '/inspection-to-work-order': 'InspectionWalkthrough',
  '/support': 'Support', '/quickstart': 'QuickStart', '/privacy': 'Privacy',
  '/careers': 'Careers', '/register': 'Register', '/login': 'Login', '/pages/logos': 'Logos',
};

export function pageAssets(manifest, path) {
  const name = path === '/resources' || path.startsWith('/resources/') ? 'Resources' : pages[path];
  if (!name) return { styles: [], entry: null };
  const key = 'src/pages/' + name + '.jsx';
  if (!manifest[key]) throw new Error('Missing client asset manifest entry for ' + path);
  const styles = new Set();
  const visited = new Set();
  function collect(source) {
    if (visited.has(source)) return;
    visited.add(source);
    const entry = manifest[source];
    if (!entry) throw new Error('Missing manifest dependency: ' + source);
    for (const dependency of entry.imports || []) collect(dependency);
    for (const css of entry.css || []) styles.add(css);
  }
  collect(key);
  return { styles: [...styles], entry: manifest[key].file };
}
