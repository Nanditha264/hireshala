import { useEffect } from "react";

/**
 * Normalizes mixed string/object options into `{ label, value }` pairs.
 */
export function normalizeSelectOptions(options) {
  if (!Array.isArray(options)) return [];

  return options.map((opt) => {
    if (typeof opt === "object" && opt !== null) {
      return {
        label: String(opt.label ?? opt.name ?? opt.value ?? ""),
        value: String(opt.value ?? opt.label ?? opt.id ?? ""),
      };
    }

    const strVal = String(opt ?? "");
    return { label: strVal, value: strVal };
  });
}

/**
 * Filters normalized options using a case-insensitive substring match.
 */
export function filterSelectOptions(options, searchTerm) {
  if (!searchTerm.trim()) return options;

  const lowerSearch = searchTerm.toLowerCase();
  return options.filter((opt) =>
    opt.label.toLowerCase().includes(lowerSearch)
  );
}

/**
 * Invokes `onClose` when a pointer interaction occurs outside `containerRef`.
 */
export function useSelectClickOutside(isOpen, containerRef, onClose) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        onClose();
      }
    };

    const events = ["mousedown", "touchstart"];
    events.forEach((eventName) => document.addEventListener(eventName, handleOutside));

    return () => {
      events.forEach((eventName) => document.removeEventListener(eventName, handleOutside));
    };
  }, [isOpen, containerRef, onClose]);
}

export function resolveErrorMessage(error) {
  if (!error) return "";
  return typeof error === "string" ? error : error?.message || "";
}
