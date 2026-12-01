import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const root = document.getElementById("root")!;
const app = <StrictMode><App path={window.location.pathname} /></StrictMode>;
if (root.dataset.prerendered === window.location.pathname.replace(/\/+$/, "") + "/") {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
