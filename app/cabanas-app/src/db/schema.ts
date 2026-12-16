import { sql } from "drizzle-orm";
import {
  pgTable, serial, text, integer, numeric, date,
  timestamp, boolean, index, check,
} from "drizzle-orm/pg-core";

export const cabanas = pgTable("cabanas", {
  id: serial("id").primaryKey(),
  nombre: text("nombre").notNull(),
  slug: text("slug").notNull().unique(),
  descripcion: text("descripcion"),
  capacidad: integer("capacidad").notNull(),
  precioBase: numeric("precio_base", { precision: 10, scale: 2 }).notNull(),
  activa: boolean("activa").notNull().default(true),
  creadoEn: timestamp("creado_en", { withTimezone: true }).notNull().defaultNow(),
});

// Precios especiales por temporada (alta, Navidad, puentes...)
export const tarifas = pgTable("tarifas", {
  id: serial("id").primaryKey(),
  cabanaId: integer("cabana_id").notNull()
    .references(() => cabanas.id, { onDelete: "cascade" }),
  nombre: text("nombre").notNull(),
  desde: date("desde").notNull(),
  hasta: date("hasta").notNull(), // no incluye este día
  precioNoche: numeric("precio_noche", { precision: 10, scale: 2 }).notNull(),
});

export const reservas = pgTable("reservas", {
  id: serial("id").primaryKey(),
  cabanaId: integer("cabana_id").notNull().references(() => cabanas.id),
  checkIn: date("check_in").notNull(),
  checkOut: date("check_out").notNull(),
  huespedNombre: text("huesped_nombre").notNull(),
  huespedEmail: text("huesped_email").notNull(),
  huespedTelefono: text("huesped_telefono"),
  personas: integer("personas").notNull(),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  estado: text("estado", { enum: ["pendiente", "pagada", "cancelada"] })
    .notNull().default("pendiente"),
  expiraEn: timestamp("expira_en", { withTimezone: true }),
  creadoEn: timestamp("creado_en", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [
  check("fechas_validas", sql`${t.checkOut} > ${t.checkIn}`),
  index("reservas_cabana_idx").on(t.cabanaId),
]);