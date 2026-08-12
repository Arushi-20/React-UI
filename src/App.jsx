import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./components/HomePage";
import ProductPage from "./components/ProductPage";
import FeaturesPage from "./components/FeaturesPage";
import SolutionsPage from "./components/SolutionsPage";
import ResourcesPage from "./components/ResourcesPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/features" element={<FeaturesPage/>} />
        <Route path="/solutions" element={<SolutionsPage/>} />
        <Route path="/resources" element={<ResourcesPage/>} />
      </Routes>
    </BrowserRouter>
  );
}