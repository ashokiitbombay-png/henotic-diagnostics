import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight, User, Clock } from "lucide-react";
import type { BlogPostCard } from "@/types/cms";

interface BlogCardProps {
  post: BlogPostCard & { content?: string };
}

/** Strips HTML tags and truncates to a given character limit. */
function stripAndTruncate(html: string, maxLength: number = 120): string {
  const text = html.replace(/<[^>]*>/g, "").replace(/&[^;]+;/g, " ").trim();
  return text.length > maxLength ? text.slice(0, maxLength).trimEnd() + "…" : text;
}

/** Formats an ISO date string into a human-readable date. */
function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** Rough reading time estimate (~200 wpm). */
function readingTime(html: string): number {
  const words = html.replace(/<[^>]*>/g, "").split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

/**
 * Extracts the first image URL from HTML content.
 * Falls back through: <img src="">, <img srcset="">, background-image url().
 */
function extractFirstImageUrl(html: string | undefined): string | null {
  if (!html) return null;

  // Try <img src="...">
  const imgSrcMatch = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (imgSrcMatch?.[1]) return imgSrcMatch[1];

  // Try <img srcset="..."> (take the first URL)
  const srcsetMatch = html.match(/<img[^>]+srcset=["']([^\s"']+)/i);
  if (srcsetMatch?.[1]) return srcsetMatch[1];

  // Try background-image: url("...")
  const bgMatch = html.match(/background-image:\s*url\(["']?([^"')]+)["']?\)/i);
  if (bgMatch?.[1]) return bgMatch[1];

  return null;
}

/** Domains whitelisted in next.config.js for next/image optimization. */
const OPTIMIZED_DOMAINS = [
  "cdn.henoticdiagnostics.com",
  "secure.gravatar.com",
];

/** Check if a URL's domain is in the optimized whitelist. */
function isOptimizedDomain(url: string): boolean {
  try {
    const hostname = new URL(url).hostname;
    return OPTIMIZED_DOMAINS.some((d) => hostname === d || hostname.endsWith("." + d));
  } catch {
    return false;
  }
}

import { getBlogImageUrl } from "@/lib/blog-image-helper";

export default function BlogCard({ post }: BlogCardProps) {
  const category = post.categories?.nodes?.[0];
  const authorName = post.author?.node?.name ?? "Henotic Team";
  const avatarUrl = post.author?.node?.avatar?.url;
  const minutes = post.content ? readingTime(post.content) : null;

  const imageSrc = getBlogImageUrl(post);
  const imageAlt = post.featuredImage?.node?.altText || post.title;

  return (
    <Link
      prefetch={false}
      href={`/blog/${post.slug}`}
      className="group flex flex-col bg-white/80 backdrop-blur-sm rounded-2xl border border-white/60 shadow-md overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2"
    >
      {/* ── Image Container ─────────────────────────────── */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
        {isOptimizedDomain(imageSrc) ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            quality={75}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}

        {/* Category Badge */}
        {category && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-widest bg-white/90 backdrop-blur-md text-blue-700 shadow-lg border border-white/60">
            {category.name}
          </span>
        )}

        {/* Reading time badge */}
        {minutes && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-black/50 backdrop-blur-md text-white flex items-center gap-1">
            <Clock size={11} /> {minutes} min
          </span>
        )}

        {/* Bottom gradient overlay */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
      </div>

      {/* ── Content ──────────────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-5 md:p-6">
        {/* Date */}
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold mb-3">
          <Calendar size={13} className="shrink-0" />
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </div>

        {/* Title */}
        <h3 className="text-lg font-extrabold text-slate-900 leading-snug mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-slate-500 font-medium leading-relaxed mb-4 line-clamp-3 flex-1">
          {stripAndTruncate(post.excerpt, 140)}
        </p>

        {/* Footer: Author + CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2">
            {avatarUrl ? (
              <Image
                src={avatarUrl}
                alt={authorName}
                width={24}
                height={24}
                unoptimized={!avatarUrl.includes('cdn.henoticdiagnostics.com') && !avatarUrl.includes('gravatar.com')}
                sizes="24px"
                quality={75}
                className="rounded-full ring-2 ring-blue-100"
              />
            ) : (
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <User size={12} className="text-white" />
              </div>
            )}
            <span className="text-xs font-bold text-slate-500">{authorName}</span>
          </div>

          <span className="flex items-center gap-1 text-xs font-extrabold text-blue-600 group-hover:gap-2 transition-all duration-300">
            Read More <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
