"use client";
import {
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatPrice, sellingPrice, product, productUrl } from "@/data/products";
import { ProductPrice } from "./ProductPrice";
import { Photo } from "./Common";
// Retain existing carts across the brand rename.
const key = "presmile.cart.v1";
let fallback = 0;
let memoryOnly = false;
function valid(n: unknown) {
  return typeof n === "number" && Number.isSafeInteger(n) && n > 0
    ? Math.min(n, 999)
    : 0;
}
function getQty() {
  if (memoryOnly) return fallback;
  try {
    const v = localStorage.getItem(key);
    return v === null ? 0 : valid(JSON.parse(v));
  } catch {
    return fallback;
  }
}
function subscribe(fn: () => void) {
  window.addEventListener("storage", fn);
  window.addEventListener(key, fn);
  return () => {
    window.removeEventListener("storage", fn);
    window.removeEventListener(key, fn);
  };
}
function saveQty(n: number) {
  fallback = valid(n);
  try {
    localStorage.setItem(key, JSON.stringify(fallback));
    memoryOnly = false;
  } catch {
    memoryOnly = true;
  }
  window.dispatchEvent(new Event(key));
}
type Panel = "cart" | "menu" | "search" | "account" | null;
type Context = {
  qty: number;
  panel: Panel;
  message: string;
  setPanel: (v: Panel) => void;
  setQty: (n: number) => void;
  add: (n: number) => void;
};
const Cart = createContext<Context | null>(null);
export function CartProvider({ children }: { children: React.ReactNode }) {
  const qty = useSyncExternalStore(subscribe, getQty, () => 0);
  const [panel, open] = useState<Panel>(null),
    [message, setMessage] = useState("");
  const setPanel = useCallback((v: Panel) => {
    setMessage("");
    open(v);
  }, []);
  function add(n: number) {
    saveQty(getQty() + valid(n));
    setMessage("Đã thêm vào giỏ");
    open("cart");
  }
  return (
    <Cart.Provider
      value={{ qty, panel, message, setPanel, setQty: saveQty, add }}
    >
      {children}
    </Cart.Provider>
  );
}
export function useCart() {
  const c = useContext(Cart);
  if (!c) throw Error("CartProvider required");
  return c;
}
export function Quantity({
  qty,
  change,
}: {
  qty: number;
  change: (n: number) => void;
}) {
  return (
    <div className="quantity">
      <button
        aria-label="Giảm số lượng"
        disabled={qty <= 1}
        onClick={() => change(qty - 1)}
      >
        <Minus size={16} />
      </button>
      <output aria-label="Số lượng">{qty}</output>
      <button
        aria-label="Tăng số lượng"
        disabled={qty >= 999}
        onClick={() => change(qty + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
export function CartContents({ drawer = false }: { drawer?: boolean }) {
  const { qty, setQty, setPanel, message } = useCart();
  if (!qty)
    return (
      <div className="empty-cart">
        <ShoppingBag size={42} strokeWidth={1.2} />
        <h2>Giỏ hàng đang trống</h2>
        <p>Khám phá bộ nhả kem và giá treo bàn chải iHave.</p>
        <Link
          className="btn dark"
          href={productUrl}
          onClick={() => setPanel(null)}
        >
          Xem sản phẩm
        </Link>
      </div>
    );
  return (
    <div className="cart-contents">
      {message && (
        <p role="status" className="success">
          {message}
        </p>
      )}
      <div className="cart-line">
        <div className="cart-img">
          <Photo file="ihave-compact" alt={product.name} sizes="100px" />
        </div>
        <div>
          <h3>{product.name}</h3>
          <p>Hồng phấn</p>
          <ProductPrice />
          <Quantity qty={qty} change={setQty} />
        </div>
        <button
          className="icon-btn"
          onClick={() => setQty(0)}
          aria-label="Xóa sản phẩm"
        >
          <Trash2 size={18} />
        </button>
      </div>
      <div className="total">
        <span>Tổng tiền</span>
        <strong>{formatPrice(sellingPrice * qty)}</strong>
      </div>
      {drawer ? (
        <Link
          className="btn dark"
          onClick={() => setPanel(null)}
          href="/gio-hang"
        >
          Xem giỏ hàng
        </Link>
      ) : (
        <>
          <button className="btn" disabled>
            Thanh toán · Sắp có
          </button>
          <Link className="text-link" href="/lien-he">
            Liên hệ về sản phẩm
          </Link>
        </>
      )}
    </div>
  );
}
