import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";

import "./css/index";
import AlluvialHomepage from "./pages/view/alluvialHomePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index path="/" element={<AlluvialHomepage />} />
      </Routes>
    </BrowserRouter>
  );
}

/** Main Start */
window.onload = () => {
  ReactDOM.createRoot(document.body).render(<App />);
};
