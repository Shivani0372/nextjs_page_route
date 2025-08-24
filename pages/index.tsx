import Link from "next/link";
import { useCart } from "../context/cartContext";

export default function Home() {
  const { cartItems } = useCart();

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link href="/" className="navbar-brand">MyShop</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link href="/" className="nav-link">Home</Link>
              </li>
              <li className="nav-item">
                <Link href="/products" className="nav-link">Products</Link>
              </li>
              <li className="nav-item">
                <Link href="/about" className="nav-link">About</Link>
              </li>
              <li className="nav-item">
                <Link href="/contact" className="nav-link">Contact</Link>
              </li>
              <li className="nav-item">
                <Link href="/cart" className="nav-link">
                  🛒 Cart ({cartItems.length})
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container text-center mt-5">
        <h1 className="display-4 fw-bold">Welcome to MyShop</h1>
        <p className="lead">The best products at the best prices 🚀</p>
        <Link href="/products" className="btn btn-primary mt-3">Shop Now</Link>
      </div>
    </div>
  );
}
