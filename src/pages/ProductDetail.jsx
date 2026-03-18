import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getProductById } from "../services/api";
import Loading from "../components/Loading";

export default function ProductDetail(){

  const { id } = useParams();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    const fetchData = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error("Gagal ambil detail:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  },[id]);

  if(loading) return <Loading />;
  if(!product) return <h2>Produk tidak ditemukan</h2>;

  return(

    <div className="detail-container">

      <div className="detail-card">

        <div className="detail-image">
          <img
            src={product.image}
            alt={product.title}
          />
        </div>

        <div className="detail-info">

          <h2 className="detail-title">
            {product.title}
          </h2>

          <p className="detail-price">
            ${product.price}
          </p>

          <p className="detail-desc">
            {product.description}
          </p>

          <div className="detail-buttons">

            <button
              className="add-cart-btn"
              onClick={()=>addItem(product)}
            >
              + Tambah ke Cart
            </button>

          </div>

        </div>

      </div>

    </div>

  )
}