-- Phase 1 (Liver & FibroScan®): Idempotent additive PostgreSQL DDL matching Payload CMS v3 Drizzle schema.
-- Safe to re-run repeatedly; never alters or drops existing tables.

-- 1. liver_fibroscan_panels
CREATE TABLE IF NOT EXISTS liver_fibroscan_panels (
  id serial PRIMARY KEY NOT NULL,
  code varchar NOT NULL,
  badge_number varchar,
  top_pill_label varchar,
  title varchar NOT NULL,
  subtitle varchar,
  short_tag varchar,
  tests_count_number varchar,
  tests_count_unit varchar,
  total_tests_label varchar,
  total_tests_count varchar,
  tat varchar,
  slug varchar NOT NULL,
  short_label varchar,
  category varchar,
  modality varchar,
  fasting_window varchar,
  scan_window varchar,
  report_tat varchar,
  ribbon_text varchar,
  pricing_mrp numeric NOT NULL,
  pricing_selling_price numeric NOT NULL,
  pricing_currency varchar DEFAULT 'INR'::varchar,
  discount_label varchar,
  image_id integer REFERENCES media(id) ON DELETE SET NULL,
  image_url varchar,
  image_alt varchar,
  image_width numeric,
  image_height numeric,
  theme_arch_bg varchar,
  theme_accent_border varchar,
  theme_badge_bg varchar,
  theme_gradient_bottom varchar,
  theme_pill_color varchar,
  theme_glow varchar,
  theme_line_color varchar,
  theme_gradient_below_image varchar,
  theme_card_header_tint varchar,
  theme_cta_gradient varchar,
  theme_text_accent varchar,
  popular boolean DEFAULT false,
  sort_order numeric DEFAULT 100,
  is_active boolean DEFAULT true,
  updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
  created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS liver_fibroscan_panels_code_idx ON liver_fibroscan_panels USING btree (code);
CREATE INDEX IF NOT EXISTS liver_fibroscan_panels_slug_idx ON liver_fibroscan_panels USING btree (slug);
CREATE INDEX IF NOT EXISTS liver_fibroscan_panels_image_idx ON liver_fibroscan_panels USING btree (image_id);
CREATE INDEX IF NOT EXISTS liver_fibroscan_panels_updated_at_idx ON liver_fibroscan_panels USING btree (updated_at);
CREATE INDEX IF NOT EXISTS liver_fibroscan_panels_created_at_idx ON liver_fibroscan_panels USING btree (created_at);

CREATE TABLE IF NOT EXISTS liver_fibroscan_panels_tags (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_panels(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  text varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_panels_tags_order_idx ON liver_fibroscan_panels_tags USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_panels_tags_parent_id_idx ON liver_fibroscan_panels_tags USING btree (_parent_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_panels_col_headers (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_panels(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  text varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_panels_col_headers_order_idx ON liver_fibroscan_panels_col_headers USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_panels_col_headers_parent_id_idx ON liver_fibroscan_panels_col_headers USING btree (_parent_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_panels_parameters (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_panels(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  param varchar NOT NULL,
  detail varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_panels_parameters_order_idx ON liver_fibroscan_panels_parameters USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_panels_parameters_parent_id_idx ON liver_fibroscan_panels_parameters USING btree (_parent_id);

-- 2. liver_fibroscan_pages
CREATE TABLE IF NOT EXISTS liver_fibroscan_pages (
  id serial PRIMARY KEY NOT NULL,
  slug varchar NOT NULL,
  keyword varchar,
  short_label varchar,
  meta_title varchar,
  meta_description varchar,
  eyebrow varchar,
  h1 varchar,
  hero_subtitle varchar,
  intro varchar,
  quick_answer varchar,
  cutout_image varchar,
  primary_image_media_id integer REFERENCES media(id) ON DELETE SET NULL,
  primary_image_url varchar,
  primary_image_alt varchar,
  primary_image_caption varchar,
  primary_image_width numeric,
  primary_image_height numeric,
  last_reviewed varchar,
  is_active boolean DEFAULT true,
  updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
  created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS liver_fibroscan_pages_slug_idx ON liver_fibroscan_pages USING btree (slug);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_primary_image_media_idx ON liver_fibroscan_pages USING btree (primary_image_media_id);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_updated_at_idx ON liver_fibroscan_pages USING btree (updated_at);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_created_at_idx ON liver_fibroscan_pages USING btree (created_at);

CREATE TABLE IF NOT EXISTS liver_fibroscan_pages_secondary_keywords (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_pages(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  text varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_secondary_keywords_order_idx ON liver_fibroscan_pages_secondary_keywords USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_secondary_keywords_parent_id_idx ON liver_fibroscan_pages_secondary_keywords USING btree (_parent_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_pages_featured_panel_codes (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_pages(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  text varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_featured_panel_codes_order_idx ON liver_fibroscan_pages_featured_panel_codes USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_featured_panel_codes_parent_id_idx ON liver_fibroscan_pages_featured_panel_codes USING btree (_parent_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_pages_who_should_book (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_pages(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  text varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_who_should_book_order_idx ON liver_fibroscan_pages_who_should_book USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_who_should_book_parent_id_idx ON liver_fibroscan_pages_who_should_book USING btree (_parent_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_pages_sections (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_pages(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  heading varchar NOT NULL,
  body varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_sections_order_idx ON liver_fibroscan_pages_sections USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_sections_parent_id_idx ON liver_fibroscan_pages_sections USING btree (_parent_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_pages_preparation (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_pages(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  text varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_preparation_order_idx ON liver_fibroscan_pages_preparation USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_preparation_parent_id_idx ON liver_fibroscan_pages_preparation USING btree (_parent_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_pages_faqs (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_pages(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  question varchar NOT NULL,
  answer varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_faqs_order_idx ON liver_fibroscan_pages_faqs USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_faqs_parent_id_idx ON liver_fibroscan_pages_faqs USING btree (_parent_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_pages_related_slugs (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_pages(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  text varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_related_slugs_order_idx ON liver_fibroscan_pages_related_slugs USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_related_slugs_parent_id_idx ON liver_fibroscan_pages_related_slugs USING btree (_parent_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_pages_rels (
  id serial PRIMARY KEY NOT NULL,
  "order" integer,
  parent_id integer NOT NULL REFERENCES liver_fibroscan_pages(id) ON DELETE CASCADE,
  path varchar NOT NULL,
  liver_fibroscan_panels_id integer REFERENCES liver_fibroscan_panels(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_rels_order_idx ON liver_fibroscan_pages_rels USING btree ("order");
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_rels_parent_idx ON liver_fibroscan_pages_rels USING btree (parent_id);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_rels_path_idx ON liver_fibroscan_pages_rels USING btree (path);
CREATE INDEX IF NOT EXISTS liver_fibroscan_pages_rels_liver_fibroscan_panels_id_idx ON liver_fibroscan_pages_rels USING btree (liver_fibroscan_panels_id);

-- 3. liver_fibroscan_trust (Global)
CREATE TABLE IF NOT EXISTS liver_fibroscan_trust (
  id serial PRIMARY KEY NOT NULL,
  google_rating_rating numeric,
  google_rating_review_count numeric,
  google_rating_profile_url varchar,
  google_rating_maps_url varchar,
  updated_at timestamp(3) with time zone,
  created_at timestamp(3) with time zone
);

CREATE TABLE IF NOT EXISTS liver_fibroscan_trust_infrastructure (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_trust(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  title varchar NOT NULL,
  subtitle varchar,
  tag varchar,
  image_id integer REFERENCES media(id) ON DELETE SET NULL,
  image_url varchar
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_infrastructure_order_idx ON liver_fibroscan_trust_infrastructure USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_infrastructure_parent_id_idx ON liver_fibroscan_trust_infrastructure USING btree (_parent_id);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_infrastructure_image_idx ON liver_fibroscan_trust_infrastructure USING btree (image_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_trust_doctors (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_trust(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  doctor_id varchar,
  name varchar NOT NULL,
  role_title varchar,
  degrees varchar,
  registration varchar,
  location varchar,
  experience_badge varchar,
  quote varchar,
  bio varchar,
  image_id integer REFERENCES media(id) ON DELETE SET NULL,
  image_url varchar
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_doctors_order_idx ON liver_fibroscan_trust_doctors USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_doctors_parent_id_idx ON liver_fibroscan_trust_doctors USING btree (_parent_id);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_doctors_image_idx ON liver_fibroscan_trust_doctors USING btree (image_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_trust_doctors_focus (
  _order integer NOT NULL,
  _parent_id varchar NOT NULL REFERENCES liver_fibroscan_trust_doctors(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  text varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_doctors_focus_order_idx ON liver_fibroscan_trust_doctors_focus USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_doctors_focus_parent_id_idx ON liver_fibroscan_trust_doctors_focus USING btree (_parent_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_trust_doctors_highlights (
  _order integer NOT NULL,
  _parent_id varchar NOT NULL REFERENCES liver_fibroscan_trust_doctors(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  label varchar NOT NULL,
  value varchar NOT NULL
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_doctors_highlights_order_idx ON liver_fibroscan_trust_doctors_highlights USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_doctors_highlights_parent_id_idx ON liver_fibroscan_trust_doctors_highlights USING btree (_parent_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_trust_certificates (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_trust(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  cert_id varchar,
  name varchar NOT NULL,
  authority varchar,
  "desc" varchar,
  logo_id integer REFERENCES media(id) ON DELETE SET NULL,
  logo_url varchar,
  cert_image_id integer REFERENCES media(id) ON DELETE SET NULL,
  cert_image_url varchar
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_certificates_order_idx ON liver_fibroscan_trust_certificates USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_certificates_parent_id_idx ON liver_fibroscan_trust_certificates USING btree (_parent_id);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_certificates_logo_idx ON liver_fibroscan_trust_certificates USING btree (logo_id);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_certificates_cert_image_idx ON liver_fibroscan_trust_certificates USING btree (cert_image_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_trust_awards (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_trust(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  award_id varchar,
  title varchar NOT NULL,
  category varchar,
  year varchar,
  organization varchar,
  description varchar,
  badge_label varchar,
  accent_glow varchar,
  image_id integer REFERENCES media(id) ON DELETE SET NULL,
  image_url varchar
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_awards_order_idx ON liver_fibroscan_trust_awards USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_awards_parent_id_idx ON liver_fibroscan_trust_awards USING btree (_parent_id);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_awards_image_idx ON liver_fibroscan_trust_awards USING btree (image_id);

CREATE TABLE IF NOT EXISTS liver_fibroscan_trust_testimonials (
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES liver_fibroscan_trust(id) ON DELETE CASCADE,
  id varchar PRIMARY KEY NOT NULL,
  name varchar NOT NULL,
  service varchar,
  quote varchar NOT NULL,
  rating numeric DEFAULT 5,
  image_id integer REFERENCES media(id) ON DELETE SET NULL,
  image_url varchar
);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_testimonials_order_idx ON liver_fibroscan_trust_testimonials USING btree (_order);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_testimonials_parent_id_idx ON liver_fibroscan_trust_testimonials USING btree (_parent_id);
CREATE INDEX IF NOT EXISTS liver_fibroscan_trust_testimonials_image_idx ON liver_fibroscan_trust_testimonials USING btree (image_id);

-- 4. payload_locked_documents_rels columns, indexes & FKs
ALTER TABLE payload_locked_documents_rels
  ADD COLUMN IF NOT EXISTS liver_fibroscan_panels_id integer,
  ADD COLUMN IF NOT EXISTS liver_fibroscan_pages_id integer;

CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_liver_fibroscan_panels_id_idx ON payload_locked_documents_rels USING btree (liver_fibroscan_panels_id);
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_liver_fibroscan_pages_id_idx ON payload_locked_documents_rels USING btree (liver_fibroscan_pages_id);

DO $$ BEGIN
  ALTER TABLE payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_liver_fibroscan_panels_fk
    FOREIGN KEY (liver_fibroscan_panels_id) REFERENCES liver_fibroscan_panels(id) ON DELETE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  ALTER TABLE payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_liver_fibroscan_pages_fk
    FOREIGN KEY (liver_fibroscan_pages_id) REFERENCES liver_fibroscan_pages(id) ON DELETE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
