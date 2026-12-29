import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * 🧠 Medical-Aware Slug Formatter
 * Formats slugs cleanly for SEO Titles, Meta Descriptions, and UI Headings.
 * Converts medical acronyms (MRI, CT, PET-CT, 2D, HbA1c, DEXA) and location names properly.
 */
export function formatSlug(slug: string): string {
  if (!slug) return "";

  // Special overrides for compound terms
  const overrides: Record<string, string> = {
    "pet-scan": "PET-CT Scan",
    "pet-ct-scan": "PET-CT Scan",
    "whole-body-pet-ct": "Whole Body PET-CT",
    "mri-scan": "MRI Scan",
    "ct-scan": "CT Scan",
    "2d-echo": "2D Echo",
    "3d-4d-ultrasound": "3D/4D Ultrasound",
    "dexa-bone-scan": "DEXA Bone Scan",
    "dexa-scan": "DEXA Scan",
    "dexa-scan-for-visceral-fat": "DEXA Scan for Visceral Fat",
    "dexa-test-for-body-fat": "DEXA Test for Body Fat",
    "dexa-scan-and-body-fat": "DEXA Scan and Body Fat",
    "cost-of-dexa": "Cost of DEXA",
    "cost-of-dxa-scan": "Cost of DXA Scan",
    "dexa-for-osteoporosis": "DEXA for Osteoporosis",
    "dexa-test-for-osteoporosis": "DEXA Test for Osteoporosis",
    "osteoporosis-on-dexa-scan": "Osteoporosis on DEXA Scan",
    "dexa-scan-near-me": "DEXA Scan Near Me",
    "dexa-near-me": "DEXA Near Me",
    "dxa-near-me": "DXA Near Me",
    "bone-scan-test": "Bone Scan Test",
    "full-body-check-up": "Full Body Checkup",
    "full-body-checkup": "Full Body Checkup",
    "corporate-health-checkup": "Corporate Health Checkup",
    "nipt-test": "NIPT Test",
    "nipt-non-invasive-prenatal-testing": "NIPT Non-Invasive Prenatal Testing",
    "blood-test-nipt": "Blood Test NIPT",
    "non-invasive-prenatal-diagnosis": "Non-Invasive Prenatal Diagnosis",
    "price-of-nipt-test": "Price of NIPT Test",
    "nipt-lab-test": "NIPT Lab Test",
    "down-syndrome-prenatal-diagnosis": "Down Syndrome Prenatal Diagnosis",
    "nipt-test-in-pregnancy-cost": "NIPT Test in Pregnancy Cost",
    "non-invasive-prenatal-screening-nipt": "Non-Invasive Prenatal Screening NIPT",
    "non-invasive-prenatal-test-nipt": "Non-Invasive Prenatal Test NIPT",
    "prenatal-down-syndrome": "Prenatal Down Syndrome",
    "nips": "NIPS",
    "nipt-testing-cost": "NIPT Testing Cost",
    "nipt-test-pregnancy": "NIPT Test Pregnancy",
    "nipt-test-for-pregnancy": "NIPT Test for Pregnancy",
    "non-invasive-prenatal-screening-test": "Non-Invasive Prenatal Screening Test",
    "cost-for-nipt-test": "Cost for NIPT Test",
    "nip-t-test": "NIP-T Test",
    "npt-test-pregnancy": "NPT Test Pregnancy",
    "pregnancy-test-nipt": "Pregnancy Test NIPT",
    "navi-mumbai": "Navi Mumbai",
    "western-suburbs": "Western Suburbs",
    "central-suburbs": "Central Suburbs",
    "south-mumbai": "South Mumbai",
    "eastern-suburbs": "Eastern Suburbs",
    "mumbai-suburban": "Mumbai Suburban",
    "cbd-belapur": "CBD Belapur",
    "kopar-khairane": "Kopar Khairane",
    "thane-west": "Thane West",
    "pune-city": "Pune City"
  };

  const lowerSlug = slug.toLowerCase().trim();
  if (overrides[lowerSlug]) {
    return overrides[lowerSlug];
  }

  const acronyms = [
    "mri", "ct", "pet", "nt", "usg", "ecg", "cbc", "lft", "kft", "hba1c",
    "2d", "3d", "4d", "nipt", "nips", "nippt", "npt", "dna", "dexa", "dxa", "bmd", "tmt",
    "bpp", "fnac", "dtpa", "mag3", "gfr", "vdrl", "hiv", "hpv", "std", "sti",
    "tavr", "cbd", "hrct", "mrcp", "pns", "ec",
    "wes", "ces", "wgs", "mtdna", "cnv", "ngs", "acmg"
  ];

  return slug
    .split("-")
    .map(word => {
      const lowerWord = word.toLowerCase();
      if (acronyms.includes(lowerWord)) {
        if (lowerWord === "hba1c") return "HbA1c";
        if (lowerWord === "mtdna") return "mtDNA";
        return word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

/**
 * Normalizes a diagnostic image asset URL to canonical Cloud CDN format
 * (decode-then-encode to prevent double-encoded %2520 sequences) and rewrites
 * any legacy GCS bucket URL to https://cdn.henoticdiagnostics.com/.
 */
export function normalizeCdnAssetUrl(rawUrl: string): string {
  let decoded = rawUrl.replace(/&amp;/g, '&');
  try {
    decoded = decodeURIComponent(decoded);
  } catch { /* already decoded */ }
  // Handle legacy GCS URLs that may still exist in cached content
  if (decoded.includes("storage.googleapis.com/wp-media-henoticbucket/")) {
    const parts = decoded.split("storage.googleapis.com/wp-media-henoticbucket/");
    const encodedPath = parts[1].split('/').map(seg => {
      try {
        return encodeURIComponent(decodeURIComponent(seg));
      } catch {
        return encodeURIComponent(seg);
      }
    }).join('/');
    return "https://cdn.henoticdiagnostics.com/" + encodedPath;
  }
  // Handle CDN URLs — normalize encoding
  if (decoded.includes("cdn.henoticdiagnostics.com/")) {
    const parts = decoded.split("cdn.henoticdiagnostics.com/");
    const encodedPath = parts[1].split('/').map(seg => {
      try {
        return encodeURIComponent(decodeURIComponent(seg));
      } catch {
        return encodeURIComponent(seg);
      }
    }).join('/');
    return "https://cdn.henoticdiagnostics.com/" + encodedPath;
  }
  return decoded;
}

/**
 * Rewrites any literal legacy GCS bucket URL prefix inside arbitrary HTML/text
 * strings to https://cdn.henoticdiagnostics.com/.
 */
export function rewriteLegacyBucketUrls(text: string): string {
  if (!text) return "";
  return text.replace(
    /https?:\/\/storage\.googleapis\.com\/wp-media-henoticbucket\//gi,
    "https://cdn.henoticdiagnostics.com/",
  );
}

export function optimizeWordPressHTML(htmlContent: string): string {
  if (!htmlContent) return "";

  // Regular expression to match img tags and process them
  return htmlContent.replace(/<img([^>]+)>/gi, (match) => {
    // 1. Extract and fix src
    const srcMatch = match.match(/src=["']([^"']+)["']/i);
    if (!srcMatch) return match;

    const finalSrc = normalizeCdnAssetUrl(srcMatch[1]);
    let updatedTag = match.replace(/src=["']([^"']+)["']/i, `src="${finalSrc}"`);

    // 2. Strip srcset for CDN images — CDN doesn't support dynamic resizing,
    //    and stale WordPress srcset entries cause mobile 404s.
    if (finalSrc.includes("cdn.henoticdiagnostics.com") || finalSrc.includes("storage.googleapis.com")) {
      updatedTag = updatedTag.replace(/\s*srcset=["'][^"']*["']/gi, '');
      // Also strip data-srcset from lazy-load plugins
      updatedTag = updatedTag.replace(/\s*data-srcset=["'][^"']*["']/gi, '');
    } else if (updatedTag.includes('srcset=')) {
      // For other srcsets, normalize each URL entry
      updatedTag = updatedTag.replace(/srcset=["']([^"']+)["']/i, (_m, srcsetVal: string) => {
        const fixed = srcsetVal.split(',').map(entry => {
          const parts = entry.trim().split(/\s+/);
          if (parts.length >= 1) {
            parts[0] = normalizeCdnAssetUrl(parts[0]);
          }
          return parts.join(' ');
        }).join(', ');
        return `srcset="${fixed}"`;
      });
    }

    // 3. Prevent CLS by forcing explicit width and height if missing
    if (!updatedTag.includes("width=") && !updatedTag.includes("height=")) {
      // Inject standard 16:9 landscape aspect ratio properties
      updatedTag = updatedTag.replace("<img", '<img width="800" height="450" style="aspect-ratio: 16/9; height: auto;"');
    }

    // 4. Force decoding async and add native lazy loading if not eager
    if (!updatedTag.includes("decoding=")) {
      updatedTag = updatedTag.replace("<img", '<img decoding="async"');
    }
    
    return updatedTag;
  });
}