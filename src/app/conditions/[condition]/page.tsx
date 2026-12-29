import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, AlertCircle, Activity, Stethoscope, ChevronDown, HelpCircle } from 'lucide-react';
import { CONDITIONS } from '@/config/conditions';
import { buildConditionFAQs, truncateMeta } from '@/lib/seo/aeo-helpers';

import MedicalPseoSchema from '@/components/seo/MedicalPseoSchema';
import { isValidConditionSlug } from '@/lib/seo/slug-validator';
import { serviceLocationPath } from '@/lib/pseo/urls';

const formatText = (t: string) => t.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

function getCondition(slug: string) {
  return CONDITIONS.find(c => c.id === slug);
}

import { getHeroImageForService } from '@/config/services';

export async function generateMetadata({ params }: { params: Promise<{ condition: string }> }): Promise<Metadata> {
  const { condition } = await params;
  const cond = getCondition(condition);
  const title = truncateMeta(`${cond?.title || formatText(condition)} Tests | Henotic`, 60);
  const description = truncateMeta(
    cond?.description || `Find NABL-accredited diagnostic tests for ${formatText(condition)} with same-day digital reports at Henotic Diagnostics.`,
    155
  );
  // Use hero image from the first recommended service for a relevant thumbnail
  const heroImage = cond?.recommendedServices?.[0]
    ? getHeroImageForService(cond.recommendedServices[0])
    : 'https://cdn.henoticdiagnostics.com/Hero%20Image/medical-imaging-diagnostics-henotic-diagnostics-hero-image.webp';

  return {
    title,
    description,
    alternates: { canonical: `https://www.henoticdiagnostics.com/conditions/${condition}` },
    openGraph: {
      title,
      description,
      url: `https://www.henoticdiagnostics.com/conditions/${condition}`,
      type: 'website',
      images: [
        {
          url: `https://www.henoticdiagnostics.com/api/og?title=${encodeURIComponent(cond?.title || formatText(condition))}&subtitle=${encodeURIComponent('Diagnostic Tests • Indications & NABL Labs')}`,
          width: 1200,
          height: 630,
          alt: `${cond?.title || formatText(condition)} — Diagnostic Tests at Henotic Diagnostics`,
        },
        {
          url: heroImage,
          width: 1200,
          height: 630,
          alt: `${cond?.title || formatText(condition)} — Diagnostic Tests`,
        }
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`https://www.henoticdiagnostics.com/api/og?title=${encodeURIComponent(cond?.title || formatText(condition))}&subtitle=${encodeURIComponent('Diagnostic Tests • Indications & NABL Labs')}`],
    },
  };
}

import { getConditionPriorities } from '@/lib/seo/build-priorities';

// Pre-render top priority conditions from the ISR manifest.
// Remaining conditions render on-demand via ISR (dynamicParams = true).
export async function generateStaticParams() {
  return getConditionPriorities();
}

export default async function ConditionPage({ params }: { params: Promise<{ condition: string }> }) {
  const { condition } = await params;

  // Slug validation: prevent CDN cache pollution from invalid condition URLs
  if (!isValidConditionSlug(condition)) {
    notFound();
  }

  const cond = getCondition(condition);
  if (!cond) return <div className="min-h-screen flex items-center justify-center mt-[80px]"><p>Condition not found.</p></div>;

  const urgencyColors: Record<string, string> = {
    routine: 'bg-green-100 text-green-800 border-green-200',
    moderate: 'bg-amber-100 text-amber-800 border-amber-200',
    urgent: 'bg-red-100 text-red-800 border-red-200'
  };

  const conditionFaqs = buildConditionFAQs(cond);

  return (
    <div className="min-h-screen bg-slate-50 font-sans mt-[80px]">
      <MedicalPseoSchema type="condition" conditionId={condition} />
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-[#1e1b4b] py-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#E55D87] rounded-full mix-blend-screen filter blur-[120px] opacity-15"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border ${urgencyColors[cond.urgencyLevel]}`}>
              {cond.urgencyLevel} priority
            </span>
            <span className="text-blue-300 text-sm font-bold">{cond.bodySystem}</span>
          </div>
          <h1 id="condition-h1" className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">{cond.title}</h1>
          <p className="text-lg text-slate-300 font-medium max-w-3xl leading-relaxed">{cond.description}</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 md:px-8 -mt-8 relative z-20">
        {/* AEO Quick Answer TL;DR */}
        <div id="quick-answer" className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-blue-100 mb-8">
          <p className="text-xs font-black uppercase tracking-widest text-blue-600 mb-2">Quick Clinical Answer</p>
          <p className="text-slate-700 font-medium leading-relaxed">
            Diagnostic evaluation for <strong>{cond.title}</strong> ({cond.bodySystem}) typically includes{' '}
            <strong>{cond.recommendedServices.slice(0, 4).map(formatText).join(', ')}</strong>. At Henotic Diagnostics, NABL-accredited scans and blood investigations deliver specialist-verified reports within 4–24 hours across Navi Mumbai &amp; Mumbai.
          </p>
        </div>

        {/* Symptoms Card */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-amber-100 p-2.5 rounded-xl text-amber-600"><AlertCircle size={22} /></div>
            <h2 className="text-xl font-black text-slate-900">Common Symptoms</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {cond.symptoms.map(s => (
              <span key={s} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-bold border border-slate-200">{s}</span>
            ))}
          </div>
        </div>

        {/* Recommended Tests */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-100 p-2.5 rounded-xl text-blue-600"><Stethoscope size={22} /></div>
            <h2 className="text-xl font-black text-slate-900">Recommended Diagnostic Tests</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cond.recommendedServices.map(slug => (
              <Link
                prefetch={false} key={slug} href={serviceLocationPath(slug, 'navi-mumbai', 'kharghar')}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-blue-50 hover:border-blue-200 transition-all group">
                <div className="flex items-center gap-3">
                  <Activity size={18} className="text-blue-500 shrink-0" />
                  <span className="font-bold text-slate-700 group-hover:text-blue-700">{formatText(slug)}</span>
                </div>
                <ArrowRight size={16} className="text-slate-400 group-hover:text-blue-500 shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        {/* Condition FAQs (Synced with FAQPage JSON-LD) */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-indigo-100 p-2.5 rounded-xl text-indigo-600"><HelpCircle size={22} /></div>
            <h2 className="text-xl font-black text-slate-900">Frequently Asked Questions — {cond.title}</h2>
          </div>
          <div className="space-y-3">
            {conditionFaqs.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group bg-slate-50 rounded-2xl border border-slate-200/80 overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer font-bold text-slate-800 list-none select-none">
                  <span>{faq.question}</span>
                  <ChevronDown size={18} className="shrink-0 text-slate-400 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-5 pb-5 text-sm text-slate-600 font-medium leading-relaxed border-t border-slate-200/60 pt-3">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-[#4568dc] to-[#b06ab3] rounded-3xl p-8 text-center mb-16">
          <h3 className="text-2xl font-black text-white mb-3">Need Expert Guidance?</h3>
          <p className="text-white/80 font-medium mb-6">Our medical team can help you choose the right tests.</p>
          <Link prefetch={false} href="/contact#booking" className="inline-flex items-center gap-2 bg-white text-blue-600 font-black px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all">
            Book Consultation
          </Link>
        </div>
      </div>

      {/* Schema is generated by MedicalPseoSchema above — no inline duplicate needed */}
    </div>
  );
}
