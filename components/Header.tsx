"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import { nav } from "@/data/nav";
import { vi } from "@/data/i18n/vi";
import { product, productUrl } from "@/data/products";
import { posts } from "@/data/posts";
import { Logo } from "./Common";
import { CartContents, useCart } from "./Cart";
export function AnnouncementBar() {
  return (
    <div className="announcement">
      <Link href="/cach-hoat-dong">
        <BookOpen size={14} />
        {vi.announcement}
        <ChevronRight size={13} />
      </Link>
    </div>
  );
}
function MobileDrawer({ close }: { close: () => void }) {
  const [more, setMore] = useState(false);
  const { setPanel } = useCart();
  return (
    <nav className="drawer-links">
      {more ? (
        <>
          <button onClick={() => setMore(false)}>
            <ArrowLeft size={17} /> Quay lại
          </button>
          <Link href={productUrl} onClick={close}>
            {product.name}
          </Link>
          <Link href="/cach-hoat-dong" onClick={close}>
            Hướng dẫn sử dụng
          </Link>
        </>
      ) : (
        <>
          <button onClick={() => setMore(true)}>
            Sản phẩm
            <ChevronRight size={18} />
          </button>
          {nav.slice(1).map((n) => (
            <Link href={n.href} key={n.href} onClick={close}>
              {n.label}
            </Link>
          ))}
          <Link href="/lien-he" onClick={close}>
            Liên hệ
          </Link>
          <button onClick={() => setPanel("account")}>Tài khoản</button>
        </>
      )}
    </nav>
  );
}
function normalize(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLocaleLowerCase("vi");
}
function SearchBox({ close }: { close: () => void }) {
  const [q, setQ] = useState("");
  const items = [
    { href: productUrl, label: product.name + " · " + product.category },
    ...nav.slice(1),
    ...posts.map((p) => ({ href: "/blog/" + p.slug, label: p.title })),
  ];
  const filtered = q.trim()
    ? items.filter((i) => normalize(i.label).includes(normalize(q.trim())))
    : items.slice(0, 3);
  return (
    <div>
      <label className="field-label" htmlFor="search-input">
        Tìm sản phẩm, hướng dẫn hoặc bài viết
      </label>
      <input
        id="search-input"
        type="search"
        placeholder="Nhập từ khóa..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <div className="drawer-links">
        {filtered.map((i) => (
          <Link key={i.href} href={i.href} onClick={close}>
            {i.label}
            <ChevronRight size={16} />
          </Link>
        ))}
        {!filtered.length && <p>Chưa tìm thấy kết quả phù hợp.</p>}
      </div>
    </div>
  );
}
function HeaderDialog() {
  const { panel, setPanel } = useCart(),
    ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!panel || !d) return;
    d.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = prev;
    };
  }, [panel]);
  const close = () => setPanel(null);
  const titles = {
    menu: "Menu",
    search: "Tìm kiếm",
    cart: "Giỏ hàng",
    account: "Tài khoản",
  };
  return (
    <dialog
      ref={ref}
      className="side-dialog"
      aria-labelledby="dialog-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          const r = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            close();
        }
      }}
    >
      {panel && (
        <>
          <div className="dialog-top">
            <h2 id="dialog-title">{titles[panel]}</h2>
            <button className="icon-btn" aria-label="Đóng" onClick={close}>
              <X />
            </button>
          </div>
          {panel === "cart" ? (
            <CartContents drawer />
          ) : panel === "menu" ? (
            <MobileDrawer close={close} />
          ) : panel === "search" ? (
            <SearchBox close={close} />
          ) : (
            <div className="dialog-account">
              <UserRound size={32} />
              <p>
                Tính năng tài khoản đang được chuẩn bị. Bạn có thể xem giỏ hàng
                đã lưu trên thiết bị này.
              </p>
              <button className="btn dark" onClick={() => setPanel("cart")}>
                Xem giỏ hàng
              </button>
            </div>
          )}
        </>
      )}
    </dialog>
  );
}
export function Header() {
  const { qty, setPanel } = useCart(),
    path = usePathname();
  return (
    <>
      <AnnouncementBar />
      <header className="site-header">
        <div className="header-inner">
          <button
            className="icon-btn mobile-menu"
            aria-label="Mở menu"
            onClick={() => setPanel("menu")}
          >
            <Menu />
          </button>
          <Logo />
          <nav className="desktop-nav" aria-label="Điều hướng chính">
            {nav.map((n) => (
              <Link
                aria-current={path === n.href ? "page" : undefined}
                key={n.href}
                href={n.href}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="header-tools">
            <button
              className="icon-btn"
              aria-label={vi.search}
              onClick={() => setPanel("search")}
            >
              <Search />
            </button>
            <button
              className="icon-btn account"
              aria-label={vi.account}
              onClick={() => setPanel("account")}
            >
              <UserRound />
            </button>
            <button
              className="icon-btn bag-btn"
              aria-label={"Giỏ hàng, " + qty + " sản phẩm"}
              onClick={() => setPanel("cart")}
            >
              <ShoppingBag />
              {qty > 0 && <span>{qty}</span>}
            </button>
          </div>
        </div>
      </header>
      <HeaderDialog />
    </>
  );
}
