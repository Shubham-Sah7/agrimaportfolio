import React from "react";

export function AgrimaWordmark({
  color = "#000000",
  className = "",
  showCat = true,
}: {
  color?: string;
  className?: string;
  showCat?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-[0.16em] font-bold uppercase tracking-[-0.09em] leading-[0.8] select-none ${className}`}
      style={{ color }}
      aria-label="AGRIMA"
    >
      <span className="text-[1.9em]">AGRIMA</span>
      {showCat && (
        <AgrimaMarkSvg color={color} className="w-[1.5em] h-[1.5em]" />
      )}
    </span>
  );
}

export function AgrimaMarkSvg({
  color = "#000000",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      className={className}
      aria-label="Agrima Cat Emblem"
    >
      {/* Inner ears */}
      <path
        d="M27 43 L25 25 L41 35 Z"
        fill={color}
        fillOpacity="0.22"
      />
      <path
        d="M93 43 L95 25 L79 35 Z"
        fill={color}
        fillOpacity="0.22"
      />

      {/* Cat silhouette head with fluffy ears & cheeks */}
      <path
        d="M24 52 L20 18 L46 33 Q52 31 56 30 L59 21 L63 29 L68 24 L72 32 L75 33 L100 18 L96 52 L106 58 L98 66 L104 71 C97 87 80 96 60 96 C40 96 23 87 16 71 L22 66 L14 58 Z"
        fill="none"
        stroke={color}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Eyebrows */}
      <path
        d="M36 47 Q42 43 48 47"
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M72 47 Q78 43 84 47"
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Big kawaii eyes with crisp cutout highlight glints */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M42.5 52.5 A8.5 8.5 0 1 0 42.5 69.5 A8.5 8.5 0 1 0 42.5 52.5 Z M40 56 A2.7 2.7 0 1 1 40 61.4 A2.7 2.7 0 1 1 40 56 Z"
        fill={color}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M77.5 52.5 A8.5 8.5 0 1 0 77.5 69.5 A8.5 8.5 0 1 0 77.5 52.5 Z M75 56 A2.7 2.7 0 1 1 75 61.4 A2.7 2.7 0 1 1 75 56 Z"
        fill={color}
      />

      {/* Rosy cheek accents */}
      <ellipse cx="32" cy="74" rx="4.5" ry="2.6" fill={color} fillOpacity="0.28" />
      <ellipse cx="88" cy="74" rx="4.5" ry="2.6" fill={color} fillOpacity="0.28" />

      {/* Whiskers */}
      <path
        d="M11 63 L24 66 M9 73 L23 72 M109 63 L96 66 M111 73 L97 72"
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Nose & happy open cat smile */}
      <path d="M56 70 Q60 68 64 70 L60 75 Z" fill={color} />
      <path
        d="M51 75 Q55.5 80 60 75 Q64.5 80 69 75"
        fill="none"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M54.5 78 Q60 90 65.5 78"
        fill={color}
        fillOpacity="0.25"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarburstSvg({
  color = "#2C2C2C",
  className = "w-[38px] h-[38px]",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 38 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19.8112 0.25H18.1886L18.5943 13.7136L11.6373 2.18595L10.2321 2.99728L17.3413 14.3712L5.22293 7.83963L4.41161 9.24491L16.7376 15.6579L3.25 16.0507V17.6734L16.7376 18.0663L4.41161 24.4793L5.22293 25.8846L17.3413 19.353L10.2321 30.7269L11.6373 31.5382L18.5943 20.0106L18.1886 33.4741H19.8112L19.4057 20.0108L26.3626 31.5382L27.7679 30.7269L20.6587 19.3531L32.777 25.8846L33.5883 24.4793L21.2623 18.0663L34.75 17.6734V16.0507L21.2623 15.6579L33.5883 9.24491L32.777 7.83963L20.6587 14.3711L27.7679 2.99728L26.3626 2.18595L19.4057 13.7134L19.8112 0.25Z"
        fill={color}
      />
    </svg>
  );
}

export function NewsletterArrowSvg({
  className = "",
  color = "white",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      width="55"
      height="55"
      viewBox="0 0 55 55"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M27.1069 0.106878L22.6242 4.58954L42.1011 24.0664L3.16039 23.8396L3.19713 30.1969L42.1379 30.4238L22.8849 49.6768L27.4196 54.2116L54.3156 27.3156L27.1069 0.106878Z"
        fill={color}
      />
    </svg>
  );
}

export function BrutArrowSvg({
  className = "",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8.07677 0.0318454L6.74111 1.36751L12.5445 7.17087L0.941641 7.10328L0.95259 8.99751L12.5554 9.06511L6.81877 14.8018L8.16996 16.153L16.1839 8.139L8.07677 0.0318454Z"
        fill={color}
      />
    </svg>
  );
}

export function ArrowNextSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 36 36"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="none"
        stroke="currentColor"
        d="M18,.5h0A17.51,17.51,0,0,1,35.5,18h0A17.51,17.51,0,0,1,18,35.5h0A17.51,17.51,0,0,1,.5,18h0A17.51,17.51,0,0,1,18,.5Z"
      />
      <path
        fill="currentColor"
        d="M18,13l-.89.9L21,17.8l-7.77,0V19l7.77,0-3.84,3.84.9.91,5.37-5.37Z"
      />
    </svg>
  );
}

export function MoreCrossSvg({
  className = "",
  color = "black",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M0 10H20" stroke={color} strokeWidth="2" strokeMiterlimit="10" />
      <path d="M10 0V20" stroke={color} strokeWidth="2" strokeMiterlimit="10" />
    </svg>
  );
}

export function KaroToggleSwitchSvg({
  active,
  className = "w-[28px] h-[14px]",
}: {
  active: boolean;
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 28 14"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="#FFFFFF"
        stroke="#1D1D1B"
        d="M0.5,7c0-3.6,2.9-6.5,6.5-6.5l14,0c3.6,0,6.5,2.9,6.5,6.5c0,3.6-2.9,6.5-6.5,6.5H7C3.4,13.5,0.5,10.6,0.5,7z"
      />
      <circle
        fill="#000000"
        cx="7"
        cy="7"
        r="4"
        style={{
          transform: active ? "translateX(14px)" : "translateX(0px)",
          transition: "transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />
    </svg>
  );
}
