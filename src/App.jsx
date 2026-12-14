import { Link, Route, Routes } from "react-router-dom";
import Navbar from "./navbar";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import ContactPage from "./pages/ContactPage";

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<section className="page container"><h1>Page not found</h1><Link className="button button-dark" to="/">Back to home</Link></section>} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="brand footer-brand">ShopNest</span>
          <p>Thoughtful finds for everyday living.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
