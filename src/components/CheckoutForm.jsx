import { useState, useEffect } from "react";
import { z } from "zod";
import dayjs from "dayjs";

const checkoutSchema = z.object({
  nama: z.string().min(3, "Nama terlalu pendek"),
  alamat: z.string().min(10, "Alamat harus lengkap (min. 10 karakter)"),
  telepon: z.string().min(10, "No. Telepon tidak valid").regex(/^[0-9]+$/, "Gunakan angka saja"),
});

export default function CheckoutForm({ onOrderSuccess }) {
  const [formData, setFormData] = useState({ nama: "", alamat: "", telepon: "" });
  const [errors, setErrors] = useState({});
  const [orderSummary, setOrderSummary] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem("shopee_history")) || [];
    setHistory(savedHistory);
  }, []);

  const handleSelectHistory = (item) => {
    setFormData({
      nama: item.nama,
      alamat: item.alamat,
      telepon: item.telepon
    });
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = checkoutSchema.safeParse(formData);
    
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      setOrderSummary(null);
    } else {
      const tglOrder = dayjs().format('DD MMM YYYY, HH:mm');
      const estimasiTiba = dayjs().add(5, 'day').format('DD MMM YYYY');

      const currentOrder = {
        id: Date.now(),
        nama: formData.nama,
        alamat: formData.alamat,
        telepon: formData.telepon,
        tgl: tglOrder,
        estimasi: estimasiTiba
      };

      setOrderSummary(currentOrder);
      
      // LOGIKA ANTI-DUPLIKAT: Hapus entri jika nama & alamat sama persis
      const filteredHistory = history.filter(h => 
        !(h.nama.toLowerCase() === currentOrder.nama.toLowerCase() && 
          h.alamat.toLowerCase() === currentOrder.alamat.toLowerCase())
      );

      const newHistory = [currentOrder, ...filteredHistory].slice(0, 3);
      setHistory(newHistory);
      localStorage.setItem("shopee_history", JSON.stringify(newHistory));

      setErrors({});
      if (onOrderSuccess) onOrderSuccess();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.addressHeader}>
        <span>📍 Alamat Pengiriman</span>
      </div>

      {!orderSummary ? (
        <div style={{ padding: '20px' }}>
          {history.length > 0 && (
            <div style={styles.historySection}>
              <p style={styles.historyTitle}>📜 Klik alamat untuk mengisi otomatis:</p>
              <div style={styles.historyGrid}>
                {history.map((item) => (
                  <div 
                    key={item.id} 
                    style={styles.historyCard} 
                    onClick={() => handleSelectHistory(item)}
                  >
                    <p style={{ margin: 0, fontSize: '12px' }}><strong>{item.nama}</strong></p>
                    <p style={styles.historyAddressText}>{item.alamat}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={styles.row}>
              <div style={{ flex: 1 }}>
                <input 
                  placeholder="Nama Lengkap" 
                  style={styles.input} 
                  value={formData.nama}
                  onChange={(e) => setFormData({...formData, nama: e.target.value})} 
                />
                {errors.nama && <p style={styles.errorText}>{errors.nama[0]}</p>}
              </div>
              <div style={{ flex: 1 }}>
                <input 
                  placeholder="Nomor Telepon" 
                  style={styles.input} 
                  value={formData.telepon}
                  onChange={(e) => setFormData({...formData, telepon: e.target.value})} 
                />
                {errors.telepon && <p style={styles.errorText}>{errors.telepon[0]}</p>}
              </div>
            </div>
            <textarea 
              placeholder="Detail Alamat Lengkap..." 
              style={styles.textarea} 
              value={formData.alamat}
              onChange={(e) => setFormData({...formData, alamat: e.target.value})} 
            />
            {errors.alamat && <p style={styles.errorText}>{errors.alamat[0]}</p>}
            <button type="submit" style={styles.shopeeBtn}>Buat Pesanan Sekarang</button>
          </form>
        </div>
      ) : (
        <div style={styles.successBox}>
          <div style={styles.successHeader}>
             <span style={{ fontSize: '24px' }}>✅</span>
             <h3 style={{ margin: 0, color: '#2ecc71' }}>Checkout Berhasil!</h3>
          </div>
          <div style={styles.detailCard}>
            <p>Penerima: <strong>{orderSummary.nama}</strong></p>
            <p>Waktu: {orderSummary.tgl} WIB</p>
            <div style={styles.deliveryInfo}>
               <span style={{ fontSize: '20px' }}>🚚</span>
               <div>
                  <p style={{ margin: 0, fontSize: '11px', color: '#888' }}>Estimasi Paket Tiba:</p>
                  <p style={{ margin: 0, fontWeight: 'bold', color: '#ee4d2d' }}>{orderSummary.estimasi}</p>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { marginTop: '10px', background: '#fff', borderTop: '4px solid #ee4d2d' },
  addressHeader: { padding: '15px 25px', color: '#ee4d2d', fontWeight: 'bold', borderBottom: '1px dashed #ddd', textAlign: 'left' },
  row: { display: 'flex', gap: '15px', marginBottom: '15px' },
  input: { width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '3px', boxSizing: 'border-box' },
  textarea: { width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '3px', minHeight: '80px', boxSizing: 'border-box', fontFamily: 'inherit' },
  shopeeBtn: { width: '100%', marginTop: '15px', padding: '15px', background: '#ee4d2d', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' },
  errorText: { color: '#ee4d2d', fontSize: '12px', marginTop: '5px', textAlign: 'left' },
  historySection: { marginBottom: '20px', paddingBottom: '15px', borderBottom: '1px solid #eee', textAlign: 'left' },
  historyTitle: { fontSize: '12px', color: '#ee4d2d', marginBottom: '10px', fontWeight: '500' },
  historyGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' },
  historyCard: { padding: '10px', background: '#fff', border: '1px solid #ee4d2d', borderRadius: '4px', cursor: 'pointer' },
  historyAddressText: { margin: 0, fontSize: '11px', color: '#777', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  successBox: { padding: '30px', background: '#f6ffed', textAlign: 'center' },
  successHeader: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginBottom: '20px' },
  detailCard: { background: '#fff', padding: '20px', border: '1px solid #e8e8e8', borderRadius: '8px', textAlign: 'left', maxWidth: '400px', margin: '0 auto' },
  deliveryInfo: { display: 'flex', alignItems: 'center', gap: '15px', marginTop: '15px', padding: '12px', background: '#fffcf5', border: '1px solid #ffe58f', borderRadius: '6px' }
};