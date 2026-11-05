import bellIcon from "../../../../assets/icons/bell.svg";

/**
 * Reusable notification bell button with unread count badge
 */
export default function NotificationBell({ unreadCount = 0, onClick }) {
  const displayCount = unreadCount > 99 ? "99+" : unreadCount;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}
      className="relative transition-all duration-200 cursor-pointer flex items-center justify-center rounded-full hover:bg-white/10 p-2 active:scale-[0.98]"
    >
      <img
        src={bellIcon}
        alt="Notifications"
        className="w-5 h-6 brightness-0 invert object-contain"
      />
      {unreadCount > 0 && (
        <span className="absolute top-1 right-1 flex min-w-[18px] h-[18px] px-1 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm leading-none">
          {displayCount}
        </span>
      )}
    </button>
  );
}
