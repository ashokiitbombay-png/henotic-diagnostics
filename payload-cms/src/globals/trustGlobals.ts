import type { GlobalConfig } from 'payload';
import { createGlobalRevalidateHook } from '../hooks/revalidateWebhook';
import { buildTrustGlobalFields } from '../collections/shared';

export const HealthCheckupTrust: GlobalConfig = {
  slug: 'health-checkup-trust',
  admin: { group: 'Health Checkups' },
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('health-checkup-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const NiptTrust: GlobalConfig = {
  slug: 'nipt-trust',
  admin: { group: 'Prenatal Testing (NIPT)' },
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('nipt-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const DexaTrust: GlobalConfig = {
  slug: 'dexa-trust',
  admin: { group: 'Bone Health & DEXA' },
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('dexa-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const AllergyTrust: GlobalConfig = {
  slug: 'allergy-trust',
  admin: { group: 'Allergy Testing' },
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('allergy-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const LiquidBiopsyTrust: GlobalConfig = {
  slug: 'liquid-biopsy-trust',
  admin: { group: 'Liquid Biopsy NGS' },
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('liquid-biopsy-trust')] },
  fields: buildTrustGlobalFields(true),
};

export const WesTrust: GlobalConfig = {
  slug: 'wes-trust',
  admin: { group: 'Genetic Testing (WES)' },
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('wes-trust')] },
  fields: buildTrustGlobalFields(true),
};

export const UltrasoundTrust: GlobalConfig = {
  slug: 'ultrasound-trust',
  admin: { group: 'Ultrasound & Sonography' },
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('ultrasound-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const PregnancyTrust: GlobalConfig = {
  slug: 'pregnancy-trust',
  admin: { group: 'Pregnancy & Fetal Medicine' },
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('pregnancy-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const DopplerTrust: GlobalConfig = {
  slug: 'doppler-trust',
  admin: { group: 'Doppler Studies' },
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('doppler-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const DiagnosticTrust: GlobalConfig = {
  slug: 'diagnostic-trust',
  admin: { group: 'Diagnostic Services' },
  label: 'Diagnostic Services Trust & E-E-A-T',
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('diagnostic-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const PathologyTrust: GlobalConfig = {
  slug: 'pathology-trust',
  admin: { group: 'Pathology & Lab Tests' },
  label: 'Pathology & Lab Tests Trust & E-E-A-T',
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('pathology-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const BreastTrust: GlobalConfig = {
  slug: 'breast-trust',
  admin: { group: 'Breast Imaging' },
  label: 'Breast Imaging Trust & E-E-A-T',
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('breast-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const FertilityTrust: GlobalConfig = {
  slug: 'fertility-trust',
  admin: { group: "Women's Health & Fertility" },
  label: "Women's Health & Fertility Trust & E-E-A-T",
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('fertility-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const MriTrust: GlobalConfig = {
  slug: 'mri-trust',
  admin: { group: 'MRI Services' },
  label: 'MRI Services Trust & E-E-A-T',
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('mri-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const CtTrust: GlobalConfig = {
  slug: 'ct-trust',
  admin: { group: 'CT Scan Services' },
  label: 'CT Scan Services Trust & E-E-A-T',
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('ct-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const PetCtTrust: GlobalConfig = {
  slug: 'pet-ct-trust',
  admin: { group: 'PET-CT & Nuclear Medicine' },
  label: 'PET-CT & Nuclear Medicine Trust & E-E-A-T',
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('pet-ct-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const InterventionalCardiologyTrust: GlobalConfig = {
  slug: 'interventional-cardiology-trust',
  admin: { group: 'Interventional Cardiology' },
  label: 'Interventional Cardiology Trust & E-E-A-T',
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('interventional-cardiology-trust')] },
  fields: buildTrustGlobalFields(false),
};

export const LiverFibroscanTrust: GlobalConfig = {
  slug: 'liver-fibroscan-trust',
  admin: { group: 'Liver & FibroScan®' },
  label: 'Liver & FibroScan® Trust & E-E-A-T',
  access: { read: () => true },
  hooks: { afterChange: [createGlobalRevalidateHook('liver-fibroscan-trust')] },
  fields: buildTrustGlobalFields(false),
};
