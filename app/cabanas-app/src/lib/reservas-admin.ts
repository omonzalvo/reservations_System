import { asc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { cabanas, reservas } from "@/db/schema";

export async function obtenerReservasAdmin() {
  return db
    .select({
      id: reservas.id,
      cabana: cabanas.nombre,
      huesped: reservas.huespedNombre,
      email: reservas.huespedEmail,
      telefono: reservas.huespedTelefono,
      checkIn: reservas.checkIn,
      checkOut: reservas.checkOut,
      noches: sql<number>`(${reservas.checkOut} - ${reservas.checkIn})`.mapWith(Number),
      personas: reservas.personas,
      total: reservas.total,
      estado: reservas.estado,
    })
    .from(reservas)
    .innerJoin(cabanas, eq(reservas.cabanaId, cabanas.id))
    .orderBy(asc(reservas.checkIn));
}
