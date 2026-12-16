import Link from "next/link";

export default function SitioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">Campestre La Palma</Link>
        <nav className="flex gap-6 text-sm">
          <Link href="/">Inicio</Link>
          <Link href="/cabanas">Cabañas</Link>
          <Link href="/contacto">Contacto</Link>
        </nav>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t px-6 py-4 text-sm text-gray-500">© Cabañas</footer>
    </div>
  );
}
