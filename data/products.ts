export const product = {
  slug: "presmile-toothpaste-dispenser",
  name: "Bộ nhả kem đánh răng & giá treo bàn chải",
  shortName: "Bộ nhả kem PRESMILE",
  description:
    "Bộ nhả kem nhấn thủ công kết hợp giá treo 4 bàn chải, giúp thu gọn góc lavabo mỗi ngày.",
  price: null as number | null, // TODO: cập nhật giá bán chính thức (VND).
  colors: [
    { name: "Hồng phấn", hex: "#edb9c4", available: true },
    { name: "Trắng", hex: "#ffffff", available: false },
    { name: "Mint", hex: "#a8e6cf", available: false },
  ], // TODO: xác nhận ảnh và tình trạng mở bán từng màu.
  gallery: [
    {
      file: "product",
      alt: "Bộ nhả kem và giá bàn chải PRESMILE màu hồng phấn",
    },
    { file: "structure", alt: "Các bộ phận của bộ nhả kem khi tách rời" },
    { file: "detail-1", alt: "Cận cảnh khe giữ tuýp kem" },
    { file: "detail-2", alt: "Cận cảnh cơ chế nhả kem thủ công" },
    { file: "detail-3", alt: "Khay treo bàn chải hồng phấn" },
    { file: "detail-4", alt: "Chi tiết giá gắn tường" },
  ],
  specs: [
    ["Chất liệu vỏ", "Nhựa ABS"],
    ["Cơ chế nhả kem", "Nhấn thủ công"],
    ["Khay bàn chải", "4 vị trí"],
    ["Kiểu lắp đặt", "Gắn tường, không khoan"],
  ],
  // TODO: bổ sung kích thước, khối lượng và tải trọng sau khi có thông số đã xác minh.
};
export const productUrl = "/san-pham/" + product.slug;
export function priceLabel(quantity = 1) {
  return product.price == null
    ? "Liên hệ"
    : new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(product.price * quantity);
}
export const features = [
  {
    title: "Vỏ ngoài bằng nhựa ABS",
    text: "Phần vỏ gọn nhẹ bao quanh các bộ phận của thiết bị.",
    x: 19,
    y: 36,
  },
  {
    title: "Khe lắp tuýp kem",
    text: "Khe giữ phía trên tương thích với hầu hết các loại tuýp kem.",
    x: 36,
    y: 26,
  },
  {
    title: "Bộ nhả kem thủ công",
    text: "Nhấn nhẹ để lấy kem ngay tại vị trí treo.",
    x: 33,
    y: 69,
  },
  {
    title: "Khay treo 4 bàn chải",
    text: "Bốn vị trí riêng biệt giữ bàn chải ngay ngắn sau mỗi lần dùng.",
    x: 56,
    y: 61,
  },
  {
    title: "Giá gắn tường",
    text: "Giữ thiết bị trên bề mặt tường phù hợp mà không cần khoan.",
    x: 84,
    y: 31,
  },
];
