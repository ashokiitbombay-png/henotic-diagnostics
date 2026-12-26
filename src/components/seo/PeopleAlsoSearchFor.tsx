import React from 'react';
import Link from 'next/link';
import { servicePath } from '@/lib/pseo/urls';

const RELATED_SEARCHES: Record<string, Array<{ label: string; slug: string }>> = {
  mri: [
    { label: 'MRI Brain', slug: 'mri-brain' },
    { label: 'MRI Spine', slug: 'mri-spine' },
    { label: 'MRI Knee', slug: 'mri-knee' },
    { label: 'MRI Shoulder', slug: 'mri-shoulder' },
    { label: 'Whole Body MRI', slug: 'whole-body-mri' },
    { label: 'Cardiac MRI', slug: 'cardiac-mri' },
    { label: 'MRI vs CT Scan', slug: '/compare/mri-vs-ct-scan' },
    { label: 'MRI Cost', slug: 'mri-scan' },
  ],
  ct: [
    { label: 'CT Brain', slug: 'ct-brain' },
    { label: 'HRCT Chest', slug: 'hrct-chest' },
    { label: 'CT Angiography', slug: 'ct-angiography' },
    { label: 'CT Abdomen', slug: 'abdomen-ct-scan' },
    { label: 'Low-Dose CT', slug: 'low-dose-ct' },
    { label: 'CT vs MRI', slug: '/compare/mri-vs-ct-scan' },
    { label: 'Whole Body CT', slug: 'whole-body-ct-scan' },
    { label: 'CT Scan Cost', slug: 'ct-scan' },
  ],
  pet: [
    { label: 'PET-CT Scan', slug: 'pet-ct' },
    { label: 'FDG PET-CT', slug: 'fdg-pet-ct' },
    { label: 'Cancer Screening', slug: 'cancer-screening' },
    { label: 'Oncology PET', slug: 'oncology-pet-ct' },
    { label: 'PET vs CT', slug: '/compare/pet-ct-vs-ct-scan' },
    { label: 'Bone Scan', slug: 'bone-scan' },
    { label: 'Nuclear Medicine', slug: 'nuclear-medicine' },
    { label: 'SPECT Scan', slug: 'spect-scan' },
  ],
  ultrasound: [
    { label: 'Abdominal Ultrasound', slug: 'abdominal-ultrasound' },
    { label: 'Pregnancy Sonography', slug: '/services/pregnancy-fetal-medicine/pregnancy-sonography' },
    { label: 'Thyroid Ultrasound', slug: 'thyroid-ultrasound' },
    { label: 'Breast Ultrasound', slug: 'breast-ultrasound' },
    { label: 'Pelvic Ultrasound', slug: 'pelvic-ultrasound' },
    { label: 'Color Doppler', slug: '/services/doppler-studies/color-doppler' },
    { label: 'Anomaly Scan', slug: '/services/pregnancy-fetal-medicine/anomaly-level-2-scan' },
    { label: 'NT Scan', slug: '/services/pregnancy-fetal-medicine/nt-scan' },
  ],
  blood: [
    { label: 'CBC Test', slug: 'cbc-test' },
    { label: 'Thyroid Test', slug: 'thyroid-test' },
    { label: 'Lipid Profile', slug: 'lipid-profile' },
    { label: 'Liver Function Test', slug: 'liver-function-test' },
    { label: 'Kidney Function Test', slug: 'kidney-function-test' },
    { label: 'Vitamin D Test', slug: 'vitamin-d-test' },
    { label: 'HbA1c Test', slug: 'hba1c-test' },
    { label: 'Full Body Checkup', slug: 'full-body-check-up' },
  ],
  cardiac: [
    { label: '2D Echo Test', slug: '2d-echo' },
    { label: 'ECG Test', slug: 'ecg' },
    { label: 'TMT Test', slug: 'tmt-test' },
    { label: 'Holter Monitoring', slug: 'holter-monitoring' },
    { label: 'Stress Echo', slug: 'stress-echo' },
    { label: 'Angiography', slug: 'angiography' },
    { label: 'Cardiac Screening', slug: 'cardiac-screening' },
    { label: 'Echo vs ECG', slug: '/compare/2d-echo-vs-ecg' },
  ],
  default: [
    { label: 'MRI Scan', slug: 'mri-scan' },
    { label: 'CT Scan', slug: 'ct-scan' },
    { label: 'PET-CT', slug: 'pet-ct' },
    { label: 'Ultrasound', slug: 'ultrasound' },
    { label: 'Blood Test', slug: 'blood-test' },
    { label: '2D Echo', slug: '2d-echo' },
    { label: 'Health Checkup', slug: 'health-checkup' },
    { label: 'Mammography', slug: 'mammography' },
  ],
};

const CT_TOKEN_RE = /(?:^|-)ct(?:$|-)|hrct|cect|ncct|computed-tomography/;

function getCategory(serviceSlug: string): string {
  const s = serviceSlug.toLowerCase();
  if (s.includes('mri')) return 'mri';
  if (s.includes('pet') || s.includes('nuclear') || s.includes('spect') || s.includes('bone-scan')) return 'pet';
  if (CT_TOKEN_RE.test(s)) return 'ct';
  if (s.includes('ultrasound') || s.includes('sonography') || s.includes('doppler') || (s.includes('scan') && s.includes('pregnancy'))) return 'ultrasound';
  if (s.includes('blood') || (s.includes('test') && !s.includes('stress')) || s.includes('profile') || s.includes('vitamin')) return 'blood';
  if (s.includes('echo') || s.includes('ecg') || s.includes('tmt') || s.includes('holter') || s.includes('cardiac') || s.includes('angio')) return 'cardiac';
  return 'default';
}

interface Props {
  currentServiceSlug: string;
}

export default function PeopleAlsoSearchFor({ currentServiceSlug }: Props) {
  const category = getCategory(currentServiceSlug);
  const suggestions = RELATED_SEARCHES[category] || RELATED_SEARCHES.default;
  const filtered = suggestions.filter(s => s.slug !== currentServiceSlug);

  return (
    <section className="py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-lg font-black text-slate-800 mb-4">
          People Also Search For
        </h3>
        <div className="flex flex-wrap gap-2">
          {filtered.map(item => (
            <Link
              key={item.slug}
              href={item.slug.startsWith('/') ? item.slug : servicePath(item.slug)}
              prefetch={false}
              className="pas-pill"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
