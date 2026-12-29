import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

// React 애플리케이션 실행
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* React Router 기능 활성화 */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
