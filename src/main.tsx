import React from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import "./styles.css";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element not found");
}

// The router renders its own head tags, so drop the prerendered copies (see seo-plugin.ts).
document.querySelectorAll("[data-seo]").forEach((element) => element.remove());

createRoot(rootElement).render(<RouterProvider router={getRouter()} />);
