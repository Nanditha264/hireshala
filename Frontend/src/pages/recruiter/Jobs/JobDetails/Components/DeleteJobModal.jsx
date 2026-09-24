import React, { useEffect } from "react";
import crossIcon from "../../../../../assets/images/cross.svg";

/**
 * DeleteJobModal Component
 *
 * Figma Specs (exact, pixel-perfect):
 * Container:  width 227px, height 123px, border-radius 8px,
 *             border 1px solid #F1F5F9,
 *             box-shadow 0px 2px 8px -2px #0000000D, 0px 4px 20px -2px #0000001A
 *
 * Icon box:   36×33px, top 13px, left 24px, border-radius 28.5px,
 *             bg #FEF2F2, border 1px solid #E11D48,
 *             padding: 19px top/bottom, 18px left/right
 *
 * Title:      "Delete Job", 73×20px, top 20px, left 77px
 *             font-weight 600, font-size 14px, line-height 20px, color #334155
 *
 * Body text:  "Are you sure want to delete this job?", 188×20px
 *             font-weight 300, font-size 11px, line-height 20px, color #000000
 *
 * No button:  66×19px, border-radius 12px, border 1px solid #CCCCCC, bg #FFFFFF
 * Yes button: 66×19px, border-radius 12px, border 1px solid #E11D48, bg #FEF2F2
 *
 * Cross:      8×8px, top 13px, left 204px, from cross.svg
 *
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether the modal is visible
 * @param {Function} props.onClose - Handler for "No" / close
 * @param {Function} props.onConfirm - Handler for "Yes" / confirm delete
 */
const DeleteJobModal = ({ isOpen, onClose = () => {}, onConfirm = () => {}, title = "Delete Job", message = "Are you sure you want to delete this job?" }) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    /* Backdrop overlay */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      tabIndex={-1}
      aria-modal="true"
      role="dialog"
      aria-labelledby="delete-modal-title"
    >
      {/* Modal Container — exactly 227×123px */}
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        role="document"
        tabIndex={0}
        style={{
  position: "relative",
  width: "320px",
  height: "220px",
  borderRadius: "12px",
  border: "1px solid #F1F5F9",
  background: "#FFFFFF",
  boxShadow:
    "0px 2px 8px -2px #0000000D, 0px 4px 20px -2px #0000001A",
  overflow: "hidden",
}}
      >
        {/* ── ICON BOX: 36×33px, top:13, left:24 ── */}
        <div
          style={{
            position: "absolute",
            width: "36px",
            height: "33px",
            top: "13px",
            left: "24px",
            borderRadius: "28.5px",
            border: "1px solid #E11D48",
            background: "#FEF2F2",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Inline trash SVG — Vector (2).svg */}
          <svg width="14" height="14" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.94444 6.8V11M9.05556 6.8V11M12.9444 3.3V13.1C12.9444 13.4713 12.7806 13.8274 12.4888 14.0899C12.1971 14.3525 11.8014 14.5 11.3889 14.5H3.61111C3.19855 14.5 2.80289 14.3525 2.51117 14.0899C2.21944 13.8274 2.05556 13.4713 2.05556 13.1V3.3M0.5 3.3H14.5M4.38889 3.3V1.9C4.38889 1.5287 4.55278 1.1726 4.8445 0.91005C5.13622 0.6475 5.53189 0.5 5.94444 0.5H9.05556C9.46811 0.5 9.86378 0.6475 10.1555 0.91005C10.4472 1.1726 10.6111 1.5287 10.6111 1.9V3.3" stroke="#E11D48" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* ── "Delete Job" TITLE: 73×20px, top:20, left:77 ── */}
        <span
  id="delete-modal-title"
  style={{
    position: "absolute",
    width: "100%",
    height: "20px",
    top: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    fontFamily: "Inter, sans-serif",
    fontWeight: 600,
    fontSize: "18px",
    lineHeight: "20px",
    letterSpacing: "0px",
    textAlign: "center",
    color: "#334155",
    whiteSpace: "nowrap",
  }}
>
  {title}
</span>

        {/* ── CROSS BUTTON: 8×8px, top:13, left:204 ── */}
      <button
  type="button"
  onClick={onClose}
  aria-label="Close"
  style={{
    position: "absolute",
    width: "32px",
    height: "32px",
    top: "12px",
    right: "12px",
    border: "none",
    background: "transparent",
    padding: 0,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  <img
    src={crossIcon}
    alt="Close"
    style={{
      width: "14px",
      height: "14px",
      objectFit: "contain",
    }}
  />
</button>

        {/* ── DIVIDER LINE ── */}
        <div
          style={{
            position: "absolute",
            top: "56px",
            left: 0,
            right: 0,
            height: "1px",
            background: "#F1F5F9",
          }}
        />

        {/* ── BODY: confirmation text + buttons ── */}
        <div
          style={{
            position: "absolute",
            top: "57px",
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "0 14px",
          }}
        >
         <p className="m-0 text-center text-sm font-normal leading-5 text-slate-600">
  {message}
</p>

    {/* ── BUTTONS ROW ── */}
<div className="flex items-center justify-center gap-2.5 mt-6">
  <button
    type="button"
    onClick={onClose}
    className="h-10 rounded-lg border cursor-pointer border-slate-200 bg-white px-[18px] text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-200"
  >
    No
  </button>

  <button
    type="button"
    onClick={onConfirm}
    className="h-10 rounded-lg cursor-pointer bg-rose-600 px-[18px] text-sm font-medium text-white transition-colors hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-200"
  >
    Yes
  </button>
</div>
        </div>
      </div>
    </div>
  );
};

export default DeleteJobModal;
