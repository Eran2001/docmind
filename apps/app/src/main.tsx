import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@fontsource-variable/host-grotesk";
import "@fontsource-variable/newsreader/opsz.css";
import "./index.css";
import App from "./App";
import { installClickRipple } from "./lib/click-ripple";
import "./lib/form-messages";

installClickRipple();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
