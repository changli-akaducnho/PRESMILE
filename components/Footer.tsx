import Link from "next/link";
import { Logo } from "./Common";
import { NewsletterForm } from "./Forms";
import { product, productUrl } from "@/data/products";
export function Footer() {
  return (
    <footer>
      <div className="wrap footer-main">
        <div>
          <Logo />
          <p>A Smarter Start to Every Smile.</p>
        </div>
        <div>
          <h2>Sản phẩm</h2>
          <Link href={productUrl}>{product.name}</Link>
          <Link href="/cach-hoat-dong">Cách hoạt động</Link>
        </div>
        <div>
          <h2>Hỗ trợ</h2>
          <Link href="/lien-he">Liên hệ & FAQ</Link>
          <Link href="/chinh-sach">Chính sách</Link>
        </div>
        <div>
          <h2>Thương hiệu</h2>
          <Link href="/ve-ihave">Về iHave</Link>
          <Link href="/blog">Blog</Link>
          <span>Mạng xã hội · Sắp có</span>
        </div>
      </div>
      <div className="wrap copyright">
        © iHave <span>Simple. Organized. Everyday.</span>
      </div>
    </footer>
  );
}
export function Newsletter() {
  return (
    <section className="newsletter">
      <div className="wrap newsletter-grid">
        <div>
          <p className="eyebrow">
            Bản tin <b className="brand-case">iHave</b>
          </p>
          <h2>Nhận tin từ iHave</h2>
          <p>Cập nhật về sản phẩm và những ý tưởng cho góc phòng tắm.</p>
        </div>
        <NewsletterForm />
      </div>
    </section>
  );
}
