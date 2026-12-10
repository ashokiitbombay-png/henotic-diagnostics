/** Decorative curved SVG medical contour backdrop matching Health Checkup & Allergy cards. */
export default function CurvedMedicalLines({ strokeColor = '#8b5cf6' }: { strokeColor?: string }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none select-none"
      viewBox="0 0 400 240"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M-20 40 C 80 10, 140 90, 240 50 C 320 20, 380 80, 440 40" stroke={strokeColor} strokeWidth="2.5" strokeDasharray="6 6" />
      <path d="M-30 95 C 90 60, 170 140, 260 100 C 340 65, 390 130, 440 90" stroke={strokeColor} strokeWidth="2" />
      <path d="M-20 155 C 70 120, 160 200, 270 155 C 350 120, 400 180, 450 145" stroke={strokeColor} strokeWidth="1.5" strokeOpacity="0.7" />
      <path d="M-40 205 C 80 175, 190 245, 290 200 C 370 165, 410 215, 450 190" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="4 4" />
    </svg>
  );
}
