import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Providers } from "../components/layout/providers";

export const metadata: Metadata = {
  title: "Marketplace Frontend",
  description: "Marketplace e-commerce con Next.js 14, NestJS y MercadoPago.",
  keywords: ["marketplace", "ecommerce", "nextjs", "nestjs", "mercadopago"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-gray-50 text-gray-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
