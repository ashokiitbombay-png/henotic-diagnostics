'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import {
  WES_AUTHORITATIVE_REFERENCES,
  WES_INTERNAL_SERVICE_CLUSTERS,
  WES_REGIONAL_HUB_LINKS,
} from '@/config/wes-test';

export default function WesRelatedEcosystem({
  showRegionalHubCards = true,
}: {
  showRegionalHubCards?: boolean;
}) {
  const [clusterId, setClusterId] = useState('all');
  const visibleClusters =
    clusterId === 'all'
      ? WES_INTERNAL_SERVICE_CLUSTERS
      : WES_INTERNAL_SERVICE_CLUSTERS.filter((c) => c.id === clusterId);

  return (
    <section className="rounded-[2rem] bg-white/95 border border-purple-100 p-5 sm:p-8 lg:p-10 shadow-sm space-y-8">
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Connected Genomics, Imaging &amp; Pathology Ecosystem
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Complementary diagnostic services integrated with Whole Exome Sequencing interpretation.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[{ id: 'all', label: 'All Clusters' }, ...WES_INTERNAL_SERVICE_CLUSTERS.map((c) => ({ id: c.id, label: c.label }))].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setClusterId(tab.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-extrabold border transition ${
                  clusterId === tab.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-purple-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visibleClusters.map((cluster) => (
            <div key={cluster.id} className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 space-y-3">
              <div>
                <h3 className="text-base font-black text-slate-950">{cluster.title}</h3>
                <p className="text-xs text-slate-600 mt-0.5">{cluster.subtitle}</p>
              </div>
              <ul className="space-y-1.5 text-xs font-semibold">
                {cluster.links.map((lnk) => (
                  <li key={lnk.href}>
                    <Link
                      href={lnk.href}
                      prefetch={false}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white border border-slate-200/80 hover:border-purple-300 hover:text-purple-800 transition"
                    >
                      <span>{lnk.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Featured Regional Hubs (location pages only — omitted on L1 service authority pages) */}
      {showRegionalHubCards && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {WES_REGIONAL_HUB_LINKS.map((hub) => (
            <Link
              key={hub.href}
              href={hub.href}
              prefetch={false}
              className="rounded-2xl border border-purple-200/80 bg-purple-50/40 hover:bg-purple-50 p-4 transition space-y-1.5"
            >
              <span className="inline-block text-[10px] font-black uppercase tracking-wider text-purple-800">
                {hub.code} · {hub.badge}
              </span>
              <p className="text-sm font-black text-slate-950">{hub.label}</p>
              <p className="text-xs text-slate-600">{hub.sub}</p>
              <span className="inline-block text-[11px] font-bold text-emerald-700">{hub.feature}</span>
            </Link>
          ))}
        </div>
      )}

      {/* 9 Authoritative References */}
      <div className="pt-4 border-t border-slate-100 space-y-3">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-purple-700" aria-hidden="true" />
          <span>Authoritative Clinical Genomics References &amp; Standards</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {WES_AUTHORITATIVE_REFERENCES.map((ref) => (
            <a
              key={ref.href}
              href={ref.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 bg-white hover:border-purple-300 p-3.5 transition flex flex-col gap-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black text-purple-900">{ref.org}</span>
                <span className="text-[10px] font-bold text-slate-500">{ref.tag}</span>
              </div>
              <span className="text-xs text-slate-600 leading-snug">{ref.title}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
