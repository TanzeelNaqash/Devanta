export const LogoMark = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="1" y="1" width="30" height="30" rx="9" fill="hsl(0 0% 88%)" />
    <circle cx="16" cy="16" r="7" stroke="hsl(0 0% 35%)" strokeWidth="2.4" />
    <circle cx="20.5" cy="11.5" r="2" fill="hsl(0 0% 35%)" />
  </svg>
);
