"use client";

import Link from "next/link";
import { createContext, useContext, useMemo, useState } from "react";
import { ArrowRight, Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { brand, image } from "@/content/site-data";
import { useLocale } from "@/components/locale-provider";

type CartValue = { quantity: number; add: () => void; setQuantity: (quantity: number) => void };
const CartContext = createContext<CartValue | null>(null);

export function ShopCartProvider({ children }: { children: React.ReactNode }) {
  const [quantity, setQuantity] = useState(0);
  const value = useMemo(() => ({
    quantity,
    add: () => setQuantity((current) => current + 1),
    setQuantity: (next: number) => setQuantity(Math.max(0, next)),
  }), [quantity]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("ShopCartProvider is missing from the application tree.");
  return cart;
}

export function AddToCartButton() {
  const { t } = useLocale();
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <div className="add-to-cart">
      <button className="button button-green" type="button" onClick={() => { add(); setAdded(true); }}>
        {t(added ? "Added to basket" : "Add to basket")} <ShoppingBag size={17} />
      </button>
      {added && <Link className="text-link" href="/cart">{t("View basket")} <ArrowRight size={15} /></Link>}
    </div>
  );
}

export function BasketPanel({ checkout = false }: { checkout?: boolean }) {
  const { t } = useLocale();
  const { quantity, setQuantity } = useCart();
  const [placed, setPlaced] = useState(false);
  const total = quantity * 12;

  if (!quantity) {
    return <div className="cart-placeholder"><span>01</span><div><h2>{t(checkout ? "Your basket is empty." : "Your basket is ready for something good.")}</h2><p>{t(checkout ? "Add an item before starting the demo checkout." : "Add a small keepsake from our shop. Each purchase supports neighborhood programs.")}</p><Link className="button button-green" href="/shop">{t("Browse the shop")} <ArrowRight size={17} /></Link></div></div>;
  }

  if (checkout) {
    return (
      <form className="checkout-panel" onSubmit={(event) => { event.preventDefault(); setPlaced(true); }}>
        <div className="checkout-summary"><span>{brand.name} {t("Field Notes")} × {quantity}</span><strong>${total}</strong></div>
        <label className="field-label">{t("Name")}<input className="text-field" autoComplete="name" required /></label>
        <label className="field-label">{t("Email")}<input className="text-field" type="email" autoComplete="email" required /></label>
        <p className="form-note">{t("Demo checkout only. No payment is collected and no order is submitted.")}</p>
        <button className="button button-green" type="submit">{t("Place demo order")} <ArrowRight size={17} /></button>
        {placed && <p className="success-note"><Check size={17} /> {t("Demo order complete. Thank you for supporting community programs.")}</p>}
      </form>
    );
  }

  return (
    <div className="basket-panel">
      <div className="basket-item">
        <img src={image("photo-1455390582262-044cdead277a", 240)} alt="" />
        <div><h3>{brand.name} {t("Field Notes")}</h3><span>$12 {t("each")}</span><div className="quantity-control"><button type="button" aria-label={t("Remove one")} onClick={() => setQuantity(quantity - 1)}><Minus size={14} /></button><strong>{quantity}</strong><button type="button" aria-label={t("Add one")} onClick={() => setQuantity(quantity + 1)}><Plus size={14} /></button></div></div>
        <strong className="basket-total">${total}</strong>
      </div>
      <div className="checkout-summary"><span>{t("Subtotal")}</span><strong>${total}</strong></div>
      <p className="form-note">{t("Shipping and payment are not processed in this demo.")}</p>
      <Link href="/checkout" className="button button-green">{t("Continue to checkout")} <ArrowRight size={17} /></Link>
    </div>
  );
}
