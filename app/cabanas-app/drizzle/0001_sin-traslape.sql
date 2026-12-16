-- Custom SQL migration file, put your code below! --
CREATE EXTENSION IF NOT EXISTS btree_gist;
--> statement-breakpoint
ALTER TABLE reservas ADD CONSTRAINT reservas_sin_traslape
  EXCLUDE USING gist (
    cabana_id WITH =,
    daterange(check_in, check_out, '[)') WITH &&
  ) WHERE (estado <> 'cancelada');
