import React from "react";
import BookingForm from "@/components/forms/BookingForm";

export default function HomeBookingSection() {
  return (
    <section className="relative py-14 sm:py-20 md:py-24 px-3 sm:px-6 md:px-8 bg-gradient-to-b from-white via-[#fdf4fa]/80 to-[#f3f5ff]/90 overflow-hidden">
      {/* Ambient glows harmonized with site header/footer gradient */}
      <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-20 -left-16 w-[380px] sm:w-[540px] h-[380px] sm:h-[540px] bg-[#ee72ae]/20 rounded-full mix-blend-multiply filter blur-[110px]"></div>
        <div className="absolute -bottom-24 -right-16 w-[420px] sm:w-[600px] h-[420px] sm:h-[600px] bg-[#7379f0]/20 rounded-full mix-blend-multiply filter blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">
        <div className="text-center mb-8 sm:mb-12 px-2">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-header-footer-gradient text-white text-[11px] font-black uppercase tracking-[0.18em] shadow-[0_8px_22px_-6px_rgba(115,121,240,0.45)] mb-4">
            Fast-Track Slot Reservation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-3 sm:mb-4 tracking-tight leading-tight">
            Skip the{" "}
            <span className="bg-header-footer-gradient bg-clip-text text-transparent">
              Waiting Room
            </span>
          </h2>
          <p className="text-sm sm:text-lg text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Book your diagnostic tests and scans in less than 60 seconds. Receive instant Email &amp; WhatsApp confirmation.
          </p>
        </div>

        {/* Render the 3D Gradient Booking Form */}
        <div className="w-full">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}