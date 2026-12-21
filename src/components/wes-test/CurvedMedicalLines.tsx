export default function CurvedMedicalLines({ strokeColor = '#7c3aed' }: { strokeColor?: string }) {
  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
    >
      <path d="M-20 185C55 95 145 70 300 120" stroke={strokeColor} strokeWidth="1.5" />
      <path d="M-10 210C75 118 168 95 310 148" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="4 6" />
      <circle cx="62" cy="74" r="24" stroke={strokeColor} strokeWidth="1.1" />
      <circle cx="226" cy="52" r="14" stroke={strokeColor} strokeWidth="1.1" />
    </svg>
  );
}
