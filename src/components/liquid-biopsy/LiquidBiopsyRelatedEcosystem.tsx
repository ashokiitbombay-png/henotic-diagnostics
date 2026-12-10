'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Building2,
  ChevronRight,
  Dna,
  ExternalLink,
  FlaskConical,
  Home,
  MapPin,
  Microscope,
  ShieldCheck,
} from 'lucide-react';
import {
  AUTHORITATIVE_ONCOLOGY_REFERENCES,
  INTERNAL_SERVICE_CLUSTERS,
  LIQUID_BIOPSY_SPECTRUM_CSS,
  REGIONAL_LIQUID_BIOPSY_LINKS,
} from '@/config/liquid-biopsy';
import CurvedMedicalLines from './CurvedMedicalLines';

const CLUSTER_META = {
  genomics: {
    code: '01',
    icon: Dna,
    topBar: 'from-purple-600 via-violet-600 to-indigo-600',
    headerBg: 'from-purple-50/90 via-violet-50/40 to-white',
    iconWrap: 'bg-purple-600 text-white shadow-purple-600/20',
    dotColor: 'bg-purple-500',
    indexHover: 'group-hover:text-purple-700',
    linkHover: 'hover:border-purple-300 hover:bg-purple-50/60 hover:text-purple-950',
    chevronWrap: 'bg-slate-100 text-slate-500 group-hover:bg-purple-700 group-hover:text-white',
    footerNote: 'CAP / NABL-Aligned Molecular Assays',
  },
  imaging: {
    code: '02',
    icon: Microscope,
    topBar: 'from-emerald-500 via-teal-500 to-cyan-600',
    headerBg: 'from-emerald-50/90 via-teal-50/40 to-white',
    iconWrap: 'bg-emerald-600 text-white shadow-emerald-600/20',
    dotColor: 'bg-emerald-500',
    indexHover: 'group-hover:text-emerald-700',
    linkHover: 'hover:border-emerald-300 hover:bg-emerald-50/60 hover:text-emerald-950',
    chevronWrap: 'bg-slate-100 text-slate-500 group-hover:bg-emerald-700 group-hover:text-white',
    footerNote: 'PET-CT Staging & Guided Biopsy Wing',
  },
  pathology: {
    code: '03',
    icon: FlaskConical,
    topBar: 'from-rose-500 via-pink-500 to-purple-600',
    headerBg: 'from-rose-50/90 via-pink-50/40 to-white',
    iconWrap: 'bg-rose-600 text-white shadow-rose-600/20',
    dotColor: 'bg-rose-500',
    indexHover: 'group-hover:text-rose-700',
    linkHover: 'hover:border-rose-300 hover:bg-rose-50/60 hover:text-rose-950',
    chevronWrap: 'bg-slate-100 text-slate-500 group-hover:bg-rose-600 group-hover:text-white',
    footerNote: 'Baseline Panels & 24/7 Home Pickup',
  },
} as const;

/**
 * Connected Precision Oncology Ecosystem (Genomic, Imaging, Pathology clusters +
 * 4 Regional Liquid Biopsy Hubs + 9 Authoritative E-E-A-T Oncology Citations).
 */
export default function LiquidBiopsyRelatedEcosystem() {
  const [activeCluster, setActiveCluster] = useState<'all' | 'genomics' | 'imaging' | 'pathology'>('all');

  const totalInternalLinks = INTERNAL_SERVICE_CLUSTERS.reduce((acc, c) => acc + c.links.length, 0);
  const clusterTabs = [
    { id: 'all' as const, label: 'All Services', count: totalInternalLinks },
    {
      id: 'genomics' as const,
      label: 'Genomic & NGS',
      count: INTERNAL_SERVICE_CLUSTERS.find((c) => c.id === 'genomics')?.links.length || 0,
    },
    {
      id: 'imaging' as const,
      label: 'Imaging & Biopsy',
      count: INTERNAL_SERVICE_CLUSTERS.find((c) => c.id === 'imaging')?.links.length || 0,
    },
    {
      id: 'pathology' as const,
      label: 'Pathology & Lab',
      count: INTERNAL_SERVICE_CLUSTERS.find((c) => c.id === 'pathology')?.links.length || 0,
    },
  ];

  const visibleClusters =
    activeCluster === 'all'
      ? INTERNAL_SERVICE_CLUSTERS
      : INTERNAL_SERVICE_CLUSTERS.filter((c) => c.id === activeCluster);

  return (
    <section
      id="related-oncology-services-references"
      aria-labelledby="related-oncology-services-heading"
      className="space-y-6 sm:space-y-8"
    >
      {/* PART 1: INTERNAL /services/... ONCOLOGY & GENOMICS ECOSYSTEM */}
      <div className="relative rounded-[1.75rem] sm:rounded-[2.25rem] bg-white border border-slate-200/90 shadow-[0_20px_55px_-16px_rgba(15,23,42,0.08)] overflow-hidden p-4 sm:p-8 lg:p-10 space-y-6 sm:space-y-8">
        <div className="absolute top-0 inset-x-0 h-1.5" style={{ background: LIQUID_BIOPSY_SPECTRUM_CSS }} />

        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 pt-1">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white bg-slate-950 px-3.5 py-1.5 rounded-full shadow-sm">
              <Dna className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              <span>Connected Precision Oncology Ecosystem</span>
            </span>
            <h2
              id="related-oncology-services-heading"
              className="text-xl sm:text-3xl font-black text-slate-950 tracking-tight leading-tight"
            >
              Related Genomic Sequencing, Oncology Imaging &amp; Pathology Services
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Explore complementary molecular diagnostics, PET-CT staging, guided biopsies, and supportive pathology workups available at Henotic Diagnostics.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter related diagnostic services"
            className="w-full xl:w-auto grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-slate-100/90 border border-slate-200/80"
          >
            {clusterTabs.map((tab) => {
              const isSelected = activeCluster === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCluster(tab.id)}
                  className={`min-h-[44px] min-w-0 px-2 sm:px-3.5 py-2 rounded-xl text-[11px] sm:text-xs font-extrabold transition inline-flex items-center justify-center gap-1.5 ${
                    isSelected
                      ? 'bg-slate-950 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-white hover:text-purple-900'
                  }`}
                >
                  <span className="truncate">{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-black shrink-0 ${
                      isSelected ? 'bg-emerald-500/25 text-emerald-300' : 'bg-slate-200/80 text-slate-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 ${
            activeCluster === 'all' ? 'lg:grid-cols-3' : 'lg:grid-cols-1'
          } gap-5 sm:gap-6 items-stretch`}
        >
          {visibleClusters.map((cluster) => {
            const meta = CLUSTER_META[cluster.id];
            const ClusterIcon = meta.icon;
            return (
              <article
                key={cluster.id}
                className="relative overflow-hidden rounded-[1.5rem] bg-white border border-slate-200/90 shadow-md flex flex-col"
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${meta.topBar}`} />
                <div className={`p-4 sm:p-5 bg-gradient-to-br ${meta.headerBg} border-b border-slate-100 space-y-3`}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${meta.iconWrap}`}>
                        <ClusterIcon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider border ${cluster.badgeClass}`}>
                        {cluster.label}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950 text-white text-[10px] font-black shrink-0">
                      <span className={`w-1.5 h-1.5 rounded-full ${meta.dotColor}`} />
                      <span>{cluster.links.length} Tests</span>
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-slate-950 leading-snug">{cluster.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{cluster.subtitle}</p>
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-4 bg-white">
                  <div
                    className={`grid gap-2 ${
                      activeCluster === 'all'
                        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-1'
                        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {cluster.links.map((link, lIdx) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        prefetch={false}
                        className={`group flex items-center justify-between gap-2.5 min-h-[44px] px-3 py-2 rounded-xl bg-slate-50/75 border border-slate-200/80 text-slate-800 text-xs font-bold transition-all ${meta.linkHover}`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className={`text-[10px] font-black text-slate-400 tabular-nums shrink-0 ${meta.indexHover}`}>
                            {String(lIdx + 1).padStart(2, '0')}
                          </span>
                          <span className="leading-snug break-words">{link.name}</span>
                        </span>
                        <span className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${meta.chevronWrap}`}>
                          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </Link>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] font-bold text-slate-500">
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${meta.dotColor}`} />
                      <span className="truncate">{meta.footerNote}</span>
                    </span>
                    <span className="text-[10px] font-black text-slate-300 shrink-0">{meta.code}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* PART 1B: 4 REGIONAL LIQUID BIOPSY NGS SERVICE HUBS */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 via-white to-purple-50/45 border border-slate-200/90 shadow-sm p-4 sm:p-6 lg:p-7 space-y-5">
          <div className="absolute top-0 inset-x-0 h-1" style={{ background: LIQUID_BIOPSY_SPECTRUM_CSS }} />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-slate-950 text-emerald-400 flex items-center justify-center shrink-0 shadow-sm">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-950 text-white text-[10px] font-extrabold uppercase tracking-wider">
                  4 Active Oncology Nodes
                </span>
                <h3 className="text-base sm:text-xl font-black text-slate-950 leading-snug mt-1">
                  Regional Liquid Biopsy NGS Service Hubs
                </h3>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  Dedicated molecular oncology coordination &amp; 24/7 ambient cfDNA blood pickup across Navi Mumbai &amp; South Mumbai
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-emerald-50 border border-emerald-200/90 text-emerald-900 text-[11px] font-extrabold uppercase tracking-wider self-start sm:self-center shrink-0">
              <Home className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>24/7 Ambient Pickup</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 items-stretch">
            {REGIONAL_LIQUID_BIOPSY_LINKS.map((loc) => {
              const HubIcon =
                loc.iconKey === 'hub'
                  ? Dna
                  : loc.iconKey === 'lab'
                  ? Building2
                  : loc.iconKey === 'pickup'
                  ? Home
                  : MapPin;
              return (
                <Link
                  key={loc.href}
                  href={loc.href}
                  prefetch={false}
                  className={`group relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between ${loc.hoverBorder}`}
                >
                  <div className={`h-1 w-full bg-gradient-to-r ${loc.accentBar}`} />
                  <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${loc.iconWrap}`}>
                            <HubIcon className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-lg border text-[10px] font-extrabold uppercase tracking-wider truncate ${loc.badgeClass}`}>
                            {loc.badge}
                          </span>
                        </div>
                        <span className="text-[11px] font-black text-slate-300 shrink-0">{loc.code}</span>
                      </div>
                      <div className="space-y-1">
                        <span className="block text-sm font-black text-slate-950 group-hover:text-purple-800 leading-snug">
                          {loc.label}
                        </span>
                        <span className="block text-xs text-slate-600 leading-relaxed">{loc.sub}</span>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                        <span className="truncate">{loc.feature}</span>
                      </span>
                      <span className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-slate-950 text-slate-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* PART 2: AUTHORITATIVE ONCOLOGY GUIDELINES & MOLECULAR STANDARDS (9 CITATIONS) */}
      <div className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] bg-gradient-to-br from-slate-950 via-[#1b1238] to-slate-900 text-white p-4 sm:p-8 lg:p-10 shadow-2xl border border-purple-500/20 space-y-6 sm:space-y-8">
        <div className="absolute top-0 inset-x-0 h-1.5" style={{ background: LIQUID_BIOPSY_SPECTRUM_CSS }} />
        <CurvedMedicalLines strokeColor="#a855f7" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-1">
          <div className="max-w-3xl space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
              <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Evidence-Based Clinical Governance &amp; Citations</span>
            </span>
            <h2 className="text-xl sm:text-3xl font-black tracking-tight text-white leading-tight">
              Authoritative Oncology Guidelines &amp; Molecular Standards
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Our ctDNA Liquid Biopsy NGS clinical workflows, companion diagnostic annotations, and quality controls reference globally recognized oncology and molecular pathology authorities.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/10 border border-white/15 text-[11px] font-extrabold text-slate-100 self-start lg:self-auto shrink-0">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>9 Peer-Reviewed &amp; Regulatory Sources</span>
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {AUTHORITATIVE_ONCOLOGY_REFERENCES.map((ref, idx) => (
            <a
              key={ref.href}
              href={ref.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 sm:p-5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 hover:border-emerald-400/40 backdrop-blur-sm transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-6 h-6 rounded-lg bg-white/10 text-[10px] font-black text-purple-200 flex items-center justify-center shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs sm:text-[13px] font-black text-white group-hover:text-emerald-300 transition-colors leading-snug">
                      {ref.org}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-extrabold uppercase tracking-wider text-emerald-200 shrink-0">
                    {ref.tag}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{ref.title}</p>
              </div>
              <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-extrabold text-purple-200 group-hover:text-emerald-300 transition-colors">
                <span>View Official Guideline</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
