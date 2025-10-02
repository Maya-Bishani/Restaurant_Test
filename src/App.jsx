import { BrowserRouter, Routes, Route } from "react-router-dom";
import CategoriesPage from "./Pages/CategoriesPage";
import ItemsPage from "./Pages/ItemsPage";
import { CartProvider } from "./Context/Cartcontext";
export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CategoriesPage />} />
          <Route path="/category/:categoryId" element={<ItemsPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
