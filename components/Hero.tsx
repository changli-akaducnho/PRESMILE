"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play, Plus, Sprout } from "lucide-react";
import { Photo } from "./Common";
import { product, productUrl } from "@/data/products";
const slides = [
  {
    img: "ihave-compact",
    label: "Hồng phấn",
    alt: "iHave Compact màu hồng phấn gắn trên tường cạnh chậu cây và bình xà phòng",
  },
  {
    img: "story",
    label: "Góc phòng tắm",
    alt: "iHave Compact màu hồng phấn trên nền gạch tối",
  },
  {
    img: "structure",
    label: "Cấu tạo",
    alt: "Các chi tiết tách rời của bộ nhả kem iHave",
  },
];
export function Hero() {
  const [index, setIndex] = useState(0),
    slide = slides[index];
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="hero-content">
          <p className="hero-kicker">
            <span /> Chăm sóc răng miệng hằng ngày
          </p>
          <h1>
            Gọn góc nhỏ.
            <br />
            <em>Trọn nụ cười.</em>
          </h1>
          <p className="hero-sub">
            {product.name} kết hợp bộ nhả kem đánh răng và giá treo 4 bàn chải
            trên tường, giúp góc lavabo ngăn nắp mỗi ngày.
          </p>
          <div className="hero-actions">
            <Link className="btn dark" href={productUrl}>
              Xem sản phẩm
            </Link>
            <Link className="play-link" href="/cach-hoat-dong">
              <span>
                <Play size={12} fill="currentColor" />
              </span>
              Cách hoạt động
            </Link>
          </div>
        </div>
        <div className="hero-signature">
          <Sprout size={17} /> Simple. Organized. Everyday.
        </div>
      </div>
      <div className={"hero-photo slide-" + index}>
        <Photo
          file={slide.img}
          alt={slide.alt}
          priority={index === 0}
          sizes="(max-width:760px) 100vw, 53vw"
        />
        {index === 0 && (
          <Link
            href="#cau-tao"
            className="hero-pin"
            aria-label="Khám phá cấu tạo của sản phẩm"
          >
            <Plus size={16} />
          </Link>
        )}
        <div className="photo-caption" aria-live="polite">
          <span className="color-sample" />
          <span>
            {slide.label}
            <strong>
              {index === 0
                ? product.name
                : index === 1
                  ? product.name
                  : "Năm chi tiết chính"}
            </strong>
          </span>
        </div>
        <div className="gallery-control">
          <button
            aria-label="Ảnh trước"
            onClick={() => setIndex((index + 2) % 3)}
          >
            <ChevronLeft />
          </button>
          <span>{String(index + 1).padStart(2, "0")} / 03</span>
          <button
            aria-label="Ảnh sau"
            onClick={() => setIndex((index + 1) % 3)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
