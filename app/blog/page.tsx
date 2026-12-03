import { Crumbs } from "@/components/Common";
import { BlogGrid } from "@/components/Blog";
import { pageMeta } from "@/data/seo";
export const metadata = pageMeta(
  "Blog iHave",
  "Những ý tưởng sắp xếp góc lavabo, sử dụng phụ kiện và tạo thói quen chăm sóc cá nhân.",
  "/blog",
);
export default function Page() {
  return (
    <div className="wrap page-end">
      <Crumbs current="Blog" />
      <header className="page-intro">
        <p className="eyebrow">
          Blog <span className="brand-case">iHave</span>
        </p>
        <h1>Góc đọc mỗi ngày</h1>
        <p>
          Ý tưởng sắp xếp phòng tắm và làm quen với sản phẩm. Các bài viết dưới
          đây là nội dung mẫu.
        </p>
      </header>
      <BlogGrid />
    </div>
  );
}
