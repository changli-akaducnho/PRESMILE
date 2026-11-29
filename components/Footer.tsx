import Link from "next/link";
import { Logo } from "./Common";
import { NewsletterForm } from "./Forms";
import { productUrl } from "@/data/products";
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
          <Link href={productUrl}>Bộ nhả kem PRESMILE</Link>
          <Link href="/cach-hoat-dong">Cách hoạt động</Link>
        </div>
        <div>
          <h2>Hỗ trợ</h2>
          <Link href="/lien-he">Liên hệ & FAQ</Link>
          <Link href="/chinh-sach">Chính sách</Link>
        </div>
        <div>
          <h2>Thương hiệu</h2>
          <Link href="/ve-presmile">Về PRESMILE</Link>
          <Link href="/blog">Blog</Link>
          <span>Mạng xã hội · Sắp có</span>
        </div>
      </div>
      <div className="wrap copyright">
        © PRESMILE <span>Simple. Organized. Everyday.</span>
      </div>
    </footer>
  );
}
export function Newsletter() {
  return (
    <section className="newsletter">
      <div className="wrap newsletter-grid">
        <div>
          <p className="eyebrow">Bản tin PRESMILE</p>
          <h2>Nhận tin từ PRESMILE</h2>
          <p>Cập nhật về sản phẩm và những ý tưởng cho góc phòng tắm.</p>
        </div>
        <NewsletterForm />
      </div>
    </section>
  );
}
