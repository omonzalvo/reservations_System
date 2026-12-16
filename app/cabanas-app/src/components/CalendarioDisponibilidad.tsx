"use client";

import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { es } from "react-day-picker/locale";
import "react-day-picker/style.css";

type Reserva = { checkIn: string; checkOut: string };
type Cabana = { id: number; nombre: string; reservas: Reserva[] };

// "2027-01-10" -> fecha local (evita que se recorra un día por la zona horaria)
function aFecha(s: string) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export default function CalendarioDisponibilidad({ cabanas }: { cabanas: Cabana[] }) {
  const [cabanaId, setCabanaId] = useState(cabanas[0]?.id);

  if (cabanas.length === 0) {
    return <p className="text-gray-500">Aún no hay cabañas registradas.</p>;
  }

  const cabana = cabanas.find((c) => c.id === cabanaId) ?? cabanas[0];

  // El día de salida queda libre para el siguiente huésped
  const ocupados = cabana.reservas.map((r) => {
    const to = aFecha(r.checkOut);
    to.setDate(to.getDate() - 1);
    return { from: aFecha(r.checkIn), to };
  });

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-3">
        <span className="font-medium">Cabaña:</span>
        <select
          value={cabana.id}
          onChange={(e) => setCabanaId(Number(e.target.value))}
          className="border rounded px-3 py-2 bg-transparent"
        >
          {cabanas.map((c) => (
            <option key={c.id} value={c.id} className="text-black">{c.nombre}</option>
          ))}
        </select>
      </label>

      <DayPicker
        locale={es}
        numberOfMonths={2}
        disabled={[{ before: hoy }, ...ocupados]}
        modifiers={{ ocupado: ocupados }}
        modifiersClassNames={{ ocupado: "dia-ocupado" }}
      />

      <div className="flex gap-6 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block w-4 h-4 rounded dia-ocupado" /> Ocupado
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block w-4 h-4 rounded border" /> Disponible
        </span>
      </div>
    </div>
  );
}
