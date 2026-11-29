import { Crumbs, Accordion } from "@/components/Common";
import { pageMeta } from "@/data/seo";
export const metadata = pageMeta(
  "Chính sách",
  "Thông tin về chính sách mua hàng, đổi trả, bảo hành và quyền riêng tư.",
  "/chinh-sach",
);
// TODO: thay nội dung mẫu bằng chính sách đã phê duyệt.
export default function Page() {
  return (
    <div className="wrap page-end">
      <Crumbs current="Chính sách" />
      <div className="article-copy">
        <p className="eyebrow">Hỗ trợ</p>
        <h1>Chính sách</h1>
        <p>Các điều khoản chính thức sẽ được cập nhật trước khi mở bán.</p>
        <Accordion
          items={[
            [
              "Giao hàng",
              "Phạm vi giao hàng, thời gian và chi phí đang được cập nhật.",
            ],
            ["Đổi trả", "Điều kiện và quy trình đổi trả đang được cập nhật."],
            ["Bảo hành", "Thời hạn và phạm vi bảo hành đang được cập nhật."],
            [
              "Quyền riêng tư",
              "Bản mẫu lưu số lượng trong giỏ hàng trên trình duyệt của bạn. Biểu mẫu liên hệ và đăng ký chưa chuyển dữ liệu đến máy chủ. Chính sách chính thức đang được cập nhật.",
            ],
          ]}
        />
      </div>
    </div>
  );
}
