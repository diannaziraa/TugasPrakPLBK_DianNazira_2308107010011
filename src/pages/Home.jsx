import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Home(){

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const { addItem } = useCart();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  // 🔍 FILTER SEARCH
  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  if(loading){
    return <h2 className="page-title">Loading...</h2>;
  }

  return(

    <div className="container">

      {/* HERO */}
      <div className="hero">
        <h1>Temukan Produk Favoritmu 🛍</h1>
        <p>Harga terbaik, kualitas terjamin, belanja jadi lebih mudah!</p>
      </div>

      {/* SEARCH 🔥 */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Cari produk..."
          className="search-input"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />
      </div>

      {/* TITLE */}
      <h2 className="page-title">
        Daftar Produk
      </h2>

      {/* GRID */}
      <div className="product-grid">

        {filteredProducts.map((product)=>(

          <div key={product.id} className="product-card">

            <img
              src={product.image}
              alt={product.title}
              className="product-img"
            />

            <h3 className="product-title">
              {product.title}
            </h3>

            <p className="product-price">
              ${product.price}
            </p>

            <div className="product-buttons">

              <Link
                to={`/product/${product.id}`}
                className="detail-btn"
              >
                Detail
              </Link>

              <button
                onClick={()=>addItem(product)}
                className="cart-btn"
              >
                + Cart
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  )
}