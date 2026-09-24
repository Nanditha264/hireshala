import React from "react";
import ShareApplyModal from "./ShareApplyModal";

// Wrapper so this popup and the one on the opportunity detail page stay
// visually identical — all markup/styling lives in ShareApplyModal.
export default function ShareModal({ isOpen, onClose, item }) {
  return (
    <ShareApplyModal
      isOpen={isOpen}
      onClose={onClose}
      title={item?.title}
      company={item?.company}
      logo={item?.logo}
      badge={item?.badge}
      shareUrl={typeof window !== "undefined" ? window.location.href : ""}
    />
  );
}