import Link from "next/link";
import { siteConfig } from "@/config/site";
import { routesConfig } from "@/config/routes";
import FooterHeadquartersCards from "./FooterHeadquartersCards";
import NewsletterSignup from "@/components/ui/NewsletterSignup";

export default function SiteFooter() {
  return (
    <footer className="relative text-white font-sans pt-10 pb-20 sm:pt-12 sm:pb-12 lg:pt-14 lg:pb-10 overflow-hidden bg-header-footer-gradient">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-20">
        {/* SECTION 1: DEEP-3D GLASS CORPORATE HEADQUARTERS, FLAGSHIP RATE CARDS & MAP */}
        <div className="pb-7 sm:pb-8 lg:pb-10 border-b border-white/20">
          <FooterHeadquartersCards />
        </div>

        {/* SECTION 2: ARCHITECTURE LINKS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-8 py-7 sm:py-8 lg:py-10 border-b border-white/20">
          <div className="bg-white/10 lg:bg-transparent border border-white/15 lg:border-0 rounded-2xl lg:rounded-none p-4 sm:p-5 lg:p-0">
            <h4 className="sf-h mb-3 sm:mb-4 pb-2">Core Diagnostics</h4>
            <ul className="sf-list flex flex-col gap-2 sm:gap-2.5 text-[13px] sm:text-sm leading-snug font-semibold text-white/90 break-words">
              <li><Link prefetch={false} href={routesConfig.getServiceUrl("mri-scan")}>MRI Scan (3T)</Link></li>
              <li><Link prefetch={false} href={routesConfig.getServiceUrl("ct-scan")}>CT Scan (128 Slice)</Link></li>
              <li><Link prefetch={false} href={routesConfig.getServiceUrl("pet-ct")}>PET-CT Scan</Link></li>
              <li><Link prefetch={false} href={routesConfig.getServiceUrl("ultrasound")}>Ultrasound / USG</Link></li>
              <li><Link prefetch={false} href="/pricing" className="text-emerald-300 font-bold">Test Pricing &amp; Cost Estimator</Link></li>
              <li><Link prefetch={false} href="/tools" className="text-sky-200 font-bold">Clinical Tools &amp; Symptom Checker</Link></li>
              <li><Link prefetch={false} href="/pay-online" className="text-amber-300 font-bold">Pay Online (UPI / ICICI Bank)</Link></li>
            </ul>
          </div>
          <div className="bg-white/10 lg:bg-transparent border border-white/15 lg:border-0 rounded-2xl lg:rounded-none p-4 sm:p-5 lg:p-0">
            <h4 className="sf-h mb-3 sm:mb-4 pb-2">Pathology</h4>
            <ul className="sf-list flex flex-col gap-2 sm:gap-2.5 text-[13px] sm:text-sm leading-snug font-semibold text-white/90 break-words">
              <li><Link prefetch={false} href={routesConfig.getServiceUrl("blood-test")}>Blood Tests</Link></li>
              <li><Link prefetch={false} href={routesConfig.getServiceUrl("full-body-check-up")}>Full Body Checkups</Link></li>
              <li><Link prefetch={false} href={routesConfig.services}>Specialized Profiles</Link></li>
              <li><a href={siteConfig.url} target="_blank" rel="noreferrer">Corporate Site ↗</a></li>
            </ul>
          </div>
          <div className="bg-white/10 lg:bg-transparent border border-white/15 lg:border-0 rounded-2xl lg:rounded-none p-4 sm:p-5 lg:p-0">
            <h4 className="sf-h mb-3 sm:mb-4 pb-2">Web Presence</h4>
            <ul className="sf-list flex flex-col gap-2 sm:gap-2.5 text-[13px] sm:text-sm leading-snug font-semibold text-white/90 break-words">
              <li><a href="https://medium.com/@henoticdiagnostics" target="_blank" rel="noreferrer">Medium Blog</a></li>
              <li><a href="https://www.reddit.com/user/Top_Pen3672/" target="_blank" rel="noreferrer">Reddit Community</a></li>
              <li><a href="https://www.tumblr.com/henotichealthcare" target="_blank" rel="noreferrer">Tumblr Updates</a></li>
              <li><a href="https://www.peeptown.com/medical-diagnostic-imaging-center/henoticdiagnostics" target="_blank" rel="noreferrer">Peeptown</a></li>
            </ul>
          </div>
          <div className="bg-white/10 lg:bg-transparent border border-white/15 lg:border-0 rounded-2xl lg:rounded-none p-4 sm:p-5 lg:p-0">
            <h4 className="sf-h mb-3 sm:mb-4 pb-2">Sitemap &amp; Dev</h4>
            <ul className="sf-list flex flex-col gap-2 sm:gap-2.5 text-[13px] sm:text-sm leading-snug font-semibold text-white/90 break-words">
              <li><Link prefetch={false} href="/locations">Geographical Directory</Link></li>
              <li><Link prefetch={false} href="/city">City Hubs</Link></li>
              <li><Link prefetch={false} href="/sitemap">HTML Sitemap</Link></li>
              <li><a href="/sitemap.xml">XML Sitemap</a></li>
              <li><a href="/api/products/feed">Product Feed</a></li>
              <li><a href="/robots.txt">Robots.txt</a></li>
              <li><a href="https://github.com/ashokiitbombay-png/headless-henotics" target="_blank" rel="noreferrer">Open Source</a></li>
              <li><a href={`mailto:${siteConfig.contact.email}`}>Support Email</a></li>
            </ul>
          </div>
        </div>

        {/* SECTION 3: PATIENT POLICIES & SOCIAL MEDIA */}
        <div className="py-7 sm:py-8 lg:py-10 border-b border-white/20 flex flex-col gap-5 sm:gap-6">
          <div className="bg-white/10 border border-white/20 rounded-2xl sm:rounded-3xl p-4 sm:p-5 lg:px-6 lg:py-5 backdrop-blur-md">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5 lg:gap-6">
              <h5 className="text-xs font-black text-white/95 uppercase tracking-[0.22em] text-center lg:text-left shrink-0">
                Patient Care &amp; Legal Policies
              </h5>
              <div className="sf-pol flex flex-wrap justify-center lg:justify-end gap-2 sm:gap-2.5 lg:gap-x-5 lg:gap-y-2 text-xs md:text-sm font-semibold text-white/90">
                <Link prefetch={false} href={routesConfig.privacy} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 lg:px-0 lg:py-0 lg:rounded-none lg:bg-transparent lg:border-0">Privacy Policy</Link>
                <Link prefetch={false} href={routesConfig.terms} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 lg:px-0 lg:py-0 lg:rounded-none lg:bg-transparent lg:border-0">Terms of Service</Link>
                <Link prefetch={false} href="/cancellation-policy" className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 lg:px-0 lg:py-0 lg:rounded-none lg:bg-transparent lg:border-0">Cancellation Policy</Link>
                <Link prefetch={false} href="/delivery-policy" className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 lg:px-0 lg:py-0 lg:rounded-none lg:bg-transparent lg:border-0">Delivery Policy</Link>
                <Link prefetch={false} href="/grievance-policy" className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 lg:px-0 lg:py-0 lg:rounded-none lg:bg-transparent lg:border-0">Grievance Redressal</Link>
                <Link prefetch={false} href="/medical-disclaimer" className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 lg:px-0 lg:py-0 lg:rounded-none lg:bg-transparent lg:border-0">Medical Disclaimer</Link>
                <Link prefetch={false} href="/refund-policy" className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 lg:px-0 lg:py-0 lg:rounded-none lg:bg-transparent lg:border-0">Refund Policy</Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
              <span className="text-xs font-black text-white/95 uppercase tracking-[0.22em]">
                Social Media Pages
              </span>
              <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
                <a aria-label="Facebook" href={siteConfig.socials.facebook} target="_blank" rel="noreferrer" className="sf-soc hover:text-blue-600 font-bold text-xs">
                  f
                </a>
                <a aria-label="Instagram" href={siteConfig.socials.instagram} target="_blank" rel="noreferrer" className="sf-soc hover:text-pink-600 font-bold text-xs">
                  IG
                </a>
                <a aria-label="X Twitter" href={siteConfig.socials.twitter} target="_blank" rel="noreferrer" className="sf-soc hover:text-black font-bold text-xs">
                  X
                </a>
                <a aria-label="LinkedIn" href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer" className="sf-soc hover:text-blue-700 font-bold text-xs">
                  in
                </a>
                <a aria-label="YouTube" href={siteConfig.socials.youtube} target="_blank" rel="noreferrer" className="sf-soc hover:text-red-600 font-bold text-xs">
                  YT
                </a>
                <a aria-label="Pinterest" href={siteConfig.socials.pinterest} target="_blank" rel="noreferrer" className="sf-soc hover:text-red-500 font-bold text-base font-serif">
                  P
                </a>
              </div>
            </div>
            <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[10px] font-bold text-white/85 tracking-[0.2em] uppercase">
              ISO 9001:2015 Certified Center
            </div>
          </div>
        </div>

        {/* SECTION 4: STAY UPDATED & SECURE PAYMENT PARTNERS */}
        <div className="py-7 sm:py-8 lg:py-10 flex flex-col gap-4 sm:gap-5">
          {/* Stay Updated (Newsletter) */}
          <div className="rounded-2xl sm:rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md p-5 sm:p-6 lg:px-8 lg:py-6 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
              <div className="lg:col-span-5 text-center lg:text-left">
                <h4 className="font-extrabold uppercase tracking-[0.22em] text-xs sm:text-sm mb-1.5 text-white">
                  Stay Updated
                </h4>
                <p className="text-xs sm:text-[13px] font-medium text-white/80 leading-relaxed max-w-md mx-auto lg:mx-0">
                  Subscribe to our newsletter for health tips, diagnostic insights, and exclusive offers.
                </p>
              </div>
              <div className="lg:col-span-7 w-full max-w-lg mx-auto lg:max-w-none">
                <NewsletterSignup variant="compact" />
              </div>
            </div>
          </div>

          {/* Secure Payment Partners (directly below Stay Updated / Subscribe) */}
          <div className="rounded-[24px] sm:rounded-[28px] border border-white/25 bg-black/10 backdrop-blur-md px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-6 shadow-lg">
            <p className="text-center text-xs sm:text-sm font-extrabold text-white uppercase tracking-[0.22em] mb-4 sm:mb-5">
              Secure Payment Partners
            </p>

            {/* Mobile/Tablet: 3 + 3 + 1 pyramid | Desktop: single 7-column row */}
            <div className="max-w-[420px] lg:max-w-none mx-auto grid grid-cols-6 lg:grid-cols-7 gap-2.5 sm:gap-3 lg:gap-3.5 items-center">
              <div className="sf-pay-pill col-span-2 lg:col-span-1" aria-label="Paytm" role="img">
                <span className="text-[14px] sm:text-[16px] font-extrabold tracking-tight leading-none">
                  <span className="text-[#002970]">Pay</span>
                  <span className="text-[#1f7db5]">tm</span>
                </span>
              </div>

              <div className="sf-pay-pill col-span-2 lg:col-span-1" aria-label="Google Pay" role="img">
                <span className="inline-flex items-center gap-1 sm:gap-1.5">
                  <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
                    <path
                      fill="#4285F4"
                      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                    />
                  </svg>
                  <span className="text-[14px] sm:text-[16px] font-semibold text-[#3c4043] tracking-tight leading-none">
                    Pay
                  </span>
                </span>
              </div>

              <div className="sf-pay-pill col-span-2 lg:col-span-1" aria-label="BHIM UPI" role="img">
                <span className="text-[12px] sm:text-[14px] font-extrabold tracking-tight leading-none whitespace-nowrap">
                  <span className="text-[#1f2937]">BHIM</span>{" "}
                  <span className="text-[#a85517]">UPI</span>
                </span>
              </div>

              <div className="sf-pay-pill col-span-2 lg:col-span-1" aria-label="RuPay" role="img">
                <span className="text-[14px] sm:text-[16px] font-extrabold tracking-tight leading-none">
                  <span className="text-[#1e2c7a]">Ru</span>
                  <span className="text-[#b05216]">Pay</span>
                </span>
              </div>

              <div className="sf-pay-pill col-span-2 lg:col-span-1" aria-label="Mastercard" role="img">
                <svg width="40" height="24" viewBox="0 0 40 24" aria-hidden="true" className="w-9 sm:w-10 h-auto">
                  <circle cx="15" cy="12" r="9.5" fill="#d93829" />
                  <circle cx="25" cy="12" r="9.5" fill="#e69e35" />
                  <path d="M20 4.2a9.5 9.5 0 0 1 0 15.6 9.5 9.5 0 0 1 0-15.6Z" fill="#e86a24" />
                </svg>
              </div>

              <div className="sf-pay-pill col-span-2 lg:col-span-1" aria-label="Visa" role="img">
                <span className="italic font-black tracking-wide text-[#1a1f71] text-[15px] sm:text-[17px] leading-none">
                  VISA
                </span>
              </div>

              <div className="col-span-6 lg:col-span-1 flex justify-center lg:block">
                <div
                  className="sf-pay-pill w-[168px] sm:w-[184px] lg:w-full px-3 sm:px-4 gap-1.5 sm:gap-2"
                  aria-label="Razorpay"
                  role="img"
                >
                  <svg width="16" height="18" viewBox="0 0 18 20" aria-hidden="true" className="shrink-0">
                    <polygon points="10.5,1 16,1 10.2,19 5.6,19" fill="#4f86f7" />
                    <polygon points="4.8,10.5 8.2,10.5 5.1,19 1.8,19" fill="#0d2659" />
                  </svg>
                  <span className="inline-flex items-center rounded-[3px] bg-[#4353c4] px-2 py-0.5 text-[12px] sm:text-[14px] font-extrabold tracking-tight text-white leading-snug whitespace-nowrap">
                    Razorpay
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
              <p className="font-bold text-white/95 text-center sm:text-left">
                Company UPI: <span className="font-mono text-amber-200">ashokiitbombay@okicici</span>
                <span className="mx-2 text-white/85">•</span>
                ICICI Bank A/c: <span className="font-mono text-amber-200">103005001895</span>
              </p>
              <Link
                prefetch={false}
                href="/pay-online"
                className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-white text-indigo-900 font-black text-xs uppercase tracking-wider shadow-md hover:bg-amber-200 transition whitespace-nowrap"
              >
                Pay Online Now →
              </Link>
            </div>
          </div>
        </div>

        {/* SECTION 5: COPYRIGHT */}
        <div className="border-t border-white/20 pt-5 sm:pt-6 text-center text-[10px] sm:text-[11px] font-bold text-white/90 tracking-[0.14em] sm:tracking-[0.22em] uppercase leading-relaxed select-none">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Henotic Diagnostics. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
