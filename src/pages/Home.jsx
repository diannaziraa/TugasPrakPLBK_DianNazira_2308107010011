import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import SearchBar from "../components/SearchBar";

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

  // 🔍 FILTER PRODUK
  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  if(loading){
    return <h2 className="page-title">Loading...</h2>;
  }

  return(

    <div className="container">

      {/* HERO SECTION */}
      <div className="hero">
        <h1>Temukan Produk Favoritmu 🛍</h1>
        <p>Harga terbaik, kualitas terjamin, belanja jadi lebih mudah!</p>
      </div>

      {/* SEARCH BAR (WAJIB SESUAI TUGAS) */}
      <SearchBar search={search} setSearch={setSearch} />

      {/* TITLE */}
      <h2 className="page-title">
        Daftar Produk
      </h2>

      {/* PRODUCT GRID */}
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