import type { CollectionConfig, CollectionSlug } from 'payload';
import { createCollectionRevalidateHook } from '../hooks/revalidateWebhook';
import { buildAuthorityPageFields, buildPanelFields, textArrayField } from './shared';

export const HealthPackages: CollectionConfig = {
  slug: 'health-packages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['code', 'title', 'totalTests', 'isActive', 'sortOrder'],
    group: 'Health Checkups',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('health-packages')] },
  defaultSort: 'sortOrder',
  fields: [
    { name: 'code', type: 'text', required: true, unique: true, index: true },
    { name: 'title', type: 'text', required: true },
    { name: 'subtitle', type: 'text' },
    {
      name: 'target',
      type: 'select',
      hasMany: true,
      options: ['Men', 'Women', 'Seniors'],
      defaultValue: ['Men', 'Women', 'Seniors'],
    },
    { name: 'totalTests', type: 'number', required: true },
    {
      name: 'pricing',
      type: 'group',
      fields: [
        { name: 'mrp', type: 'number', required: true },
        { name: 'sellingPrice', type: 'number', required: true },
        { name: 'currency', type: 'text', defaultValue: 'INR' },
      ],
    },
    { name: 'discountLabel', type: 'text' },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'imageUrl', type: 'text' },
    { name: 'imageWidth', type: 'number' },
    { name: 'imageHeight', type: 'number' },
    {
      name: 'theme',
      type: 'group',
      fields: [
        { name: 'archBg', type: 'text' },
        { name: 'accentBorder', type: 'text' },
        { name: 'badgeBg', type: 'text' },
        { name: 'gradientBottom', type: 'text' },
        { name: 'pillColor', type: 'text' },
        { name: 'glow', type: 'text' },
        { name: 'lineColor', type: 'text' },
      ],
    },
    { name: 'popular', type: 'checkbox', defaultValue: false },
    { name: 'fastingRequired', type: 'checkbox', defaultValue: true },
    textArrayField('highlights'),
    textArrayField('notes'),
    {
      name: 'categories',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'count', type: 'number' },
        textArrayField('tests'),
      ],
    },
    { name: 'sortOrder', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    { name: 'isActive', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
};

export const HealthCheckupPages: CollectionConfig = {
  slug: 'health-checkup-pages',
  admin: {
    useAsTitle: 'keyword',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
    group: 'Health Checkups',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('health-checkup-pages')] },
  fields: [
    ...buildAuthorityPageFields('health-packages', [
      { name: 'heroBadge', type: 'text' },
      { name: 'priceLabel', type: 'text' },
      { name: 'tatLabel', type: 'text' },
      { name: 'hubSummary', type: 'textarea' },
      { name: 'isPrimaryPillar', type: 'checkbox', defaultValue: false },
      { name: 'defaultFilter', type: 'text', defaultValue: 'ALL' },
      {
        name: 'featuredPackages',
        type: 'relationship',
        relationTo: 'health-packages',
        hasMany: true,
      },
    ]),
  ],
};

export const NiptPanels: CollectionConfig = {
  slug: 'nipt-panels',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['code', 'title', 'tat', 'isActive', 'sortOrder'],
    group: 'Prenatal Testing (NIPT)',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('nipt-panels')] },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'sampleType', type: 'text' },
    { name: 'gestation', type: 'text' },
  ]),
};

export const NiptPages: CollectionConfig = {
  slug: 'nipt-pages',
  admin: {
    useAsTitle: 'keyword',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
    group: 'Prenatal Testing (NIPT)',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('nipt-pages')] },
  fields: buildAuthorityPageFields('nipt-panels'),
};

export const DexaPanels: CollectionConfig = {
  slug: 'dexa-panels',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['code', 'title', 'tat', 'isActive', 'sortOrder'],
    group: 'Bone Health & DEXA',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('dexa-panels')] },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'scanType', type: 'text' },
    { name: 'recommendedFor', type: 'text' },
  ]),
};

export const DexaPages: CollectionConfig = {
  slug: 'dexa-pages',
  admin: {
    useAsTitle: 'keyword',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
    group: 'Bone Health & DEXA',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('dexa-pages')] },
  fields: buildAuthorityPageFields('dexa-panels'),
};

export const AllergyPanels: CollectionConfig = {
  slug: 'allergy-panels',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['code', 'title', 'tat', 'isActive', 'sortOrder'],
    group: 'Allergy Testing',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('allergy-panels')] },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'sampleType', type: 'text' },
    { name: 'recommendedFor', type: 'text' },
  ]),
};

export const AllergyPages: CollectionConfig = {
  slug: 'allergy-pages',
  admin: {
    useAsTitle: 'keyword',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
    group: 'Allergy Testing',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('allergy-pages')] },
  fields: buildAuthorityPageFields('allergy-panels'),
};

export const LiquidBiopsyPanels: CollectionConfig = {
  slug: 'liquid-biopsy-panels',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['code', 'title', 'tat', 'isActive', 'sortOrder'],
    group: 'Liquid Biopsy NGS',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('liquid-biopsy-panels')] },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'sampleType', type: 'text' },
    { name: 'recommendedFor', type: 'text' },
  ]),
};

export const LiquidBiopsyPages: CollectionConfig = {
  slug: 'liquid-biopsy-pages',
  admin: {
    useAsTitle: 'keyword',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
    group: 'Liquid Biopsy NGS',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('liquid-biopsy-pages')] },
  fields: buildAuthorityPageFields('liquid-biopsy-panels'),
};

export const WesPanels: CollectionConfig = {
  slug: 'wes-panels',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['code', 'title', 'tat', 'isActive', 'sortOrder'],
    group: 'Genetic Testing (WES)',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('wes-panels')] },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'sampleType', type: 'text' },
    { name: 'indication', type: 'text' },
  ]),
};

export const WesPages: CollectionConfig = {
  slug: 'wes-pages',
  admin: {
    useAsTitle: 'keyword',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
    group: 'Genetic Testing (WES)',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('wes-pages')] },
  fields: buildAuthorityPageFields('wes-panels'),
};

export const UltrasoundPanels: CollectionConfig = {
  slug: 'ultrasound-panels',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['code', 'title', 'tat', 'isActive', 'sortOrder'],
    group: 'Ultrasound & Sonography',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('ultrasound-panels')] },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'scanType', type: 'text' },
    { name: 'recommendedFor', type: 'text' },
  ]),
};

export const UltrasoundPages: CollectionConfig = {
  slug: 'ultrasound-pages',
  admin: {
    useAsTitle: 'keyword',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
    group: 'Ultrasound & Sonography',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('ultrasound-pages')] },
  fields: buildAuthorityPageFields('ultrasound-panels'),
};

export const PregnancyPanels: CollectionConfig = {
  slug: 'pregnancy-panels',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['code', 'title', 'tat', 'isActive', 'sortOrder'],
    group: 'Pregnancy & Fetal Medicine',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('pregnancy-panels')] },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'scanType', type: 'text' },
    { name: 'recommendedFor', type: 'text' },
  ]),
};

export const PregnancyPages: CollectionConfig = {
  slug: 'pregnancy-pages',
  admin: {
    useAsTitle: 'keyword',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
    group: 'Pregnancy & Fetal Medicine',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('pregnancy-pages')] },
  fields: buildAuthorityPageFields('pregnancy-panels'),
};

export const DopplerPanels: CollectionConfig = {
  slug: 'doppler-panels',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['code', 'title', 'tat', 'isActive', 'sortOrder'],
    group: 'Doppler Studies',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('doppler-panels')] },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'scanType', type: 'text' },
    { name: 'recommendedFor', type: 'text' },
  ]),
};

export const DopplerPages: CollectionConfig = {
  slug: 'doppler-pages',
  admin: {
    useAsTitle: 'keyword',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
    group: 'Doppler Studies',
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('doppler-pages')] },
  fields: buildAuthorityPageFields('doppler-panels'),
};

export const DiagnosticPanels: CollectionConfig = {
  slug: 'diagnostic-panels',
  labels: { singular: 'Diagnostic Package', plural: 'Diagnostic Packages' },
  admin: {
    useAsTitle: 'title',
    group: 'Diagnostic Services',
    defaultColumns: ['code', 'title', 'sortOrder', 'isActive'],
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('diagnostic-panels')] },
  defaultSort: 'sortOrder',
  fields: [
    ...buildPanelFields(),
    { name: 'scanType', type: 'text' },
    { name: 'recommendedFor', type: 'text' },
  ],
};

export const DiagnosticPages: CollectionConfig = {
  slug: 'diagnostic-pages',
  labels: { singular: 'Diagnostic Pillar Page', plural: 'Diagnostic Pillar Pages' },
  admin: {
    useAsTitle: 'slug',
    group: 'Diagnostic Services',
    defaultColumns: ['slug', 'keyword', 'lastReviewed', 'isActive'],
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('diagnostic-pages')] },
  fields: buildAuthorityPageFields('diagnostic-panels'),
};

export const PathologyPanels: CollectionConfig = {
  slug: 'pathology-panels',
  labels: { singular: 'Pathology Package', plural: 'Pathology Packages' },
  admin: {
    useAsTitle: 'title',
    group: 'Pathology & Lab Tests',
    defaultColumns: ['code', 'title', 'tat', 'sortOrder', 'isActive'],
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('pathology-panels')] },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'fastingNote', type: 'text' },
    { name: 'recommendedFor', type: 'text' },
  ]),
};

export const PathologyPages: CollectionConfig = {
  slug: 'pathology-pages',
  labels: { singular: 'Pathology Pillar Page', plural: 'Pathology Pillar Pages' },
  admin: {
    useAsTitle: 'keyword',
    group: 'Pathology & Lab Tests',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('pathology-pages')] },
  fields: buildAuthorityPageFields('pathology-panels'),
};

export const BreastPackages: CollectionConfig = {
  slug: 'breast-packages',
  labels: { singular: 'Breast Screening Package', plural: 'Breast Screening Packages' },
  admin: {
    useAsTitle: 'title',
    group: 'Breast Imaging',
    defaultColumns: ['code', 'title', 'tat', 'sortOrder', 'isActive'],
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('breast-packages')] },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'recommendedFor', type: 'text' },
  ]),
};

export const BreastPages: CollectionConfig = {
  slug: 'breast-pages',
  labels: { singular: 'Breast Imaging Pillar Page', plural: 'Breast Imaging Pillar Pages' },
  admin: {
    useAsTitle: 'keyword',
    group: 'Breast Imaging',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('breast-pages')] },
  fields: buildAuthorityPageFields('breast-packages'),
};

export const FertilityPackages: CollectionConfig = {
  slug: 'fertility-packages',
  labels: { singular: "Women's Fertility Package", plural: "Women's Fertility Packages" },
  admin: {
    useAsTitle: 'title',
    group: "Women's Health & Fertility",
    defaultColumns: ['code', 'title', 'tat', 'sortOrder', 'isActive'],
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('fertility-packages')] },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'recommendedFor', type: 'text' },
  ]),
};

export const FertilityPages: CollectionConfig = {
  slug: 'fertility-pages',
  labels: { singular: "Women's Fertility Pillar Page", plural: "Women's Fertility Pillar Pages" },
  admin: {
    useAsTitle: 'keyword',
    group: "Women's Health & Fertility",
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('fertility-pages')] },
  fields: buildAuthorityPageFields('fertility-packages'),
};

export const MriScans: CollectionConfig = {
  slug: 'mri-scans',
  labels: { singular: 'MRI Examination', plural: 'MRI Examinations (92 Catalog)' },
  admin: {
    useAsTitle: 'title',
    group: 'MRI Services',
    defaultColumns: ['code', 'title', 'category', 'protocol', 'sortOrder', 'isActive'],
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('mri-scans')] },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'category', type: 'text' },
    { name: 'protocol', type: 'text' },
  ]),
};

export const MriPages: CollectionConfig = {
  slug: 'mri-pages',
  labels: { singular: 'MRI Pillar Page', plural: 'MRI Pillar Pages (14)' },
  admin: {
    useAsTitle: 'keyword',
    group: 'MRI Services',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('mri-pages')] },
  fields: buildAuthorityPageFields('mri-scans'),
};

export const CtScans: CollectionConfig = {
  slug: 'ct-scans',
  labels: { singular: 'CT Scan Examination', plural: 'CT Scan Examinations (89 Catalog)' },
  admin: {
    useAsTitle: 'title',
    group: 'CT Scan Services',
    defaultColumns: ['code', 'title', 'category', 'protocol', 'sortOrder', 'isActive'],
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('ct-scans')] },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'category', type: 'text' },
    { name: 'protocol', type: 'text' },
  ]),
};

export const CtPages: CollectionConfig = {
  slug: 'ct-pages',
  labels: { singular: 'CT Scan Pillar Page', plural: 'CT Scan Pillar Pages (27)' },
  admin: {
    useAsTitle: 'keyword',
    group: 'CT Scan Services',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('ct-pages')] },
  fields: buildAuthorityPageFields('ct-scans'),
};

export const PetCtScans: CollectionConfig = {
  slug: 'pet-ct-scans',
  labels: {
    singular: 'PET-CT / Nuclear Medicine Protocol',
    plural: 'PET-CT & Nuclear Medicine Protocols (63 Catalog)',
  },
  admin: {
    useAsTitle: 'title',
    group: 'PET-CT & Nuclear Medicine',
    defaultColumns: ['code', 'title', 'category', 'tracerKind', 'sortOrder', 'isActive'],
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('pet-ct-scans')] },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'category', type: 'text' },
    { name: 'tracerKind', type: 'text' },
    { name: 'uptakeWindow', type: 'text' },
    { name: 'fastingRule', type: 'text' },
  ]),
};

export const PetCtPages: CollectionConfig = {
  slug: 'pet-ct-pages',
  labels: {
    singular: 'PET-CT Pillar Page',
    plural: 'PET-CT & Nuclear Medicine Pillar Pages (28)',
  },
  admin: {
    useAsTitle: 'keyword',
    group: 'PET-CT & Nuclear Medicine',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
  },
  access: { read: () => true },
  hooks: { afterChange: [createCollectionRevalidateHook('pet-ct-pages')] },
  fields: buildAuthorityPageFields('pet-ct-scans'),
};

export const InterventionalCardiologyProcedures: CollectionConfig = {
  slug: 'interventional-cardiology-procedures',
  labels: {
    singular: 'Interventional Cardiology Procedure',
    plural: 'Interventional Cardiology Procedures (28 Catalog)',
  },
  admin: {
    useAsTitle: 'title',
    group: 'Interventional Cardiology',
    defaultColumns: ['code', 'title', 'category', 'accessKind', 'sortOrder', 'isActive'],
  },
  access: { read: () => true },
  hooks: {
    afterChange: [createCollectionRevalidateHook('interventional-cardiology-procedures')],
  },
  defaultSort: 'sortOrder',
  fields: buildPanelFields([
    { name: 'slug', type: 'text', required: true, index: true },
    { name: 'shortLabel', type: 'text' },
    { name: 'category', type: 'text' },
    { name: 'accessKind', type: 'text' },
    { name: 'fastingRequired', type: 'checkbox', defaultValue: true },
    { name: 'contrastRequired', type: 'checkbox', defaultValue: true },
    { name: 'cathWindow', type: 'text' },
    { name: 'recoveryWindow', type: 'text' },
  ]),
};

export const InterventionalCardiologyPages: CollectionConfig = {
  slug: 'interventional-cardiology-pages',
  labels: {
    singular: 'Interventional Cardiology Pillar Page',
    plural: 'Interventional Cardiology Pillar Pages (26)',
  },
  admin: {
    useAsTitle: 'keyword',
    group: 'Interventional Cardiology',
    defaultColumns: ['keyword', 'slug', 'lastReviewed', 'isActive'],
  },
  access: { read: () => true },
  hooks: {
    afterChange: [createCollectionRevalidateHook('interventional-cardiology-pages')],
  },
  fields: buildAuthorityPageFields('interventional-cardiology-procedures' as CollectionSlug),
};
