"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play, Plus, Sprout } from "lucide-react";
import { Photo } from "./Common";
import { productUrl } from "@/data/products";
const slides = [
  {
    img: "lifestyle",
    label: "Góc lavabo",
    alt: "Bộ nhả kem hồng phấn trên tường xanh bạc hà cạnh gương và chậu cây",
  },
  {
    img: "hero",
    label: "Phiên bản hồng phấn",
    alt: "Thiết kế hồng phấn nhìn từ phía trước",
  },
  {
    img: "structure",
    label: "Cấu tạo",
    alt: "Các chi tiết tách rời của bộ nhả kem PRESMILE",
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
            Bộ nhả kem đánh răng & giá treo bàn chải gắn tường. Một thiết kế gọn
            nhẹ cho góc lavabo ngăn nắp mỗi ngày.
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
                ? "PRESMILE · Hồng phấn"
                : index === 1
                  ? "Mặt trước"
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
