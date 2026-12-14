export function ArrowIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>;
}

export function CloseIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg>;
}

export function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={direction === 'left' ? 'm15 5-7 7 7 7' : 'm9 5 7 7-7 7'} /></svg>;
}

export function StudioIcon() {
  return <svg className="studio-symbol" width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <rect x="4" y="18" width="46" height="40" rx="12" fill="currentColor" transform="rotate(-5 4 18)" />
    <path d="M19 30v7m17-8v7m-15 9h13" stroke="var(--bg)" strokeWidth="4" strokeLinecap="round" />
    <path d="m47 13 4-7m3 16 7-1M38 10V3" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
  </svg>;
}
