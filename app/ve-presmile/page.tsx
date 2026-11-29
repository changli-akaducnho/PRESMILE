import { Crumbs, Photo, SectionHeading } from "@/components/Common";
import { ProblemSolution } from "@/components/Overview";
import { pageMeta } from "@/data/seo";
export const metadata = pageMeta(
  "Về PRESMILE",
  "Câu chuyện về thương hiệu Việt Nam đề xuất dành cho phụ kiện phòng tắm và chăm sóc răng miệng hằng ngày.",
  "/ve-presmile",
  "lifestyle",
);
const values = [
  ["Tiện lợi", "Convenience", "Đồ dùng hằng ngày ở ngay nơi cần đến."],
  ["Đơn giản", "Simplicity", "Thiết kế dễ hiểu, thao tác dễ làm quen."],
  [
    "Ngăn nắp",
    "Clean Organization",
    "Mỗi món có một vị trí riêng trong góc phòng tắm.",
  ],
  ["Đáng tin cậy", "Reliability", "Mô tả rõ công dụng và cách sử dụng."],
];
export default function Page() {
  return (
    <>
      <div className="wrap">
        <Crumbs current="Về PRESMILE" />
        <div className="inner-hero">
          <div>
            <p className="eyebrow">Simplifying Everyday Oral Care</p>
            <h1>Simple. Organized. Everyday.</h1>
            <p>
              PRESMILE là thương hiệu Việt Nam ở giai đoạn đề xuất, với mục đích
              giúp việc sắp xếp và chăm sóc răng miệng hằng ngày thuận tiện, dễ
              tiếp cận hơn.
            </p>
          </div>
          <div className="inner-photo">
            <Photo
              file="lifestyle"
              alt="Thiết kế PRESMILE trong phòng tắm"
              priority
            />
          </div>
        </div>
      </div>
      <ProblemSolution />
      <section className="section tint">
        <div className="wrap">
          <SectionHeading
            label="Giá trị thương hiệu"
            title="Điều PRESMILE theo đuổi"
          />
          <div className="value-grid">
            {values.map(([v, en, d]) => (
              <div key={v}>
                <span className="eyebrow">{en}</span>
                <h3>{v}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="section wrap about-grid">
        <div>
          <h2>Sứ mệnh</h2>
          <p>
            Cung cấp phụ kiện phòng tắm thiết thực, dễ dùng, cải thiện sự tiện
            lợi và tận dụng không gian.
          </p>
        </div>
        <div>
          <h2>Tầm nhìn</h2>
          <p>
            Trở thành thương hiệu Việt Nam được nhận diện trong nhóm sản phẩm
            sắp xếp và chăm sóc răng miệng hiện đại, tiện dụng.
          </p>
        </div>
        <div>
          <h2>Lời hứa</h2>
          <p>Một thói quen chăm sóc răng miệng đơn giản và ngăn nắp hơn.</p>
        </div>
      </div>
      <section className="section identity">
        <div className="wrap">
          <SectionHeading
            label="Nhận diện thương hiệu"
            title="A Smarter Start to Every Smile."
          />
          <div className="palette">
            {[
              ["#FFFFFF", "Trắng"],
              ["#A8E6CF", "Mint"],
              ["#F7C6CF", "Hồng phấn"],
              ["#2B2F33", "Xám đậm"],
            ].map(([hex, c]) => (
              <div key={hex}>
                <i style={{ background: hex }} />
                {c}
              </div>
            ))}
          </div>
          <p>
            Be Vietnam Pro · Hiện đại, thiết thực, thân thiện và đáng tin cậy.
          </p>
        </div>
      </section>
    </>
  );
}
