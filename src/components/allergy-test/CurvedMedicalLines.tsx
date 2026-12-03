export default function CurvedMedicalLines({ strokeColor = '#8b5cf6' }: { strokeColor?: string }) {
  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
    >
      <path
        d="M-20 155 C 50 105, 120 195, 190 135 C 245 90, 290 150, 340 115"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeDasharray="5 5"
      />
      <path
        d="M-20 180 C 60 135, 130 210, 210 155 C 265 115, 300 165, 340 140"
        stroke={strokeColor}
        strokeWidth="1.25"
        opacity="0.7"
      />
      <path
        d="M10 95 L75 95 L92 68 L110 122 L126 82 L140 95 L310 95"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
    </svg>
  );
}
