import "./BrandIcon.css";

function BrandIcon() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32">
        <path d="M16 4v3M13 4h6" />
        <rect x="6" y="8" width="20" height="16" rx="5" />
        <path d="M10 26h12M11 28h10" />
        <circle cx="12" cy="15" r="1.5" />
        <circle cx="20" cy="15" r="1.5" />
        <path d="M12 20h8" />
      </svg>
    </span>
  );
}

export default BrandIcon;
