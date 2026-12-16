import { Suspense } from "react";
import CalendarioDisponibilidad from "@/components/CalendarioDisponibilidad";
import { obtenerDisponibilidad } from "@/lib/disponibilidad";
import { obtenerReservasAdmin } from "@/lib/reservas-admin";

const formatoFecha = new Intl.DateTimeFormat("es-MX", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});
const formatoPesos = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });

const fecha = (s: string) => formatoFecha.format(new Date(`${s}T00:00:00Z`));

const colorEstado: Record<string, string> = {
  pagada: "bg-green-100 text-green-800",
  pendiente: "bg-yellow-100 text-yellow-800",
  cancelada: "bg-gray-200 text-gray-600 line-through",
};

async function TablaReservas() {
  const lista = await obtenerReservasAdmin();

  if (lista.length === 0) {
    return <p className="text-gray-500">Todavía no hay reservas.</p>;
  }

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100 text-left text-gray-600 uppercase text-xs">
          <tr>
            <th className="px-4 py-3">#</th>
            <th className="px-4 py-3">Cabaña</th>
            <th className="px-4 py-3">Huésped</th>
            <th className="px-4 py-3">Contacto</th>
            <th className="px-4 py-3">Llegada</th>
            <th className="px-4 py-3">Salida</th>
            <th className="px-4 py-3 text-center">Noches</th>
            <th className="px-4 py-3 text-center">Personas</th>
            <th className="px-4 py-3 text-right">Total</th>
            <th className="px-4 py-3">Estado</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {lista.map((r) => (
            <tr key={r.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-gray-400">{r.id}</td>
              <td className="px-4 py-3 font-medium">{r.cabana}</td>
              <td className="px-4 py-3">{r.huesped}</td>
              <td className="px-4 py-3 text-gray-600">
                <div>{r.email}</div>
                {r.telefono && <div className="text-xs">{r.telefono}</div>}
              </td>
              <td className="px-4 py-3 whitespace-nowrap">{fecha(r.checkIn)}</td>
              <td className="px-4 py-3 whitespace-nowrap">{fecha(r.checkOut)}</td>
              <td className="px-4 py-3 text-center">{r.noches}</td>
              <td className="px-4 py-3 text-center">{r.personas}</td>
              <td className="px-4 py-3 text-right whitespace-nowrap">
                {formatoPesos.format(Number(r.total))}
              </td>
              <td className="px-4 py-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorEstado[r.estado]}`}>
                  {r.estado}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

async function Calendario() {
  const cabanas = await obtenerDisponibilidad();
  return <CalendarioDisponibilidad cabanas={cabanas} />;
}

export default function CalendarioAdmin() {
  return (
    <div className="flex flex-col gap-10">
      <h1 className="text-2xl font-bold">Calendario</h1>

      <section>
        <h2 className="text-lg font-semibold mb-4">Reservas</h2>
        <Suspense fallback={<p className="text-gray-500">Cargando reservas…</p>}>
          <TablaReservas />
        </Suspense>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-4">Ocupación</h2>
        <div className="bg-white rounded-lg shadow p-6 inline-block">
          <Suspense fallback={<p className="text-gray-500">Cargando calendario…</p>}>
            <Calendario />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
