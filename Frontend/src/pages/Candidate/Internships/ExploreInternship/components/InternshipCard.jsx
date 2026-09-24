import { MapPin } from "lucide-react";
import LogoAvatar from "./LogoAvatar";

export default function InternshipCard({ item, active = false, onClick }) {
  if (!item) {
    return null;
  }
  //
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full h-[88px] rounded-[10px] border flex items-center gap-3 px-4 transition-all text-left ${active
          ? "border-blue-300 ring-1 ring-blue-200"
          : "border-gray-200 hover:border-blue-200"
        }`}
      style={{
        background: "linear-gradient(90deg, #DBEAFE 0%, #FFFFFF 100%)",
        fontFamily:
          'Inter, system-ui, -apple-system, Roboto, "Helvetica Neue", Arial',
      }}
    >
      <LogoAvatar
        item={item}
        size={50}
        className="rounded-[12px]"
      />

      <div className="flex flex-col justify-center flex-1 min-w-0">
        <span
          className="uppercase font-semibold tracking-wide"
          style={{
            fontSize: 9,
            lineHeight: "10px",
            color: item.badge === "MANAGED" ? "#d97706" : "#a855f7",
          }}
        >
          {item.badge}
        </span>

        <h3 className="text-[14px] font-semibold text-gray-900 truncate leading-tight">
          {item.title}
        </h3>

        <p className="text-[11px] text-gray-500 truncate">{item.company}</p>

        <div className="flex items-center gap-2 mt-[2px]">
          <span
            className="rounded font-semibold"
            style={{
              fontSize: 9,
              padding: "2px 6px",
              background: "#EFF6FF",
              color: "#0369A1",
              lineHeight: "12px",
              whiteSpace: "nowrap",
            }}
          >
            {item.workMode}
          </span>

          <div className="flex items-center gap-[2px] text-gray-400 min-w-0">
            <MapPin className="w-[10px] h-[10px]" />
            <span className="truncate text-[10px]">{item.location}</span>
          </div>

          <span className="text-gray-500 whitespace-nowrap text-[10px]">
            {item.duration || item.experience}
          </span>
        </div>
      </div>
    </button>
  );
}
