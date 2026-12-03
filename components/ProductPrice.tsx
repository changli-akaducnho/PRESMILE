import { formatPrice, product, sellingPrice } from "@/data/products";

export function ProductPrice() {
  const discounted = sellingPrice < product.regularPrice;
  return (
    <span className="price">
      <strong>
        <span className="sr-only">{discounted ? "Giá khuyến mãi " : "Giá bán "}</span>
        {formatPrice(sellingPrice)}
      </strong>
      {discounted && (
        <s>
          <span className="sr-only">Giá gốc </span>
          {formatPrice(product.regularPrice)}
        </s>
      )}
    </span>
  );
}
