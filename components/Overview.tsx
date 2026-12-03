import Link from "next/link";
import {
  Hand,
  Grid2X2,
  PanelsTopLeft,
  Feather,
  Droplets,
  PanelTop,
  Pipette,
  MousePointerClick,
} from "lucide-react";
import { steps } from "@/data/faq";
import { Photo, SectionHeading } from "./Common";
export function Benefits() {
  const items = [
    [Hand, "Nhấn là có kem", "Thao tác thủ công"],
    [Grid2X2, "4 vị trí bàn chải", "Mỗi chiếc một chỗ riêng"],
    [PanelsTopLeft, "Gắn tường, không khoan", "Tận dụng khoảng tường"],
    [Feather, "Nhựa ABS gọn nhẹ", "Thiết kế nhỏ gọn"],
  ] as const;
  return (
    <section aria-label="Lợi ích sản phẩm" className="benefits">
      <div className="wrap benefits-grid">
        {items.map(([Icon, title, caption]) => (
          <div key={title} className="benefit">
            <span className="benefit-icon">
              <Icon size={24} strokeWidth={1.55} />
            </span>
            <div>
              <strong>{title}</strong>
              <small>{caption}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export function ProblemSolution() {
  return (
    <section className="section wrap problem">
      <div className="problem-intro">
        <SectionHeading
          label="Thiết kế tích hợp"
          title="Một thiết kế, hai công dụng."
        />
        <p>
          Tuýp kem và bàn chải thường nằm ở hai nơi. iHave đưa cả hai lên tường,
          để mặt lavabo có thêm khoảng trống.
        </p>
      </div>
      <div className="problem-grid">
        <div className="editorial-photo">
          <Photo
            file="ihave-compact"
            alt="Tuýp kem và bàn chải được sắp cùng nhau trong bộ iHave Compact"
          />
        </div>
        <div className="compare-copy">
          <div>
            <span className="eyebrow">Trước khi sắp gọn</span>
            <h3>Nhiều món rời trên mặt bàn</h3>
            <p>
              Cốc bàn chải, tuýp kem và các phụ kiện nhỏ cùng chiếm chỗ trên
              lavabo.
            </p>
          </div>
          <div>
            <span className="eyebrow">
              Với <span className="brand-case">iHave Compact</span>
            </span>
            <h3>Cùng một chỗ, vừa tầm tay</h3>
            <p>
              Khe giữ tuýp kem nằm ngay cạnh khay bàn chải. Lấy kem, dùng xong
              và treo lại trong cùng một góc.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Steps({ full = false }: { full?: boolean }) {
  const icons = [Droplets, PanelTop, Pipette, MousePointerClick];
  return (
    <section className={"steps-section " + (full ? "steps-full" : "section")}>
      <div className="wrap">
        {!full && (
          <div className="section-row">
            <SectionHeading
              label="Cách hoạt động"
              title="Làm quen trong bốn bước"
            />
            <Link className="text-link" href="/cach-hoat-dong">
              Xem hướng dẫn
            </Link>
          </div>
        )}
        <ol className="step-grid">
          {steps.map(([title, desc], i) => {
            const Icon = icons[i];
            return (
              <li key={title}>
                <div className="step-top">
                  <Icon size={28} />
                  <span>Bước {i + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </li>
            );
          })}
        </ol>
        <p className="note">Làm theo hướng dẫn đi kèm sản phẩm.</p>
      </div>
    </section>
  );
}
