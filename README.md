# iHave

Website thương hiệu và giới thiệu sản phẩm bằng tiếng Việt, dùng Next.js App Router, TypeScript và Tailwind CSS. Các trang nội dung và tám bài blog mẫu được dựng sẵn khi build. Giỏ hàng hoạt động phía trình duyệt.

## Chạy trên máy

Đã kiểm tra với Node.js 24 và npm 11. Mở terminal tại thư mục dự án rồi chạy:

```sh
npm ci
npm run dev
```

Mở [trang chủ local](http://localhost:3000). Để kiểm tra và chạy bản production:

```sh
npm run lint
npm run build
npm start
```

Dừng server đang dùng cổng 3000 trước khi chuyển giữa bản dev và production. Nút thêm vào giỏ chỉ lưu lựa chọn trên thiết bị. Form liên hệ, bản tin, báo khi có hàng, tài khoản và thanh toán đang ở mức giao diện.

## Cấu trúc

| Vị trí                                  | Nội dung                                                                                                          |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `app/`                                  | Trang chủ, sản phẩm, hướng dẫn, giới thiệu, blog, giỏ hàng, liên hệ, chính sách, 404, metadata, sitemap và robots |
| `components/`                           | Header, menu di động, tìm kiếm, cart drawer, hero, hotspot, gallery, thẻ sản phẩm, bài viết, FAQ và biểu mẫu      |
| `data/products.ts`                      | Giá, màu, ảnh, thông số, điểm đánh dấu cấu tạo và đường dẫn sản phẩm                                              |
| `data/posts.json`                       | Tám bài mẫu, bốn danh mục, ảnh, mô tả, đoạn nội dung và ngày xuất bản                                             |
| `data/faq.ts`, `data/nav.ts`            | FAQ, bốn bước sử dụng và điều hướng                                                                               |
| `data/i18n/vi.ts`                       | Từ điển giao diện chung tiếng Việt. Khi thêm ngôn ngữ, bổ sung từ điển, bản dịch nội dung và định tuyến locale    |
| `public/images/`                        | Bản WebP đã tối ưu từ ảnh người dùng cung cấp                                                                     |
| `product picture/`                      | Tệp JPG gốc                                                                                                       |
| `app/globals.css`, `tailwind.config.ts` | Kiểu hiển thị, token màu, chữ, bán kính bo góc và breakpoint                                                      |

## Ảnh và thiết kế

Ảnh chính của iHave Compact dùng ảnh nền hồng do chủ thương hiệu cung cấp, lưu dưới dạng `public/images/ihave-compact.webp`. Ảnh tách lớp và bốn ảnh cận cảnh dùng tệp bắt đầu bằng `1795789816396`. Ảnh câu chuyện thương hiệu dùng tệp `1795788730416` trong thư mục ảnh gốc.

Trang chủ đặt lời giới thiệu cạnh ảnh sản phẩm đang gắn tường. Các trang dùng font Be Vietnam Pro phục vụ từ máy chủ của website, nền trắng, mint và hồng phấn. Nút chính dùng xanh đậm để chữ dễ đọc. Menu và giỏ hàng dùng hộp thoại hỗ trợ bàn phím, đóng bằng Escape. Phần cấu tạo hỗ trợ chọn cùng một chi tiết bằng số trên hình hoặc bằng danh sách tên.

## Cần cập nhật trước khi mở bán

- **Giá và biến thể.** Trong `data/products.ts`, iHave Compact có giá gốc `regularPrice` là 199.000₫ và giá khuyến mãi `salePrice` là 179.000₫. Khi kết thúc ưu đãi, đặt `salePrice` thành `null` để giỏ hàng tính theo giá gốc. Xác nhận tình trạng bán và ảnh chính thức cho màu Trắng và Mint. Bản mẫu chỉ thêm được phiên bản Hồng phấn vào giỏ.
- **Thông số và hướng dẫn.** Bổ sung kích thước, khối lượng, tải trọng, danh sách bề mặt và đầu tuýp phù hợp, quy trình lắp và bảo trì đã kiểm chứng. Các bước hiện tại có ghi chú làm theo hướng dẫn đi kèm.
- **Chính sách và kênh hỗ trợ.** Cung cấp điều khoản giao hàng, đổi trả, bảo hành, quyền riêng tư, địa chỉ liên hệ và URL mạng xã hội.
- **Blog.** Thay nội dung mẫu trong `data/posts.json`, duyệt ảnh và điền ngày theo dạng `YYYY-MM-DD`. Giá trị `null` hiển thị “Chưa xuất bản”.
- **Hệ thống nhận dữ liệu.** Kết nối biểu mẫu, tài khoản và thanh toán khi có yêu cầu vận hành thực tế. Hiện biểu mẫu chỉ thực hiện kiểm tra trên trình duyệt.
- **Tên miền.** Đặt `NEXT_PUBLIC_SITE_URL` thành URL HTTPS chính thức trước khi build để cập nhật canonical, Open Graph, JSON-LD, sitemap và robots. Giá trị mặc định phục vụ chạy local là `http://localhost:3000`.
