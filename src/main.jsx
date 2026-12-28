import React from "react";
import ReactDOM from "react-dom/client";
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

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
