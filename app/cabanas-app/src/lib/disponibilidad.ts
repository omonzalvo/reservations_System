import { and, asc, eq, gte, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import { cabanas, reservas } from "@/db/schema";

// Solo devuelve fechas: nunca datos de huéspedes al navegador
export async function obtenerDisponibilidad() {
  const listaCabanas = await db
    .select({ id: cabanas.id, nombre: cabanas.nombre })
    .from(cabanas)
    .where(eq(cabanas.activa, true))
    .orderBy(asc(cabanas.nombre));

  const ocupadas = await db
    .select({
      cabanaId: reservas.cabanaId,
      checkIn: reservas.checkIn,
      checkOut: reservas.checkOut,
    })
    .from(reservas)
    .where(and(
      ne(reservas.estado, "cancelada"),
      gte(reservas.checkOut, sql`CURRENT_DATE`),
    ));

  return listaCabanas.map((c) => ({
    ...c,
    reservas: ocupadas
      .filter((r) => r.cabanaId === c.id)
      .map(({ checkIn, checkOut }) => ({ checkIn, checkOut })),
  }));
}
