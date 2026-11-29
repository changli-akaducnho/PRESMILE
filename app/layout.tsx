import type { Metadata } from "next";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "./globals.css";
import { origin } from "@/data/seo";
import { vi } from "@/data/i18n/vi";
import { CartProvider } from "@/components/Cart";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "PRESMILE", template: "%s | PRESMILE" },
  description: "Phụ kiện phòng tắm cho góc lavabo ngăn nắp mỗi ngày.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={vi.lang}>
      <body>
        <a href="#noi-dung" className="skip">
          {vi.skip}
        </a>
        <CartProvider>
          <Header />
          <main id="noi-dung" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
