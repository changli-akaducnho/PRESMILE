import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap section empty-cart">
      <p className="eyebrow">404</p>
      <h1>Chưa tìm thấy trang</h1>
      <p>
        Đường dẫn này có thể đã thay đổi. Mời bạn trở lại trang chủ PRESMILE.
      </p>
      <Link className="btn dark" href="/">
        Về trang chủ
      </Link>
    </div>
  );
}
