CREATE TABLE "cabanas" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" text NOT NULL,
	"slug" text NOT NULL,
	"descripcion" text,
	"capacidad" integer NOT NULL,
	"precio_base" numeric(10, 2) NOT NULL,
	"activa" boolean DEFAULT true NOT NULL,
	"creado_en" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "cabanas_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "reservas" (
	"id" serial PRIMARY KEY NOT NULL,
	"cabana_id" integer NOT NULL,
	"check_in" date NOT NULL,
	"check_out" date NOT NULL,
	"huesped_nombre" text NOT NULL,
	"huesped_email" text NOT NULL,
	"huesped_telefono" text,
	"personas" integer NOT NULL,
	"total" numeric(10, 2) NOT NULL,
	"estado" text DEFAULT 'pendiente' NOT NULL,
	"expira_en" timestamp with time zone,
	"creado_en" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "fechas_validas" CHECK ("reservas"."check_out" > "reservas"."check_in")
);
--> statement-breakpoint
CREATE TABLE "tarifas" (
	"id" serial PRIMARY KEY NOT NULL,
	"cabana_id" integer NOT NULL,
	"nombre" text NOT NULL,
	"desde" date NOT NULL,
	"hasta" date NOT NULL,
	"precio_noche" numeric(10, 2) NOT NULL
);
--> statement-breakpoint
ALTER TABLE "reservas" ADD CONSTRAINT "reservas_cabana_id_cabanas_id_fk" FOREIGN KEY ("cabana_id") REFERENCES "public"."cabanas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tarifas" ADD CONSTRAINT "tarifas_cabana_id_cabanas_id_fk" FOREIGN KEY ("cabana_id") REFERENCES "public"."cabanas"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "reservas_cabana_idx" ON "reservas" USING btree ("cabana_id");