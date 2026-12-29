import { lazy, Suspense, useState } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import NotFound from "./pages/NotFound";
import AuthContext from "./auth/context";
import SearchLayout from "./components/SearchLayout";
import { PricingWizardProvider, usePricingWizard } from "./components/pricing-wizard/PricingWizardContext";
import "./App.css";

const Resources = lazy(() => import("./pages/Resources"));
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Solution = lazy(() => import("./pages/Solution"));
const AssetInventoryTemplate = lazy(() => import("./pages/AssetInventoryTemplate"));
const MaintenanceChecklist = lazy(() => import("./pages/MaintenanceChecklist"));
const InspectionWalkthrough = lazy(() => import("./pages/InspectionWalkthrough"));
const Register = lazy(() => import("./pages/Register"));
const Login = lazy(() => import("./pages/Login"));
const QuickStart = lazy(() => import("./pages/QuickStart"));
const Support = lazy(() => import("./pages/Support"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Careers = lazy(() => import("./pages/Careers"));
const Logos = lazy(() => import("./pages/Logos"));
const PublicQuotePage = lazy(() => import("./components/pricing-wizard/PublicQuotePage"));
const NewsletterViewer = lazy(() => import("./pages/NewsletterViewer"));
const SocialRedirect = lazy(() => import("./pages/SocialRedirect"));
const ExploreDemo = lazy(() => import("./pages/ExploreDemo"));
const Pilot = lazy(() => import("./pages/Pilot"));
const PricingWizardModal = lazy(() => import("./components/pricing-wizard/PricingWizardModal")
  .then(module => ({ default: module.PricingWizardModal })));

function DeferredPricingWizard() {
  const { isOpen } = usePricingWizard();
  return isOpen ? <Suspense fallback={null}><PricingWizardModal /></Suspense> : null;
}

function App() {
  const [user, setUser] = useState();
  const router = createBrowserRouter([{
    element: <SearchLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/explore-demo", element: <ExploreDemo /> },
      { path: "/pilot", element: <Pilot /> },
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/hoa-maintenance", element: <Solution /> },
      { path: "/reserve-planning", element: <Solution /> },
      { path: "/multifamily-cmms", element: <Solution /> },
      { path: "/asset-inventory-template", element: <AssetInventoryTemplate /> },
      { path: "/multifamily-preventive-maintenance-checklist", element: <MaintenanceChecklist /> },
      { path: "/inspection-to-work-order", element: <InspectionWalkthrough /> },
      { path: "/resources", element: <Resources /> },
      { path: "/resources/:slug", element: <Resources /> },
      { path: "/quickstart", element: <QuickStart /> },
      { path: "/support", element: <Support /> },
      { path: "/privacy", element: <Privacy /> },
      { path: "/careers", element: <Careers /> },
      { path: "/pages/logos", element: <Logos /> },
      { path: "/linkedin", element: <Navigate replace to="/social/linkedin" /> },
      { path: "/social", element: <SocialRedirect /> },
      { path: "/social/:source", element: <SocialRedirect /> },
      { path: "/pricing/quote/:id", element: <PublicQuotePage /> },
      { path: "/news-letter", element: <NewsletterViewer /> },
      { path: "/news-letter/view/:slug", element: <NewsletterViewer /> },
      { path: "*", element: <NotFound /> },
    ],
  }]);

  return (
    <PricingWizardProvider>
      <AuthContext.Provider value={{ user, setUser }}>
        <RouterProvider router={router} />
        <DeferredPricingWizard />
      </AuthContext.Provider>
    </PricingWizardProvider>
  );
}

export default App;
