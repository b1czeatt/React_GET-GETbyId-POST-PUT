import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import AllPizza from "./pages/AllPizza";
import { BrowserRouter, Routes, Route } from "react-router";
import { ToastContainer } from "react-toastify";
import OnePizza from "./pages/OnePizza";
import EditPizza from "./pages/EditPizza";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AllPizza />} />
        <Route path="*" element={<h1>404 PAGE NOT FOUND</h1>} />
        <Route path="/pizza/:id" element={<OnePizza />} />
        <Route path="/edit-pizza/:id" element={<EditPizza/>}/>
      </Routes>
    </BrowserRouter>
    <ToastContainer />
  </StrictMode>
);
 