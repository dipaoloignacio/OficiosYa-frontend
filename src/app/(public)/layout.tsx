import type { ReactNode } from "react";
import { PublicFooter, PublicHeader } from "../../components/layout";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <PublicHeader />
      <div className="mx-auto max-w-6xl px-4 py-6">{children}</div>
      <PublicFooter />
    </div>
  );
}
