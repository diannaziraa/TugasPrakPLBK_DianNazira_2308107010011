import { useState } from "react";
import { useCart } from "../context/CartContext";
import CheckoutForm from "../components/CheckoutForm"; 

export default function Cart(){
  const { items, totalPrice, addItem, removeItem, deleteItem, clearCart } = useCart();
  const [activeCheckout, setActiveCheckout] = useState(null);
  const [isAllCheckout, setIsAllCheckout] = useState(false);

  const handleCheckoutAll = () => {
    setIsAllCheckout(true);
    setActiveCheckout(null);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  if(items.length === 0){
    return(
      <div style={{ padding: '100px 0', textAlign: 'center' }}>
        <div style={{ fontSize: '60px' }}>🛒</div>
        <h2 style={{ color: '#555' }}>Keranjang Belanja Kosong</h2>
      </div>
    )
  }

  return(
    <div style={{ background: '#f5f5f5', minHeight: '100vh', padding: '20px 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        
        <h2 style={{ textAlign: 'center', fontSize: '24px', color: '#333', marginBottom: '30px' }}>
          Keranjang Belanja
        </h2>

        <div className="cart-list">
          {items.map((item)=>(
            <div key={item.id} style={{ background: '#fff', marginBottom: '15px', borderRadius: '4px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', padding: '25px', gap: '20px', alignItems: 'center' }}>
                <img src={item.image} alt={item.title} style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
                
                <div style={{ flex: 2, textAlign: 'left' }}>
                  <h3 style={{ fontSize: '16px', margin: '0 0 10px 0' }}>{item.title}</h3>
                  <p style={{ color: '#ee4d2d', fontWeight: 'bold', fontSize: '18px' }}>${item.price}</p>
                </div>

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '15px' }}>
                  <div style={{ display: 'flex', border: '1px solid #ddd' }}>
                    <button onClick={()=>removeItem(item.id)} style={styles.qtyBtn}>-</button>
                    <span style={styles.qtyVal}>{item.quantity}</span>
                    <button onClick={()=>addItem(item)} style={styles.qtyBtn}>+</button>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <button 
                      onClick={() => {
                        setActiveCheckout(activeCheckout === item.id ? null : item.id);
                        setIsAllCheckout(false);
                      }}
                      style={{ background: 'none', border: 'none', color: '#0055aa', cursor: 'pointer' }}
                    >
                      {activeCheckout === item.id ? 'Tutup' : 'Checkout'}
                    </button>
                    <button onClick={()=>deleteItem(item.id)} style={{ background: 'none', border: 'none', color: '#ee4d2d', cursor: 'pointer' }}>Hapus</button>
                  </div>
                </div>
              </div>

              {activeCheckout === item.id && (
                <div style={{ background: '#fffcf5', borderTop: '1px dashed #ee4d2d' }}>
                  <CheckoutForm onOrderSuccess={() => {
                    setTimeout(() => {
                      deleteItem(item.id);
                      setActiveCheckout(null);
                    }, 4000);
                  }} />
                </div>
              )}
            </div>
          ))}
        </div>

        {isAllCheckout && (
          <div style={{ marginTop: '30px', border: '2px solid #ee4d2d', borderRadius: '4px', overflow: 'hidden', background: '#fff' }}>
            <div style={{ background: '#ee4d2d', color: '#fff', padding: '10px 20px', fontWeight: 'bold', textAlign: 'left' }}>
              Checkout Semua ({items.length} Barang sekaligus)
            </div>
            <CheckoutForm onOrderSuccess={() => {
              setTimeout(() => {
                clearCart();
                setIsAllCheckout(false);
              }, 5000);
            }} />
          </div>
        )}

        <div style={styles.footer}>
          <button onClick={clearCart} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#555' }}>Hapus Semua Produk</button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
            <span style={{ fontSize: '16px' }}>Total Harga: <strong style={{ color: '#ee4d2d', fontSize: '24px' }}>${totalPrice.toFixed(2)}</strong></span>
            <button onClick={handleCheckoutAll} style={styles.mainCheckoutBtn}>Checkout Semua</button>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  qtyBtn: { padding: '5px 12px', background: '#fff', border: 'none', cursor: 'pointer' },
  qtyVal: { padding: '5px 20px', borderLeft: '1px solid #ddd', borderRight: '1px solid #ddd', minWidth: '30px', textAlign: 'center' },
  footer: { 
    background: '#fff', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', 
    alignItems: 'center', position: 'sticky', bottom: 0, boxShadow: '0 -2px 10px rgba(0,0,0,0.05)', marginTop: '30px'
  },
  mainCheckoutBtn: { 
    background: '#ee4d2d', color: '#fff', border: 'none', padding: '15px 45px', 
    fontWeight: 'bold', fontSize: '16px', cursor: 'pointer', borderRadius: '2px' 
  }
};