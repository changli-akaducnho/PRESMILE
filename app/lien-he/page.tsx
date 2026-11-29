import { Crumbs, Accordion, SectionHeading } from "@/components/Common";
import { ContactForm } from "@/components/Forms";
import { faq } from "@/data/faq";
import { pageMeta } from "@/data/seo";
export const metadata = pageMeta(
  "Liên hệ & FAQ",
  "Liên hệ với PRESMILE và tìm câu trả lời cho các câu hỏi về bộ nhả kem.",
  "/lien-he",
);
export default function Page() {
  return (
    <div className="wrap page-end">
      <Crumbs current="Liên hệ" />
      <header className="page-intro">
        <p className="eyebrow">Hỗ trợ</p>
        <h1>Liên hệ PRESMILE</h1>
      </header>
      <div className="contact-grid">
        <ContactForm />
        <div>
          <SectionHeading title="Câu hỏi thường gặp" />
          <Accordion items={faq} />
        </div>
      </div>
    </div>
  );
}
