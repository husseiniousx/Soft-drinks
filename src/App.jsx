import { NavLink, Routes, Route } from "react-router-dom";
import Catalog from "./pages/Catalog.jsx";
import Cart from "./pages/Cart.jsx";
import Product from "./pages/Product.jsx";
import useCart from "./hooks/useCart.js";

export default function App() {
  const { cartCount } = useCart(); // read-only to show count badge

  const link = ({ isActive }) =>
    `px-3 py-1.5 rounded ${isActive ? "bg-slate-900 text-white" : "hover:bg-slate-200"}`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <NavLink to="/" className="font-extrabold text-lg">🥤 FizzMart</NavLink>
          <nav className="flex gap-2 items-center">
            <NavLink to="/" className={link} end>Shop</NavLink>
            <NavLink to="/cart" className={link}>
              Cart {cartCount ? <span className="ml-1 text-xs bg-slate-900 text-white rounded px-2 py-0.5">{cartCount}</span> : null}
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Catalog />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>

      <footer className="text-center text-sm text-slate-500 py-6">© {new Date().getFullYear()} FizzMart</footer>
    </div>
  );
}
