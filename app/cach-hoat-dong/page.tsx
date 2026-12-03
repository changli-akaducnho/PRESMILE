import Link from "next/link";
import { Crumbs, Photo, SectionHeading } from "@/components/Common";
import { Steps, Benefits } from "@/components/Overview";
import { pageMeta } from "@/data/seo";
import { productUrl } from "@/data/products";
export const metadata = pageMeta(
  "Cách hoạt động",
  "Tìm hiểu bốn bước làm quen với bộ nhả kem, cách sắp bàn chải và chăm sóc thiết bị.",
  "/cach-hoat-dong",
);
export default function Page() {
  return (
    <>
      <div className="wrap">
        <Crumbs current="Cách hoạt động" />
        <div className="inner-hero">
          <div>
            <p className="eyebrow">Hướng dẫn sử dụng</p>
            <h1>Cách hoạt động</h1>
            <p>
              Từ chuẩn bị bề mặt đến lần nhấn đầu tiên, làm quen với bộ nhả kem
              qua bốn bước.
            </p>
          </div>
          <div className="inner-photo">
            <Photo
              file="ihave-compact"
              alt="Bộ nhả kem được gắn cạnh lavabo"
              priority
            />
          </div>
        </div>
      </div>
      <Steps full />
      <Benefits />
      <section className="section wrap article-copy">
        <SectionHeading title="Vệ sinh & bảo trì" />
        <h3>Tiếp cận bộ phận cần làm sạch</h3>
        <p>
          Kiểm tra hướng dẫn đi kèm để biết phần nào có thể tháo rời. Loại bỏ
          kem còn sót tại vị trí nhả và làm sạch theo chỉ dẫn trước khi sử dụng
          lại.
        </p>
        <h3>Kiểm tra tuýp kem</h3>
        <p>
          Khe giữ tương thích với hầu hết các loại tuýp. Đối chiếu đầu tuýp đang
          dùng với hướng dẫn đi kèm sản phẩm.
        </p>
        <Link href={productUrl} className="btn dark">
          Xem sản phẩm
        </Link>
      </section>
    </>
  );
}
