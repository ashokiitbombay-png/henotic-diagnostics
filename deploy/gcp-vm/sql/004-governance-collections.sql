-- Phase 4: Idempotent additive PostgreSQL DDL for Payload CMS v3 PSEO governance collections.
-- Safe to re-run repeatedly; never alters or drops legacy tables (e.g. wes_regions/wes_locations).

DO $$ BEGIN
  CREATE TYPE enum_partners_collection_capabilities AS ENUM ('home_phlebotomy', 'center_visit', 'both');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE enum_slug_redirects_status_code AS ENUM ('301', '308');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE enum_slug_redirects_segments AS ENUM ('1', '2', '3', '4', '5');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE enum_slug_redirects_kind AS ENUM ('legacy', 'synonym', 'alias');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE enum_published_pages_status AS ENUM ('draft', 'published', 'removed');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE enum_staff_audit_logs_actor_role AS ENUM ('admin', 'front_desk_coordinator', 'phlebotomy_dispatch');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE enum_staff_audit_logs_action AS ENUM ('view_prescription', 'export_leads_csv', 'view_patient_lead', 'verify_payment_utr');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- 1. partners
CREATE TABLE IF NOT EXISTS partners (
  id serial PRIMARY KEY NOT NULL,
  name varchar NOT NULL,
  slug varchar NOT NULL,
  master_id numeric,
  tier varchar,
  region varchar,
  region_group varchar,
  street_address varchar NOT NULL,
  locality_name varchar,
  pin_code varchar NOT NULL,
  hours varchar,
  modalities_text varchar,
  maps_url varchar,
  profile_url varchar,
  embed_map_url varchar,
  coordinates_lat numeric NOT NULL,
  coordinates_lng numeric NOT NULL,
  collection_capabilities enum_partners_collection_capabilities DEFAULT 'both' NOT NULL,
  verified_equipment_specs_tesla_strength varchar,
  verified_equipment_specs_bore_size_cm numeric,
  verified_equipment_specs_ct_slice_count numeric,
  accreditations_nabl_cert_id varchar,
  accreditations_aerb_license_id varchar,
  accreditations_iso_cert varchar,
  is_flagship boolean DEFAULT false,
  is_24x7 boolean DEFAULT false,
  verified_at timestamp(3) with time zone,
  is_active boolean DEFAULT true,
  updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
  created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS partners_slug_idx ON partners USING btree (slug);
CREATE INDEX IF NOT EXISTS partners_master_id_idx ON partners USING btree (master_id);
CREATE INDEX IF NOT EXISTS partners_region_idx ON partners USING btree (region);
CREATE INDEX IF NOT EXISTS partners_locality_name_idx ON partners USING btree (locality_name);
CREATE INDEX IF NOT EXISTS partners_pin_code_idx ON partners USING btree (pin_code);
CREATE INDEX IF NOT EXISTS partners_updated_at_idx ON partners USING btree (updated_at);
CREATE INDEX IF NOT EXISTS partners_created_at_idx ON partners USING btree (created_at);

CREATE TABLE IF NOT EXISTS partners_pet_tracer_capabilities (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES partners(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  tracer varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS partners_pet_tracer_capabilities_order_idx ON partners_pet_tracer_capabilities USING btree (_order);
CREATE INDEX IF NOT EXISTS partners_pet_tracer_capabilities_parent_id_idx ON partners_pet_tracer_capabilities USING btree (_parent_id);

CREATE TABLE IF NOT EXISTS partners_service_categories (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES partners(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  category varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS partners_service_categories_order_idx ON partners_service_categories USING btree (_order);
CREATE INDEX IF NOT EXISTS partners_service_categories_parent_id_idx ON partners_service_categories USING btree (_parent_id);

CREATE TABLE IF NOT EXISTS partners_confirmed_serviceable_pincodes (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES partners(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  pincode varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS partners_confirmed_serviceable_pincodes_order_idx ON partners_confirmed_serviceable_pincodes USING btree (_order);
CREATE INDEX IF NOT EXISTS partners_confirmed_serviceable_pincodes_parent_id_idx ON partners_confirmed_serviceable_pincodes USING btree (_parent_id);

-- 2. partner_services
CREATE TABLE IF NOT EXISTS partner_services (
  id serial PRIMARY KEY NOT NULL,
  partner_id integer NOT NULL REFERENCES partners(id) ON DELETE SET NULL,
  category_slug varchar NOT NULL,
  service_slug varchar NOT NULL,
  service_title varchar NOT NULL,
  price_inr numeric NOT NULL,
  contrast_addon_inr numeric,
  turnaround_time_text varchar NOT NULL,
  center_specific_prep_notes varchar,
  verified_at timestamp(3) with time zone NOT NULL,
  verified_by_id integer REFERENCES users(id) ON DELETE SET NULL,
  is_active boolean DEFAULT true,
  updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
  created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS partner_services_partner_idx ON partner_services USING btree (partner_id);
CREATE INDEX IF NOT EXISTS partner_services_category_slug_idx ON partner_services USING btree (category_slug);
CREATE INDEX IF NOT EXISTS partner_services_service_slug_idx ON partner_services USING btree (service_slug);
CREATE INDEX IF NOT EXISTS partner_services_verified_by_idx ON partner_services USING btree (verified_by_id);
CREATE UNIQUE INDEX IF NOT EXISTS partner_services_partner_service_slug_uniq ON partner_services USING btree (partner_id, service_slug);
CREATE INDEX IF NOT EXISTS partner_services_updated_at_idx ON partner_services USING btree (updated_at);
CREATE INDEX IF NOT EXISTS partner_services_created_at_idx ON partner_services USING btree (created_at);

CREATE TABLE IF NOT EXISTS partner_services_confirmed_serviceable_pincodes (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES partner_services(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  pincode varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS ps_confirmed_pincodes_order_idx ON partner_services_confirmed_serviceable_pincodes USING btree (_order);
CREATE INDEX IF NOT EXISTS ps_confirmed_pincodes_parent_id_idx ON partner_services_confirmed_serviceable_pincodes USING btree (_parent_id);

-- 3. medical_reviewers
CREATE TABLE IF NOT EXISTS medical_reviewers (
  id serial PRIMARY KEY NOT NULL,
  doctor_id varchar NOT NULL,
  full_name varchar NOT NULL,
  name varchar NOT NULL,
  credentials varchar NOT NULL,
  specialty varchar NOT NULL,
  council_registration_number varchar NOT NULL,
  profile_slug varchar,
  role_title varchar NOT NULL,
  degrees varchar NOT NULL,
  registration varchar NOT NULL,
  location varchar,
  experience_badge varchar,
  quote varchar,
  bio varchar,
  image_url varchar,
  is_active boolean DEFAULT true,
  updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
  created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS medical_reviewers_doctor_id_idx ON medical_reviewers USING btree (doctor_id);
CREATE UNIQUE INDEX IF NOT EXISTS medical_reviewers_profile_slug_idx ON medical_reviewers USING btree (profile_slug);
CREATE INDEX IF NOT EXISTS medical_reviewers_updated_at_idx ON medical_reviewers USING btree (updated_at);
CREATE INDEX IF NOT EXISTS medical_reviewers_created_at_idx ON medical_reviewers USING btree (created_at);

CREATE TABLE IF NOT EXISTS medical_reviewers_focus (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES medical_reviewers(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  text varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS medical_reviewers_focus_order_idx ON medical_reviewers_focus USING btree (_order);
CREATE INDEX IF NOT EXISTS medical_reviewers_focus_parent_id_idx ON medical_reviewers_focus USING btree (_parent_id);

CREATE TABLE IF NOT EXISTS medical_reviewers_linked_services (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES medical_reviewers(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  slug varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS medical_reviewers_linked_services_order_idx ON medical_reviewers_linked_services USING btree (_order);
CREATE INDEX IF NOT EXISTS medical_reviewers_linked_services_parent_id_idx ON medical_reviewers_linked_services USING btree (_parent_id);

-- 4. slug_redirects
CREATE TABLE IF NOT EXISTS slug_redirects (
  id serial PRIMARY KEY NOT NULL,
  from_path varchar NOT NULL,
  to_path varchar NOT NULL,
  source varchar NOT NULL,
  destination varchar NOT NULL,
  status_code enum_slug_redirects_status_code DEFAULT '301' NOT NULL,
  segments enum_slug_redirects_segments DEFAULT '1' NOT NULL,
  kind enum_slug_redirects_kind DEFAULT 'legacy' NOT NULL,
  reason varchar,
  is_active boolean DEFAULT true,
  updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
  created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS slug_redirects_from_path_idx ON slug_redirects USING btree (from_path);
CREATE UNIQUE INDEX IF NOT EXISTS slug_redirects_source_idx ON slug_redirects USING btree (source);
CREATE INDEX IF NOT EXISTS slug_redirects_updated_at_idx ON slug_redirects USING btree (updated_at);
CREATE INDEX IF NOT EXISTS slug_redirects_created_at_idx ON slug_redirects USING btree (created_at);

-- 5. published_pages + published_pages_rels
CREATE TABLE IF NOT EXISTS published_pages (
  id serial PRIMARY KEY NOT NULL,
  canonical_path varchar NOT NULL,
  category_slug varchar NOT NULL,
  service_slug varchar,
  location_slug varchar,
  location_id integer REFERENCES locations(id) ON DELETE SET NULL,
  status enum_published_pages_status DEFAULT 'draft' NOT NULL,
  was_ever_published boolean DEFAULT false,
  min_verified_price_inr numeric,
  content_hash varchar,
  last_quality_check_at timestamp(3) with time zone,
  removal_reason varchar,
  updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
  created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS published_pages_canonical_path_idx ON published_pages USING btree (canonical_path);
CREATE INDEX IF NOT EXISTS published_pages_category_slug_idx ON published_pages USING btree (category_slug);
CREATE INDEX IF NOT EXISTS published_pages_service_slug_idx ON published_pages USING btree (service_slug);
CREATE INDEX IF NOT EXISTS published_pages_location_slug_idx ON published_pages USING btree (location_slug);
CREATE INDEX IF NOT EXISTS published_pages_location_idx ON published_pages USING btree (location_id);
CREATE INDEX IF NOT EXISTS published_pages_status_idx ON published_pages USING btree (status);
CREATE INDEX IF NOT EXISTS published_pages_was_ever_published_idx ON published_pages USING btree (was_ever_published);
CREATE INDEX IF NOT EXISTS published_pages_content_hash_idx ON published_pages USING btree (content_hash);
CREATE INDEX IF NOT EXISTS published_pages_updated_at_idx ON published_pages USING btree (updated_at);
CREATE INDEX IF NOT EXISTS published_pages_created_at_idx ON published_pages USING btree (created_at);

CREATE TABLE IF NOT EXISTS published_pages_rels (
  id serial PRIMARY KEY NOT NULL,
  "order" integer,
  parent_id integer NOT NULL REFERENCES published_pages(id) ON DELETE CASCADE,
  path varchar NOT NULL,
  partner_services_id integer REFERENCES partner_services(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS published_pages_rels_order_idx ON published_pages_rels USING btree ("order");
CREATE INDEX IF NOT EXISTS published_pages_rels_parent_idx ON published_pages_rels USING btree (parent_id);
CREATE INDEX IF NOT EXISTS published_pages_rels_path_idx ON published_pages_rels USING btree (path);
CREATE INDEX IF NOT EXISTS published_pages_rels_partner_services_id_idx ON published_pages_rels USING btree (partner_services_id);

-- 6. staff_audit_logs (DPDP append-only)
CREATE TABLE IF NOT EXISTS staff_audit_logs (
  id serial PRIMARY KEY NOT NULL,
  event_id varchar,
  actor_id varchar NOT NULL,
  actor_role enum_staff_audit_logs_actor_role NOT NULL,
  action enum_staff_audit_logs_action NOT NULL,
  target_collection varchar NOT NULL,
  target_id varchar NOT NULL,
  ip_hash varchar NOT NULL,
  updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
  created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS staff_audit_logs_event_id_idx ON staff_audit_logs USING btree (event_id);
CREATE INDEX IF NOT EXISTS staff_audit_logs_actor_id_idx ON staff_audit_logs USING btree (actor_id);
CREATE INDEX IF NOT EXISTS staff_audit_logs_actor_role_idx ON staff_audit_logs USING btree (actor_role);
CREATE INDEX IF NOT EXISTS staff_audit_logs_action_idx ON staff_audit_logs USING btree (action);
CREATE INDEX IF NOT EXISTS staff_audit_logs_target_collection_idx ON staff_audit_logs USING btree (target_collection);
CREATE INDEX IF NOT EXISTS staff_audit_logs_target_id_idx ON staff_audit_logs USING btree (target_id);
CREATE INDEX IF NOT EXISTS staff_audit_logs_updated_at_idx ON staff_audit_logs USING btree (updated_at);
CREATE INDEX IF NOT EXISTS staff_audit_logs_created_at_idx ON staff_audit_logs USING btree (created_at);

-- 7. payload_locked_documents_rels columns, indexes & FKs
ALTER TABLE payload_locked_documents_rels
  ADD COLUMN IF NOT EXISTS partners_id integer,
  ADD COLUMN IF NOT EXISTS partner_services_id integer,
  ADD COLUMN IF NOT EXISTS medical_reviewers_id integer,
  ADD COLUMN IF NOT EXISTS slug_redirects_id integer,
  ADD COLUMN IF NOT EXISTS published_pages_id integer,
  ADD COLUMN IF NOT EXISTS staff_audit_logs_id integer;

CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_partners_id_idx ON payload_locked_documents_rels USING btree (partners_id);
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_partner_services_id_idx ON payload_locked_documents_rels USING btree (partner_services_id);
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_medical_reviewers_id_idx ON payload_locked_documents_rels USING btree (medical_reviewers_id);
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_slug_redirects_id_idx ON payload_locked_documents_rels USING btree (slug_redirects_id);
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_published_pages_id_idx ON payload_locked_documents_rels USING btree (published_pages_id);
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_staff_audit_logs_id_idx ON payload_locked_documents_rels USING btree (staff_audit_logs_id);

DO $$ BEGIN
  ALTER TABLE payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_partners_fk
    FOREIGN KEY (partners_id) REFERENCES partners(id) ON DELETE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_partner_services_fk
    FOREIGN KEY (partner_services_id) REFERENCES partner_services(id) ON DELETE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_medical_reviewers_fk
    FOREIGN KEY (medical_reviewers_id) REFERENCES medical_reviewers(id) ON DELETE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_slug_redirects_fk
    FOREIGN KEY (slug_redirects_id) REFERENCES slug_redirects(id) ON DELETE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_published_pages_fk
    FOREIGN KEY (published_pages_id) REFERENCES published_pages(id) ON DELETE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_staff_audit_logs_fk
    FOREIGN KEY (staff_audit_logs_id) REFERENCES staff_audit_logs(id) ON DELETE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
