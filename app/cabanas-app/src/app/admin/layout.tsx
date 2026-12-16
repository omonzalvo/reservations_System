import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      <aside className="w-56 bg-gray-900 text-gray-100 p-5 flex flex-col gap-3 text-sm">
        <p className="text-lg font-bold mb-4">Panel Admin</p>
        <Link href="/admin/reservas">Reservas</Link>
        <Link href="/admin/calendario">Calendario</Link>
        <Link href="/admin/cabanas">Cabañas</Link>
        <Link href="/admin/tarifas">Tarifas</Link>
      </aside>
      <main className="flex-1 p-8 bg-gray-50 text-gray-900">{children}</main>
    </div>
  );
}
