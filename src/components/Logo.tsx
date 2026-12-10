import { Link } from "react-router-dom";

export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="logo-mark">
      <g className="logo-pins">
        <rect x="6" y="20" width="7" height="4" />
        <rect x="6" y="30" width="7" height="4" />
        <rect x="6" y="40" width="7" height="4" />
        <rect x="51" y="20" width="7" height="4" />
        <rect x="51" y="30" width="7" height="4" />
        <rect x="51" y="40" width="7" height="4" />
        <rect x="20" y="6" width="4" height="7" />
        <rect x="30" y="6" width="4" height="7" />
        <rect x="40" y="6" width="4" height="7" />
        <rect x="20" y="51" width="4" height="7" />
        <rect x="30" y="51" width="4" height="7" />
        <rect x="40" y="51" width="4" height="7" />
      </g>
      <rect x="13" y="13" width="38" height="38" className="logo-chip" />
      <path d="M36 17 23 36h8l-4 12 15-20h-8z" className="logo-bolt" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link to="/" className="brand" aria-label="TECH101 Level Up home">
      <LogoMark />
      <span className="brand-text">
        <span className="brand-name">TECH101</span>
        <span className="brand-sub">LEVEL UP</span>
      </span>
    </Link>
  );
}
