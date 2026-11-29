"use client";
import { useId, useState } from "react";
import { Check, Mail } from "lucide-react";
// TODO: kết nối dịch vụ biểu mẫu và xác nhận đồng ý lưu dữ liệu trước khi phát hành.
export function NewsletterForm({ stock = false }: { stock?: boolean }) {
  const [done, setDone] = useState(false),
    id = useId();
  return (
    <form
      className="email-form"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <label htmlFor={id}>{stock ? "Báo khi có hàng" : "Email của bạn"}</label>
      <div className="email-row">
        <Mail size={18} />
        <input
          id={id}
          required
          type="email"
          autoComplete="email"
          placeholder="Địa chỉ email"
          onChange={() => setDone(false)}
        />
        <button type="submit">
          {done ? <Check size={18} aria-label="Đã kiểm tra" /> : "Đăng ký"}
        </button>
      </div>
      <small role="status">
        {done
          ? "Email hợp lệ. Đây là bản mẫu, thông tin chưa được gửi."
          : "Biểu mẫu thử nghiệm, chưa gửi email."}
      </small>
    </form>
  );
}
export function ContactForm() {
  const [done, setDone] = useState(false);
  return (
    <form
      className="contact-form"
      onChange={() => setDone(false)}
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <label>
        Họ và tên
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Lời nhắn
        <textarea name="message" rows={5} required />
      </label>
      <p className="muted">
        Biểu mẫu minh họa. Thông tin chỉ hiển thị trên thiết bị của bạn.
      </p>
      <button className="btn dark">Kiểm tra lời nhắn</button>
      {done && (
        <p role="status" className="success">
          Lời nhắn hợp lệ. Kênh gửi liên hệ chính thức đang được cập nhật.
        </p>
      )}
    </form>
  );
}
