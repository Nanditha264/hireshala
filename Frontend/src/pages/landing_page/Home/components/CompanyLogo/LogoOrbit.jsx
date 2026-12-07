import { useRef, useState, useEffect, useMemo, memo } from "react";
import LogoItem from "./LogoItem";
import { useLogoOrbit } from "./useLogoOrbit";
import { fillTrack } from "./logoTrack";
import { getHomepageCompanyLogos } from "../../../../../services/admin/admin-company";

const LogoOrbitStateMessage = ({ children }) => (
  <div className="relative w-full overflow-hidden -mt-3 lg:-mt-6 py-1 sm:py-2 h-26 min-[480px]:h-32 sm:h-44 md:h-52 lg:h-64 select-none flex items-center justify-center">
    {children}
  </div>
);

const LogoOrbit = () => {
  const containerRef = useRef(null);
  const logoRefs = useRef([]);
  const [companies, setCompanies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchLogos = async () => {
      try {
        setIsLoading(true);
        setHasError(false);
        const res = await getHomepageCompanyLogos();

        if (!isMounted) return;

        if (res.success && res.data) {
          const rawList = Array.isArray(res.data.data)
            ? res.data.data
            : Array.isArray(res.data)
              ? res.data
              : [];

          // Filter by visibility flag and deduplicate by id and normalized name
          const seenIds = new Set();
          const seenNames = new Set();
          const filtered = rawList.filter((c) => {
            if (!c) return false;
            const isVisible =
              c.showOnWebsite !== undefined ? Boolean(c.showOnWebsite) : Boolean(c.visible);
            if (!isVisible) return false;

            const id = c._id || c.id;
            const nameKey = (c.organizationName || c.name || "").toLowerCase().trim();

            if (id && seenIds.has(id)) return false;
            if (nameKey && seenNames.has(nameKey)) return false;

            if (id) seenIds.add(id);
            if (nameKey) seenNames.add(nameKey);
            return true;
          });

          // Normalize company object format
          const normalized = filtered.map((c) => ({
            id: c._id || c.id,
            src: c.logo || c.logoUrl || "",
            alt: c.organizationName || c.name || "Company Logo",
            website: c.website || "",
            logoKey: c.logoKey || "",
            industry: c.industry || "",
          }));

          setCompanies(normalized);
        } else {
          setCompanies([]);
          if (!res.success) {
            setHasError(true);
          }
        }
      } catch (err) {
        if (!isMounted) return;
        console.error("Error loading homepage company logos:", err);
        setCompanies([]);
        setHasError(true);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchLogos();

    return () => {
      isMounted = false;
    };
  }, []);

  // A short list is repeated so the fixed gap between logos can fill the full width
  const trackLogos = useMemo(() => fillTrack(companies), [companies]);

  // Initialize refs array length to match the number of logos on the track
  useEffect(() => {
    if (logoRefs.current) {
      logoRefs.current = logoRefs.current.slice(0, trackLogos.length);
    }
  }, [trackLogos.length]);

  // Orbit hook handles continuous smooth animation along track
  useLogoOrbit(containerRef, logoRefs, trackLogos.length);

  if (isLoading) {
    return (
      <LogoOrbitStateMessage>
        <div className="flex items-center gap-2.5 text-slate-400 text-xs sm:text-sm animate-pulse">
          <div className="w-4 h-4 border-2 border-blue-500/30 border-t-[#0049C5] rounded-full animate-spin" />
          <span>Loading partner companies...</span>
        </div>
      </LogoOrbitStateMessage>
    );
  }

  if (hasError) {
    return (
      <LogoOrbitStateMessage>
        <p className="text-slate-400 text-xs sm:text-sm text-center px-4 font-inter">
          Unable to load company logos at this moment.
        </p>
      </LogoOrbitStateMessage>
    );
  }

  if (companies.length === 0) {
    return (
      <LogoOrbitStateMessage>
        <p className="text-slate-400 text-xs sm:text-sm text-center px-4 font-inter">
          Partner companies will appear here soon.
        </p>
      </LogoOrbitStateMessage>
    );
  }

  return (
    <div
      ref={containerRef}
      className="group/orbit relative w-full overflow-hidden -mt-3 lg:-mt-6 py-1 sm:py-2 h-26 min-[480px]:h-32 sm:h-44 md:h-52 lg:h-64 select-none [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
    >
      {/* Render all logos distributed along the orbit track */}
      {trackLogos.map((logo, index) => (
        <LogoItem
          key={`${logo.id || logo.alt}-${index}`}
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

export default memo(LogoOrbit);
