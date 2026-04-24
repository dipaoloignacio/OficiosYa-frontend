import Link from "next/link";

export function PublicHeader() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link className="text-lg font-semibold" href="/">
          Marketplace
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/products">Productos</Link>
          <Link href="/cart">Carrito</Link>
          <Link href="/login">Ingresar</Link>
        </nav>
      </div>
    </header>
  );
}
