import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { Copy, Minus, Plus, X } from "lucide-react";
import { menu, type Dish } from "./content/site";

const OrderContext = createContext<(dish?: Dish) => void>(() => {});

export function OrderButton({ children, variant = "", dish }: {
  children: ReactNode;
  variant?: string;
  dish?: Dish;
}) {
  const openOrder = useContext(OrderContext);
  return (
    <button className={`button ${variant}`} aria-haspopup="dialog" onClick={() => openOrder(dish)}>
      {children}
    </button>
  );
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const message = useRef<HTMLTextAreaElement>(null);
  const [dish, setDish] = useState(menu[0]);
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState("");
  const note = `Halo Abati, saya mau pesan ${quantity} porsi ${dish.name}. Apakah tersedia? Berapa total harganya?`;

  function openOrder(item = menu[0]) {
    if (item !== dish) setQuantity(1);
    setDish(item);
    setFeedback("");
    dialog.current?.showModal();
  }

  function adjust(change: number) {
    setQuantity((n) => n + change);
    setFeedback("");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(note);
      setFeedback("Catatan tersalin. Pesanan belum dikirim.");
    } catch {
      message.current?.focus();
      message.current?.select();
      setFeedback("Salin teks yang dipilih secara manual.");
    }
  }

  return (
    <OrderContext.Provider value={openOrder}>
      {children}
      <dialog ref={dialog} aria-labelledby="order-title" onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}>
        <div className="order-sheet">
          <button className="square close" aria-label="Tutup pesanan" onClick={() => dialog.current?.close()}><X /></button>
          <h2 id="order-title">Catatan pesanan</h2>
          <p>Kontak resmi Abati belum tersedia. Kamu bisa menyalin catatan ini untuk dikirim nanti.</p>
          <div className="quantity">
            <strong>{dish.name}</strong>
            <button className="square" disabled={quantity === 1} onClick={() => adjust(-1)} aria-label="Kurangi porsi"><Minus /></button>
            <output aria-label="Jumlah porsi">{quantity}</output>
            <button className="square" onClick={() => adjust(1)} aria-label="Tambah porsi"><Plus /></button>
          </div>
          <textarea ref={message} readOnly aria-label="Isi pesanan" value={note} rows={4} />
          <button className="button" onClick={copy}><Copy size={19} /> Salin Pesanan</button>
          <p role="status">{feedback}</p>
        </div>
      </dialog>
    </OrderContext.Provider>
  );
}
