import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import AppRender from "./App-render";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <AppRender />
  </StrictMode>
);
