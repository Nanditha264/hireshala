import { forwardRef, useState } from "react";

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

  const scale = getLogoScale(logo, name);
  const combinedStyle = {
    ...logo.style,
    ...(scale ? { transform: `scale(${scale})` } : {}),
  };

  return (
    <div
      ref={ref}
      className="absolute left-0 top-0 select-none pointer-events-auto flex items-center justify-center w-[90px] min-[480px]:w-[110px] sm:w-[170px] md:w-[210px] lg:w-[260px] h-[34px] min-[480px]:h-[40px] sm:h-[52px] md:h-[60px] lg:h-[68px]"
    >
      {/* Inner container with responsive spacing */}
      <div className="w-full h-full flex items-center justify-center px-1.5 min-[480px]:px-2 sm:px-5 md:px-7 transition-transform duration-300 ease-out hover:scale-105">
        {src && !imgError ? (
          <img
            src={src}
            alt={name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-[20px] min-[480px]:h-[24px] sm:h-[38px] md:h-[44px] lg:h-[48px] w-auto max-w-[62px] min-[480px]:max-w-[80px] sm:max-w-[130px] md:max-w-[150px] lg:max-w-[170px] object-contain filter grayscale-0 opacity-100 transition-transform duration-200"
            style={combinedStyle}
          />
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
