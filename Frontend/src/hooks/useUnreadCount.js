import { useState, useEffect, useCallback } from "react";

/**
 * Custom hook to manage unread notification count with live event sync
 * @param {Function} fetchUnreadApiFn - API service function to fetch unread count
 * @returns {number} unreadCount
 */
export function useUnreadNotificationCount(fetchUnreadApiFn) {
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchUnread = useCallback(async () => {
    if (typeof fetchUnreadApiFn !== "function") return;
    try {
      const res = await fetchUnreadApiFn();
      if (res?.success) {
        const payload = res.data?.data || res.data || {};
        const rawCount = payload.count ?? payload.unreadCount ?? 0;
        setUnreadCount(Number(rawCount));
      }
    } catch (err) {
      console.error("Failed to fetch unread notification count:", err);
    }
  }, [fetchUnreadApiFn]);

  useEffect(() => {
    fetchUnread();

    const handleUpdate = () => {
      fetchUnread();
    };

    window.addEventListener("notification-updated", handleUpdate);
    return () => {
      window.removeEventListener("notification-updated", handleUpdate);
    };
  }, [fetchUnread]);

  return unreadCount;
}
