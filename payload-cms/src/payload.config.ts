import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';

import { Users } from './collections/Users';
import { Media } from './collections/Media';
import { Regions } from './collections/Regions';
import { Locations } from './collections/Locations';
import { PrescriptionUploads } from './collections/PrescriptionUploads';
import { BookingLeads } from './collections/BookingLeads';
import {
  HealthPackages,
  HealthCheckupPages,
  NiptPanels,
  NiptPages,
  DexaPanels,
  DexaPages,
  AllergyPanels,
  AllergyPages,
  LiquidBiopsyPanels,
  LiquidBiopsyPages,
  WesPanels,
  WesPages,
  UltrasoundPanels,
  UltrasoundPages,
  PregnancyPanels,
  PregnancyPages,
  DopplerPanels,
  DopplerPages,
  DiagnosticPanels,
  DiagnosticPages,
  PathologyPanels,
  PathologyPages,
  BreastPackages,
  BreastPages,
  FertilityPackages,
  FertilityPages,
  MriScans,
  MriPages,
  CtScans,
  CtPages,
  PetCtScans,
  PetCtPages,
  InterventionalCardiologyProcedures,
  InterventionalCardiologyPages,
  SpecialtySiloCategories,
  SpecialtySiloServices,
  SpecialtySiloGuides,
} from './collections/siloCollections';
import {
  HealthCheckupTrust,
  NiptTrust,
  DexaTrust,
  AllergyTrust,
  LiquidBiopsyTrust,
  WesTrust,
  UltrasoundTrust,
  PregnancyTrust,
  DopplerTrust,
  DiagnosticTrust,
  PathologyTrust,
  BreastTrust,
  FertilityTrust,
  MriTrust,
  CtTrust,
  PetCtTrust,
  InterventionalCardiologyTrust,
} from './globals/trustGlobals';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' | Henotic Diagnostics CMS',
    },
  },
  routes: {
    admin: '/admin',
    api: '/api',
    graphQL: '/api/graphql',
  },
  collections: [
    Users,
    Media,
    HealthPackages,
    HealthCheckupPages,
    NiptPanels,
    NiptPages,
    DexaPanels,
    DexaPages,
    AllergyPanels,
    AllergyPages,
    LiquidBiopsyPanels,
    LiquidBiopsyPages,
    WesPanels,
    WesPages,
    UltrasoundPanels,
    UltrasoundPages,
    PregnancyPanels,
    PregnancyPages,
    DopplerPanels,
    DopplerPages,
    DiagnosticPanels,
    DiagnosticPages,
    PathologyPanels,
    PathologyPages,
    BreastPackages,
    BreastPages,
    FertilityPackages,
    FertilityPages,
    MriScans,
    MriPages,
    CtScans,
    CtPages,
    PetCtScans,
    PetCtPages,
    InterventionalCardiologyProcedures,
    InterventionalCardiologyPages,
    SpecialtySiloCategories,
    SpecialtySiloServices,
    SpecialtySiloGuides,
    Regions,
    Locations,
    PrescriptionUploads,
    BookingLeads,
  ],
  globals: [
    HealthCheckupTrust,
    NiptTrust,
    DexaTrust,
    AllergyTrust,
    LiquidBiopsyTrust,
    WesTrust,
    UltrasoundTrust,
    PregnancyTrust,
    DopplerTrust,
    DiagnosticTrust,
    PathologyTrust,
    BreastTrust,
    FertilityTrust,
    MriTrust,
    CtTrust,
    PetCtTrust,
    InterventionalCardiologyTrust,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'henotic-payload-build-placeholder-secret',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    push: process.env.PAYLOAD_DB_PUSH !== 'false',
  }),
  sharp,
  upload: {
    limits: {
      fileSize: 15 * 1024 * 1024,
    },
  },
});
