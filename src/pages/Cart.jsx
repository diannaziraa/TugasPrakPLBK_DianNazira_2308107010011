import { useCart } from "../context/CartContext";

export default function Cart(){

  const { items, totalPrice, addItem, removeItem, deleteItem, clearCart } = useCart();

  if(items.length === 0){
    return(
      <div className="cart-empty">
        <h2>Keranjang Kosong</h2>
      </div>
    )
  }

  return(

    <div className="cart-container">

      <h2 className="cart-title">Keranjang Belanja</h2>

      <div className="cart-list">

        {items.map((item)=>(
          
          <div key={item.id} className="cart-item">

            <img
              src={item.image}
              alt={item.title}
              className="cart-img"
            />

            <div className="cart-info">
              <h3>{item.title}</h3>
              <p className="cart-price">${item.price}</p>
            </div>

            <div className="cart-qty">
              <button onClick={()=>removeItem(item.id)} className="qty-btn">-</button>
              <span className="qty-number">{item.quantity}</span>
              <button onClick={()=>addItem(item)} className="qty-btn">+</button>
            </div>

            {/* 🔥 BUTTON HAPUS */}
            <button 
              onClick={()=>deleteItem(item.id)} 
              className="delete-btn"
            >
              Hapus
            </button>

          </div>

        ))}

      </div>

      <div className="cart-footer">

        <h3>Total: ${totalPrice.toFixed(2)}</h3>

        <button className="clear-btn" onClick={clearCart}>
          Kosongkan Cart
        </button>

      </div>

    </div>

  )
}