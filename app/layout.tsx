import type { Metadata } from "next";
import "./globals.css";
import { SiteConfigProvider } from "@/context/SiteConfigContext";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import ProductDetailModal from "@/components/ProductDetailModal";

export const metadata: Metadata = {
  title: "DAILY NEW DEALS LLC | Amazon FBA Wholesale & E-Commerce",
  description:
    "DAILY NEW DEALS LLC — Florida LLC (1317 Edgewater Dr #5401, Orlando, FL 32804). Wholesale trade, product sourcing, and Amazon FBA retail.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen m-0 p-0 overflow-x-hidden bg-[#f7e5d9] text-[#2e1d14] selection:bg-[#4a2e20] selection:text-white">
        <SiteConfigProvider>
          <CartProvider>
            {children}
            <CartDrawer />
            <ProductDetailModal />
          </CartProvider>
        </SiteConfigProvider>
      </body>
    </html>
  );
}
