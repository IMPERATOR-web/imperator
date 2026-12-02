const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const ChevronLeft = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...base} strokeWidth="2.4"><path d="M15 18l-6-6 6-6" /></svg>
)
export const ChevronRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...base} strokeWidth="2.4"><path d="M9 18l6-6-6-6" /></svg>
)
export const ChevronDown = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" {...base} strokeWidth="2.6"><path d="M6 9l6 6 6-6" /></svg>
)
export const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" {...base} strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
export const Sun = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)
export const Moon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
)
export const Pin = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...base}><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
)
export const Phone = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...base}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
)
export const Mail = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...base}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></svg>
)
export const Facebook = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6c0-.9.6-1 1-1h3V1h-4c-4 0-5 3-5 5v2H6v4h3v11h5V12h3.5l.5-4z" /></svg>
)
export const Instagram = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...base} strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></svg>
)
export const Youtube = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .6 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.8 31 31 0 0 0-.4-4.8zM9.7 15V9l5.8 3-5.8 3z" /></svg>
)

/* CRUD icons */
export const Plus = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...base} strokeWidth="2.4"><path d="M12 5v14M5 12h14" /></svg>
)
export const Edit = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...base} strokeWidth="2"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></svg>
)
export const Trash = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...base} strokeWidth="2"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" /></svg>
)
export const Close = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base} strokeWidth="2.2"><path d="M18 6L6 18M6 6l12 12" /></svg>
)

/* Admin icons */
export const DashboardIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base} strokeWidth="1.8"><rect x="3" y="3" width="7" height="9" /><rect x="14" y="3" width="7" height="5" /><rect x="14" y="12" width="7" height="9" /><rect x="3" y="16" width="7" height="5" /></svg>
)
export const HomeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base} strokeWidth="1.8"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></svg>
)
export const ExternalIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base} strokeWidth="1.8"><path d="M14 4h6v6" /><path d="M20 4l-9 9" /><path d="M18 14v6H4V6h6" /></svg>
)
export const LogoutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base} strokeWidth="1.8"><path d="M9 21H4V3h5" /><path d="M16 17l5-5-5-5" /><path d="M21 12H9" /></svg>
)

/* Feature icons (yellow line icons in the design) */
export const QualityIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" {...base}><circle cx="12" cy="9" r="6" /><circle cx="12" cy="9" r="3" /><path d="M8.5 14L7 22l5-3 5 3-1.5-8" /></svg>
)
export const DesignIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" {...base}><path d="M4 20l4-1L19 8l-3-3L5 16l-1 4z" /><path d="M14 7l3 3" /><path d="M4 4h6M4 4v6" /></svg>
)
export const PriceIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" {...base}><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9z" /><circle cx="8" cy="8" r="1.5" /></svg>
)
export const ChoiceIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" {...base}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M15 17.5l2 2 4-4" /></svg>
)
