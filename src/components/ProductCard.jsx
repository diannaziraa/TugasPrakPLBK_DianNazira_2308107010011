import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {

  const { addItem } = useCart();

  return (

    <div className="product-card">

      {/* IMAGE */}
      <img
        src={product.image}
        alt={product.title}
        className="product-img"
      />

      {/* TITLE */}
      <h3 className="product-title">
        {product.title}
      </h3>

      {/* CATEGORY 🔥 */}
      <p className="product-category">
        {product.category}
      </p>

      {/* PRICE */}
      <p className="product-price">
        ${product.price}
      </p>

      {/* BUTTON */}
      <div className="product-buttons">

        <Link
          to={`/product/${product.id}`}
          className="detail-btn"
        >
          Detail
        </Link>

        <button
          onClick={() => addItem(product)}
          className="cart-btn"
        >
          + Cart
        </button>

      </div>

    </div>

  );
}