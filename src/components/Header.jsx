import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header(){

  const { totalItems } = useCart();

  return(

    <header className="header">

      <div className="logo-area">
        <h1 className="logo">🛍 CBSE Store</h1>
        <p className="tagline">Belanja Mudah & Cepat 🚀</p>
      </div>

      <nav className="nav">

        <Link to="/" className="nav-link">
          Home
        </Link>

        <Link to="/cart" className="nav-link cart-link">
          Cart
          <span className="cart-badge">
            {totalItems}
          </span>
        </Link>

      </nav>

    </header>

  )
}