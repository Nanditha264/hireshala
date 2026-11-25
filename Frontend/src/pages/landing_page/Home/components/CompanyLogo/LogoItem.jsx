import { forwardRef, useEffect, useState } from "react";
import { loadTrimmedLogo } from "./logoTrim";
import { fitLogo } from "./logoFit";

// Individual visual scale adjustments calibrated against the reference design (Screenshot 2)
// to ensure large, clearly readable logos with uniform visual weight across varying asset aspect ratios and internal padding
const LOGO_SCALE_MAP = {
  // Padded square/near-square assets that need enlargement to match Screenshot 2:
  deloitte: 2.85, // 474x474 square canvas with ~70% vertical padding; brings wordmark to ~28px-30px text height
  tcs: 2.80,      // 474x474 square canvas with centered padding; brings logotype to ~32px height
  flipkart: 2.45, // 474x315 canvas; brings yellow bag + text to prominent ~42px height
  disprz: 2.20,
  phonepe: 1.90,

  // Wordmarks calibrated to match Screenshot 2 without excessive size:
  infosys: 1.60,  // Restores prominent ~36px height matching Screenshot 2
  zomato: 1.35,   // Restores prominent ~32px red wordmark matching Screenshot 2
  paytm: 1.20,    // Calibrated ~34px height, ~110px width; clear and readable without overflowing
  amazon: 1.15,   // Calibrated ~35px height, ~118px width; clean wordmark and smile emblem
  google: 1.20,   // Calibrated multi-color wordmark matching surrounding scale
  cred: 1.45,
  swiggy: 1.40,
  accenture: 1.35,
};

function getLogoScale(logo, name) {
  if (logo.style?.transform) return null;
  const key = (logo.logoKey || logo.alt || name || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  if (LOGO_SCALE_MAP[key]) return LOGO_SCALE_MAP[key];
  for (const [k, v] of Object.entries(LOGO_SCALE_MAP)) {
    if (key.includes(k)) return v;
  }
  return 1.35;
}

const LogoItem = forwardRef(({ logo }, ref) => {
  const [imgError, setImgError] = useState(false);
  const name = logo.alt || logo.organizationName || logo.name || "Company";
  const src = logo.src || logo.logo || logo.logoUrl;

  // Cut the empty padding off the image so every logo fills the same box.
  const [trimmed, setTrimmed] = useState(null);

  useEffect(() => {
    let active = true;
    void loadTrimmedLogo(src).then((result) => {
      if (active) setTrimmed(result);
    });
    return () => {
      active = false;
    };
  }, [src]);

  // If trimming is not possible, fall back to the per-brand zoom used before.
  const scale = trimmed ? null : getLogoScale(logo, name);
  const fit = trimmed ? fitLogo(trimmed.aspect) : null;
  const combinedStyle = {
    ...logo.style,
    ...(scale ? { transform: `scale(${scale})` } : {}),
    ...(fit ? { width: `${fit.widthPct}%`, height: `${fit.heightPct}%` } : {}),
  };

  return (
    <div
      ref={ref}
      className="absolute left-0 top-0 select-none pointer-events-auto will-change-transform flex items-center justify-center w-[72px] min-[480px]:w-[90px] sm:w-[105px] md:w-[125px] lg:w-[150px] h-[28px] min-[480px]:h-[36px] sm:h-[42px] md:h-[50px] lg:h-[60px]"
    >
      {/* Inner container with responsive spacing */}
      <div className="w-full h-full flex items-center justify-center transition-transform duration-300 ease-out hover:scale-110 hover:-translate-y-1">
        {src && !imgError ? (
          <div className="flex items-center justify-center w-full h-full">
            <img
              src={trimmed?.src || src}
              alt={name}
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain filter grayscale-0 opacity-100 transition-transform duration-200"
              style={combinedStyle}
            />
          </div>
        ) : (
          <div className="flex items-center justify-center px-2 py-1 bg-slate-50 border border-slate-200/80 rounded-md shadow-2xs max-w-full">
            <span className="font-inter font-semibold text-[11px] sm:text-[13px] md:text-[14px] text-slate-700 truncate">
              {name}
            </span>
          </div>
        )}
      </div>
    </div>
  );
});

LogoItem.displayName = "LogoItem";

export default LogoItem;
