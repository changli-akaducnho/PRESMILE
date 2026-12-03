"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, Plus, ShoppingBag } from "lucide-react";
import { product, productUrl, features } from "@/data/products";
import { ProductPrice } from "./ProductPrice";
import { Photo, SectionHeading } from "./Common";
import { Quantity, useCart } from "./Cart";
export function HotspotImage() {
  const [selected, setSelected] = useState(0);
  return (
    <section className="section structure-section" id="cau-tao">
      <div className="wrap">
        <SectionHeading
          label="Cấu tạo sản phẩm"
          title="Khám phá từng chi tiết"
        />
        <div className="structure-grid">
          <div className="structure-photo">
            <Photo
              file="structure"
              alt="Hình tách lớp các bộ phận của bộ nhả kem iHave"
            />
            {features.map((f, i) => (
              <button
                key={f.title}
                aria-pressed={selected === i}
                aria-label={"Chi tiết " + (i + 1) + ", " + f.title}
                className={"hotspot " + (selected === i ? "active" : "")}
                style={{ left: f.x + "%", top: f.y + "%" }}
                onClick={() => setSelected(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="feature-list">
            {features.map((f, i) => (
              <div className={selected === i ? "selected" : ""} key={f.title}>
                <button
                  onClick={() => setSelected(i)}
                  aria-expanded={i === selected}
                  aria-controls={"feature-info-" + i}
                >
                  <span>{i + 1}</span>
                  {f.title}
                  <Plus size={16} />
                </button>
                <p hidden={i !== selected} id={"feature-info-" + i}>
                  {f.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function Swatches() {
  return (
    <div className="swatches" aria-label="Các phiên bản màu">
      {product.colors.map((c) => (
        <span
          className={"swatch " + (!c.available ? "upcoming" : "")}
          key={c.name}
        >
          <i style={{ backgroundColor: c.hex }}>
            {c.available && <Check size={13} />}
          </i>
          {c.name}
          {!c.available && " · Sắp có"}
        </span>
      ))}
    </div>
  );
}
export function ProductCard() {
  const { add } = useCart();
  return (
    <section className="section wrap">
      <SectionHeading
        label={
          <>
            Sản phẩm <span className="brand-case">iHave</span>
          </>
        }
        title="Bộ đôi cho góc lavabo"
      />
      <div className="featured-card">
        <Link href={productUrl} className="featured-img">
          <Photo file="ihave-compact" alt="Bộ nhả kem màu hồng phấn" />
          <Photo file="story" alt="" className="hover-photo" />
        </Link>
        <div className="featured-copy">
          <span className="product-tag">
            <i />
            Hồng phấn
          </span>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <ProductPrice />
          <Swatches />
          <div className="button-row">
            <button className="btn dark" onClick={() => add(1)}>
              <ShoppingBag size={17} />
              Thêm vào giỏ
            </button>
            <Link className="text-link" href={productUrl}>
              Xem chi tiết
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export function ProductDetails() {
  const [active, setActive] = useState(0),
    [n, setN] = useState(1),
    { add } = useCart();
  return (
    <div className="product-layout">
      <div>
        <div
          className={"main-product-image " + (active === 0 ? "portrait" : "")}
        >
          <Photo
            file={product.gallery[active].file}
            alt={product.gallery[active].alt}
            priority
          />
        </div>
        <div className="thumbs">
          {product.gallery.map((pic, i) => (
            <button
              key={pic.file}
              aria-label={pic.alt}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
            >
              <Photo file={pic.file} alt="" sizes="80px" />
            </button>
          ))}
        </div>
      </div>
      <div className="product-info">
        <p className="eyebrow">Phụ kiện phòng tắm</p>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <ProductPrice />
        <div className="rule" />
        <h2>Màu sản phẩm</h2>
        <Swatches />
        <h2>Số lượng</h2>
        <div className="purchase-row">
          <Quantity qty={n} change={setN} />
          <button className="btn dark" onClick={() => add(n)}>
            <ShoppingBag size={18} />
            Thêm vào giỏ
          </button>
        </div>
        <Link className="text-link" href="/lien-he">
          Liên hệ về sản phẩm
        </Link>
      </div>
    </div>
  );
}
