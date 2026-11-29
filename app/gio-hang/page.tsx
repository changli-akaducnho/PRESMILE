import { CartContents } from "@/components/Cart";
import { Crumbs } from "@/components/Common";
import { pageMeta } from "@/data/seo";
export const metadata = pageMeta(
  "Giỏ hàng",
  "Kiểm tra sản phẩm và số lượng trong giỏ PRESMILE.",
  "/gio-hang",
);
export default function Page() {
  return (
    <div className="wrap page-end">
      <Crumbs current="Giỏ hàng" />
      <header className="page-intro">
        <h1>Giỏ hàng</h1>
      </header>
      <div className="cart-page">
        <CartContents />
      </div>
    </div>
  );
}
