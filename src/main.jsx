import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import { trackAiReferral } from "./lib/aiReferrals.js";
trackAiReferral();

// Import fonts
import "@fontsource/roboto/latin-400.css";
import "@fontsource/roboto/latin-500.css";
import "@fontsource/roboto/latin-700.css";
import "@fontsource/funnel-display/latin-300.css";
import "@fontsource/funnel-display/latin-400.css";
import "@fontsource/funnel-display/latin-500.css";
import "@fontsource/funnel-display/latin-700.css";

import "./index.css";

const root = document.getElementById("root");
const application = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
// Keep generated public content visible while lazy route code loads. Empty
// utility shells still mount normally; the server render shares the boundary.
if (root.hasChildNodes() && document.getElementById('page-schema')) hydrateRoot(root, application);
else createRoot(root).render(application);
