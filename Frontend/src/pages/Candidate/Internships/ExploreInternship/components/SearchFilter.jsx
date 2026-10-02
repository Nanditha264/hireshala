import { Search } from "lucide-react";

// exact figma text-node widths for each filter pill's label
const LABEL_WIDTH = {
  all: 17,
  REMOTE: 48,
  HYBRID: 44,
  ONSITE: 41.13,
};

export default function SearchFilter({
  search,
  onSearchChange,
  filters = [],
  activeFilter,
  onFilterChange,
  heroTitle = "Discover Opportunities That Match Your Goals!",
  heroSubtitle = "Pathway to Top Opportunities.",
}) {
  return (
    <div className="relative">
      {/* ============ MOBILE (below md) ============ */}
      <div className="md:hidden bg-[#F3F4F6] pt-5 px-2 pb-6">
        {/* hero card — NOT overflow-hidden itself, so the search bar can overlap its bottom edge */}
        <div
          className="relative w-full"
          style={{
            height: 192,
            borderRadius: 10,
            backgroundImage:
              "linear-gradient(356.8deg, #012C7A -8.73%, #0046BD 97.09%)",
          }}
        >
          {/* decorative cluster — clipped to the hero's rounded corners */}
          <div
            className="absolute inset-0"
            style={{ borderRadius: 10, overflow: "hidden" }}
          >
            {/* cluster wrapper, positioned top-right */}
            <div
              className="absolute"
              style={{ width: 150, height: 118, top: 26, right: -4 }}
            >
              {/* 1. big rect — main shape, bottom-left of the cluster */}
              <div
                className="absolute"
                style={{
                  width: 118,
                  height: 84,
                  top: 38,
                  left: 6,
                  borderRadius: 18,
                  background: "rgba(255, 255, 255, 0.14)",
                }}
              />

              {/* 2. small rect — overlaps the big rect's top-right corner */}
              <div
                className="absolute"
                style={{
                  width: 76,
                  height: 60,
                  top: 0,
                  right: 6,
                  borderRadius: 18,
                  background: "rgba(255, 255, 255, 0.22)",
                }}
              />

              {/* 3. circle — overlaps the big rect's bottom-left corner */}
              <div
                className="absolute rounded-full"
                style={{
                  width: 42,
                  height: 42,
                  bottom: -6,
                  left: -10,
                  background: "rgba(255, 255, 255, 0.18)",
                }}
              />
            </div>
          </div>

          {/* heading */}
          <h1
            className="absolute text-white font-semibold"
            style={{
              top: 20,
              left: 13,
              width: 210,
              height: 48,
              fontSize: 18,
              lineHeight: "27px",
            }}
          >
            {heroTitle}
          </h1>

          {/* subtitle */}
          <p
            className="absolute text-blue-200"
            style={{
              top: 84,
              left: 13,
              width: 199,
              height: 76,
              fontFamily: "Inter",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: 12,
              lineHeight: "19px",
              letterSpacing: 0,
            }}
          >
            {heroSubtitle}
          </p>

          {/* search bar — direct child of hero (not the clipped wrapper), so it overlaps the bottom edge freely */}
          <div
            className="absolute left-0 right-0 bg-white flex items-center gap-3 px-4 shadow-lg"
            style={{
              bottom: 0,
              transform: "translateY(50%)",
              height: 56,
              marginLeft: 12,
              marginRight: 12,
              borderRadius: 16,
            }}
          >
            <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by role, location, company..."
              className="flex-1 h-full bg-transparent text-sm outline-none placeholder:text-slate-400 text-slate-800 min-w-0"
            />
          </div>
        </div>

        {/* filter pills — pushed below the overlapping search bar.
            Row: width 332, height 36. Each label span uses its exact figma
            text-node width + Inter 600 12px/12px letter-spacing 0.6px. */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar mx-auto"
          style={{ width: 332, height: 36, marginTop: 40 }}
        >
          {filters.map((f) => {
            const isActive = activeFilter === f.key;
            const label = f.key === "all" ? "All" : f.label;
            const widthKey = f.key === "all" ? "all" : f.key.toUpperCase();
            const labelWidth = LABEL_WIDTH[widthKey];

            return (
              <button
                key={f.key}
                type="button"
                onClick={() => onFilterChange(f.key)}
                className="flex-shrink-0 flex items-center justify-center whitespace-nowrap transition-colors"
                style={{
                  height: 36,
                  paddingTop: 8,
                  paddingRight: 20,
                  paddingBottom: 8,
                  paddingLeft: 20,
                  borderRadius: 9999,
                  border: isActive
                    ? "1px solid rgba(1, 69, 184, 1)"
                    : "1px solid rgba(229, 231, 235, 1)",
                  background: isActive
                    ? "rgba(1, 69, 184, 1)"
                    : "rgba(249, 250, 251, 1)",
                  boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.05)",
                }}
              >
                <span
                  style={{
                    width: labelWidth,
                    height: 12,
                    fontFamily: "Inter",
                    fontStyle: "normal",
                    fontWeight: 600,
                    fontSize: 12,
                    lineHeight: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    letterSpacing: "0.6px",
                    color: isActive ? "#FFFFFF" : "#434654",
                    flex: "none",
                    flexGrow: 0,
                  }}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============ DESKTOP (md and up) — unchanged, original design ============ */}
      <div
        className="hidden md:block pt-10 pb-28 relative"
        style={{
          backgroundImage:
            "linear-gradient(356.8deg, #012C7A -8.73%, #0046BD 97.09%)",
        }}
      >
        <div className="absolute right-0 top-0 bottom-0 w-[45%] hidden md:flex items-center justify-end pointer-events-none pr-8">
          <div className="relative w-[310px] h-[210px]">
            {/* 1. Main Base Translucent Box */}
            <div className="absolute top-[30px] right-[35px] w-[235px] h-[150px] rounded-3xl border border-white/20 bg-white/[0.12] backdrop-blur-md shadow-2xl" />

            {/* 2. Top-Right Overlapping Translucent Box */}
            <div className="absolute top-[5px] right-[5px] w-[140px] h-[105px] rounded-2xl border border-white/25 bg-white/[0.22] backdrop-blur-md z-10 shadow-lg" />

            {/* 3. Bottom-Left Overlapping Translucent Circle */}
            <div className="absolute top-[156px] right-[246px] w-[48px] h-[48px] rounded-full border border-white/30 bg-white/[0.25] backdrop-blur-md z-20 shadow-md" />
          </div>
        </div>

        <div className="relative z-10 pl-[100px] max-w-[650px] min-h-[100px] flex flex-col justify-center">
          <h1 className="text-white text-2xl font-semibold leading-tight">
            {heroTitle}
          </h1>
          <p className="text-blue-200 mt-3 whitespace-nowrap">{heroSubtitle}</p>
        </div>

        <div className="absolute left-8 right-8 bottom-0 z-10 translate-y-[60%]">
          <div className="mx-auto w-full max-w-[1320px] bg-white rounded-[12px] shadow-[0_25px_60px_rgba(2,34,102,0.18)] px-4 py-3 flex flex-wrap items-center gap-3">
            <div
              className="flex items-center gap-3 flex-1 min-w-[300px] rounded-[20px] border bg-white px-4 h-[52px]"
              style={{ borderColor: "#E5E7EB" }}
            >
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search by role, location, company, skill..."
                className="flex-1 h-full bg-transparent text-sm outline-none placeholder:text-slate-400 text-slate-800"
              />
            </div>

            {filters.map((filterOption) => (
              <button
                key={filterOption.key}
                type="button"
                onClick={() => onFilterChange(filterOption.key)}
                className={`flex items-center justify-center h-[52px] min-w-[120px] rounded-[20px] px-6 text-sm font-medium transition-colors border ${
                  activeFilter === filterOption.key
                    ? "border-blue-300 bg-blue-100 text-blue-700"
                    : "border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50"
                }`}
                style={
                  activeFilter === filterOption.key
                    ? undefined
                    : { borderColor: "#E5E7EB", background: "#F9FAFB" }
                }
              >
                {filterOption.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop-only spacer: the search bar above is `absolute + translate-y-[50%]`,
          so it floats half outside the hero and isn't accounted for in normal flow.
          This reserves that space so following content doesn't sit under it. Mobile untouched. */}
      <div className="hidden md:block h-12" />
    </div>
  );
}