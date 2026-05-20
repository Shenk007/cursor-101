import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* 使用 HashRouter 以便在 GitHub Pages 等静态托管下正常路由 */}
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
);
