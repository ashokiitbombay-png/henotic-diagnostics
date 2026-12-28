import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import WordPressRenderer from "@/components/content/WordPressRenderer";
import ServiceHero from '@/components/blocks/ServiceHero';
import HealthPackagesSection from '@/components/health-packages/HealthPackagesSection';
import HealthPackagesSchema from '@/components/health-packages/HealthPackagesSchema';
import ClinicalHealthOverview from '@/components/health-packages/ClinicalHealthOverview';
import ClinicalServiceOverview from '@/components/clinical/ClinicalServiceOverview';
import { isHealthCheckupService } from '@/config/health-packages';
import ProductSchema from "@/components/seo/ProductSchema";
import MedicalPseoSchema from "@/components/seo/MedicalPseoSchema";
import AeoQuickAnswer from "@/components/seo/AeoQuickAnswer";
import RelatedServices from "@/components/seo/RelatedServices";
import PeopleAlsoSearchFor from "@/components/seo/PeopleAlsoSearchFor";
import PricingTable from "@/components/blocks/PricingTable";
import ServiceFAQ from "@/components/blocks/ServiceFAQ";
import { getFAQsForService } from "@/config/faqs";
import { getPricingForService } from "@/config/pricing";

interface ServiceTemplateProps {
  service: string;
  content?: string;
  formattedService: string;
  heroTitle?: string;
  heroSubtitle?: string;
  topSlot?: React.ReactNode;
  authorityOverviewSlot?: React.ReactNode;
  bottomSlot?: React.ReactNode;
}

export default function ServiceTemplate({
  service,
  content,
  formattedService,
  heroTitle,
  heroSubtitle,
  topSlot,
  authorityOverviewSlot,
  bottomSlot,
}: ServiceTemplateProps) {
  const context = { serviceName: formattedService };
  const faqs = getFAQsForService(service, formattedService);
  const pricing = getPricingForService(service);

  return (
    <div className="min-h-screen bg-slate-50 font-sans mt-[80px]">
      {/* MedicalPseoSchema generates ALL core schemas: DiagnosticProcedure, MedicalTest, 
          MedicalWebPage, BreadcrumbList, and FAQPage.
          DO NOT add duplicate ServiceSchema, BreadcrumbSchema, or FAQSchema here. */}
      <MedicalPseoSchema
        type="service"
        serviceSlug={service}
        serviceName={formattedService}
        wpContent={content}
      />
      <ServiceHero service={service} title={heroTitle} subtitle={heroSubtitle} hideBreadcrumbSchema />

      {topSlot}

      {/* 🌟 Health Checkup Packages Suite (17 Comprehensive Packages) */}
      {isHealthCheckupService(service) && (
        <>
          <HealthPackagesSchema 
            serviceSlug={service}
            heading={`${formattedService} Packages`}
          />
          <HealthPackagesSection 
              key={service}
              serviceSlug={service}
              serviceName={formattedService}
            />
        </>
      )}
      <div className="max-w-5xl mx-auto px-0 sm:px-4 lg:px-8">
        
        <Link href="/services" className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-800 transition-colors mb-6 mx-4 sm:mx-0 mt-8">
          <ArrowLeft size={18} /> Back to All Services
        </Link>

        <div className="mx-4 sm:mx-0">
          <AeoQuickAnswer
            mode="service"
            serviceSlug={service}
            serviceName={formattedService}
            pricing={pricing}
          />
        </div>

        <div className="bg-white sm:rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] sm:border border-slate-200 overflow-visible mt-4">

          {authorityOverviewSlot}

          {/* Render WP Content using our Block/Widget Architecture Bridge */}
          <div className="px-4 py-6 sm:p-8 md:p-12">
            {content ? (
              <div className="wp-content-wrapper text-slate-700 font-medium leading-relaxed space-y-6">
                <WordPressRenderer content={content} context={context} />
              </div>
            ) : isHealthCheckupService(service) ? (
              <ClinicalHealthOverview
                serviceSlug={service}
                formattedService={formattedService}
              />
            ) : (
              <ClinicalServiceOverview
                serviceSlug={service}
                formattedService={formattedService}
              />
            )}
          </div>

          {/* Call to Action */}
          <div className="bg-slate-50 p-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-lg font-extrabold text-slate-900">Ready to book your {formattedService}?</h4>
              <p className="text-slate-600 font-medium text-sm">Get priority booking through our secure portal.</p>
            </div>
            <Link href="/contact#booking" className="flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white font-extrabold py-4 px-8 rounded-2xl transition-all shadow-md hover:shadow-lg w-full sm:w-auto justify-center hover:-translate-y-1 text-lg">
              <Calendar size={20} /> Book Appointment
            </Link>
          </div>

        </div>
      </div>

      {/* Pricing */}
      {!isHealthCheckupService(service) && (
        <PricingTable serviceSlug={service} serviceName={formattedService} />
      )}

      {/* FAQ Section */}
      <ServiceFAQ faqs={faqs} serviceName={formattedService} />

      {pricing && (
        <ProductSchema
          serviceName={formattedService}
          serviceSlug={service}
          price={pricing.henoticPrice}
          marketPrice={pricing.marketPrice}
          category={pricing.category}
        />
      )}

      {bottomSlot}

      {/* Internal Linking */}
      <PeopleAlsoSearchFor currentServiceSlug={service} />
      <RelatedServices currentService={service} />

    </div>
  );
}
