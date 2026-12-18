export const Arrow = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const ArrowLeft = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);
export const Mic = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z" />
  </svg>
);
export const Mouse = () => (
  <svg width="18" height="24" viewBox="0 0 18 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
    <rect x="2" y="2" width="14" height="20" rx="7" /><path d="M9 6v4" strokeLinecap="round" />
  </svg>
);
export const Star = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#f3b64c" aria-hidden>
    <path d="m12 2 3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.7 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6 12 2Z" />
  </svg>
);
export const Check = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="11" fill="#12b76a" /><path d="m7 12.5 3.2 3.2L17 9" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Cross = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="11" fill="#d92d20" /><path d="m8 8 8 8M16 8l-8 8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></svg>
);
export const Plus = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M12 5v14M5 12h14" /></svg>
);
export const Minus = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M5 12h14" /></svg>
);
export const Social = ({ name }: { name: string }) => {
  const p: Record<string, string> = {
    Facebook: "M14 8V6.5c0-.7.3-1 1-1h1.5V3H14c-2.3 0-3.5 1.4-3.5 3.5V8H8v2.7h2.5V21H14V10.7h2.3L16.7 8H14Z",
    Instagram: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm4 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm4.8-3.3a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z",
    LinkedIn: "M5 9h3v10H5V9Zm1.5-5a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4ZM10 9h2.9v1.4c.5-.9 1.6-1.6 3.1-1.6 3 0 3.5 2 3.5 4.5V19h-3v-5c0-1.2 0-2.700-1.700-2.700S13 12.700 13 14v5h-3V9Z",
    TikTok: "M16.5 3c.3 2.300 1.600 3.700 4 3.900v3c-1.400.1-2.700-.3-4-1.100v6.200c0 3.200-2.300 5.200-5.200 5.200S6 18.200 6 15.300c0-3.100 2.600-5.400 5.900-5v3.100c-1.400-.4-2.800.4-2.800 1.900 0 1.100.9 2 2.100 2 1.300 0 2.100-.8 2.100-2.200V3h3.200Z",
  };
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={p[name]} /></svg>
  );
};
