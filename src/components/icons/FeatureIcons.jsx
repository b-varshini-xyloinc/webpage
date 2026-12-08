export function BenefitIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {name === "sales" && (
        <>
          <path d="M4 19h16M6 16l4-4 3 2 5-7" />
          <path d="M14 7h4v4" />
        </>
      )}
      {name === "automation" && <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />}
      {name === "growth" && (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1" />
        </>
      )}
      {name === "insights" && (
        <>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 20v-1.5a5.5 5.5 0 0 1 11 0V20M16 5.5a3 3 0 0 1 0 5.8M17 14a4 4 0 0 1 3.5 4v2" />
        </>
      )}
    </svg>
  );
}

export function SolutionIcon({ index }) {
  const type = index % 4;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {type === 0 && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 16v-3m4 3V9m4 7v-5" />
        </>
      )}
      {type === 1 && <path d="M4 17 10 11l4 3 6-8M14 6h6v6" />}
      {type === 2 && (
        <>
          <path d="M4 5h16v11H9l-5 4V5Z" />
          <path d="M8 9h8m-8 4h5" />
        </>
      )}
      {type === 3 && (
        <>
          <path d="M4 8h16l-1.5 12h-13L4 8Z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </>
      )}
    </svg>
  );
}

export function IndustryIcon({ index }) {
  const type = index % 6;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {type === 0 && <path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6" />}
      {type === 1 && (
        <>
          <path d="m3 8 9-4 9 4-9 4-9-4Z" />
          <path d="M7 10v5c3 2 7 2 10 0v-5m4-2v6" />
        </>
      )}
      {type === 2 && (
        <>
          <path d="M4 8h16l-1.5 12h-13L4 8Z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </>
      )}
      {type === 3 && <path d="M3 20V9l6 4V9l6 4V5h6v15H3Zm12-10h2m-2 4h2m-8 2h2" />}
      {type === 4 && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M15 8.5c-.7-.7-1.7-1-3-1-1.7 0-3 .8-3 2s1.3 2 3 2 3 .8 3 2-1.3 2-3 2c-1.2 0-2.3-.4-3-1.1M12 6v12" />
        </>
      )}
      {type === 5 && <path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7V3Z" />}
    </svg>
  );
}

export function SolutionArtwork({ index }) {
  const type = index % 4;
  return (
    <span className="solution-art" aria-hidden="true">
      <svg viewBox="0 0 140 100" fill="none">
        <rect x="3" y="3" width="134" height="94" rx="16" fill="#f5edff" />
        <circle cx="119" cy="20" r="12" fill="#eedbff" />
        <circle cx="20" cy="80" r="10" fill="#f9daee" />
        {type === 0 && (
          <>
            <rect x="20" y="16" width="100" height="68" rx="8" fill="#fff" stroke="#d8c5f1" strokeWidth="2" />
            <rect x="29" y="24" width="37" height="6" rx="3" fill="#d9c2f7" />
            <rect x="29" y="37" width="34" height="37" rx="5" fill="#f2eaff" />
            <path d="M35 67V58M44 67V50M53 67V44" stroke="#8628f5" strokeWidth="5" strokeLinecap="round" />
            <path d="M74 67 85 55l9 5 13-16" stroke="#e13aa8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="107" cy="44" r="3" fill="#e13aa8" />
          </>
        )}
        {type === 1 && (
          <>
            <rect x="45" y="10" width="43" height="80" rx="10" fill="#fff" stroke="#8628f5" strokeWidth="2.5" />
            <rect x="51" y="19" width="31" height="54" rx="5" fill="#f3eaff" />
            <rect x="55" y="24" width="23" height="20" rx="4" fill="#e9d7ff" />
            <circle cx="61" cy="31" r="4" fill="#e13aa8" />
            <path d="m55 41 8-8 8 8" stroke="#8628f5" strokeWidth="2" strokeLinejoin="round" />
            <path d="M56 51h20M56 58h14" stroke="#b48ae8" strokeWidth="3" strokeLinecap="round" />
            <circle cx="96" cy="30" r="13" fill="#e13aa8" />
            <path d="M96 36s-7-4-7-8a3.5 3.5 0 0 1 7-1 3.5 3.5 0 0 1 7 1c0 4-7 8-7 8Z" fill="#fff" />
          </>
        )}
        {type === 2 && (
          <>
            <path d="M18 23a8 8 0 0 1 8-8h57a8 8 0 0 1 8 8v27a8 8 0 0 1-8 8H48L35 69V58h-9a8 8 0 0 1-8-8V23Z" fill="#fff" stroke="#8628f5" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="39" cy="37" r="4" fill="#e13aa8" />
            <circle cx="55" cy="37" r="4" fill="#c29be9" />
            <circle cx="71" cy="37" r="4" fill="#8628f5" />
            <path d="M57 53h53a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8H82L71 92v-9h-14a8 8 0 0 1-8-8V61a8 8 0 0 1 8-8Z" fill="#8628f5" />
            <path d="M68 66h35M68 74h24" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          </>
        )}
        {type === 3 && (
          <>
            <path d="m18 39 24-14 24 14v35H18V39Z" fill="#e6d5ff" stroke="#8628f5" strokeWidth="2" strokeLinejoin="round" />
            <path d="m18 39 24 14 24-14M42 53v21" stroke="#8628f5" strokeWidth="2" strokeLinejoin="round" />
            <path d="M77 26h43v53H77z" fill="#fff" stroke="#d8c5f1" strokeWidth="2" />
            <path d="M87 26v-5a11 11 0 0 1 22 0v5" stroke="#8628f5" strokeWidth="2.5" strokeLinecap="round" />
            <path d="m98 39 2.5 5 5.5.8-4 3.8 1 5.5-5-2.7-5 2.7 1-5.5-4-3.8 5.5-.8 2.5-5Z" fill="#e13aa8" />
          </>
        )}
      </svg>
    </span>
  );
}
