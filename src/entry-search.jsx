import { renderToString } from 'react-dom/server';
import { Suspense } from 'react';
import { StaticRouter } from 'react-router-dom/server';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Resources from './pages/Resources';
import About from './pages/About';
import Solution from './pages/Solution';
import AssetInventoryTemplate from './pages/AssetInventoryTemplate';
import MaintenanceChecklist from './pages/MaintenanceChecklist';
import InspectionWalkthrough from './pages/InspectionWalkthrough';
import Pilot from './pages/Pilot';
import ExploreDemo from './pages/ExploreDemo';
import Support from './pages/Support';
import Privacy from './pages/Privacy';
import Careers from './pages/Careers';
import QuickStart from './pages/QuickStart';
import { PricingWizardProvider } from './components/pricing-wizard/PricingWizardContext';

// Render the same public components as the browser without running browser effects.
export function render(path) {
  return renderToString(
    <StaticRouter location={path}>
      <PricingWizardProvider>
        <Suspense fallback={null}><Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/hoa-maintenance" element={<Solution />} />
          <Route path="/reserve-planning" element={<Solution />} />
          <Route path="/multifamily-cmms" element={<Solution />} />
          <Route path="/asset-inventory-template" element={<AssetInventoryTemplate />} />
          <Route path="/multifamily-preventive-maintenance-checklist" element={<MaintenanceChecklist />} />
          <Route path="/inspection-to-work-order" element={<InspectionWalkthrough />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:slug" element={<Resources />} />
          <Route path="/pilot" element={<Pilot />} />
          <Route path="/explore-demo" element={<ExploreDemo />} />
          <Route path="/support" element={<Support />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/quickstart" element={<QuickStart />} />
        </Routes></Suspense>
      </PricingWizardProvider>
    </StaticRouter>
  );
}
