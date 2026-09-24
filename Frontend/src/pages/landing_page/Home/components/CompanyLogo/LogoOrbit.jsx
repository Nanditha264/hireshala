import { useRef } from "react";
import LogoItem from "./LogoItem";
import { useLogoOrbit } from "./useLogoOrbit";
import { companyLogos } from "./companyLogos";

const LogoOrbit = () => {
  const containerRef = useRef(null);
  const logoRefs = useRef([]);

  // 12 unique logos distributed along the top and bottom track for spacious, luxurious gap
  const displayLogos = companyLogos;

  // Initialize refs array length to match displayLogos
  logoRefs.current = logoRefs.current.slice(0, displayLogos.length);

  // Orbit hook handles continuous smooth animation along track
  useLogoOrbit(containerRef, logoRefs, displayLogos.length);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden py-1 sm:py-2 h-26 min-[480px]:h-32 sm:h-44 md:h-52 lg:h-56 select-none"
    >
    
      {/* Render all logos distributed along the orbit track */}
      {displayLogos.map((logo, index) => (
        <LogoItem
          key={`${logo.alt}-${index}`}
          logo={logo}
          ref={(el) => {
            if (el) {
              logoRefs.current[index] = el;
            }
          }}
        />
      ))}
    </div>
  );
};

export default LogoOrbit;