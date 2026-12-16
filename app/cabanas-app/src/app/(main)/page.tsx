import { Suspense } from "react";
import CalendarioDisponibilidad from "@/components/CalendarioDisponibilidad";
import { obtenerDisponibilidad } from "@/lib/disponibilidad";

async function Disponibilidad() {
  const cabanas = await obtenerDisponibilidad();
  return <CalendarioDisponibilidad cabanas={cabanas} />;
}

export default function Inicio() {
  return (
    <section className="p-10 flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold">Bienvenido a Campestre la Palma</h1>
        <p className="mt-2 text-gray-500">Consulta la disponibilidad de nuestras cabañas.</p>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Disponibilidad</h2>
        <Suspense fallback={<p className="text-gray-500">Cargando calendario…</p>}>
          <Disponibilidad />
        </Suspense>
      </div>
    </section>
  );
}
