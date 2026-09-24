import NotificationCard from "./NotificationCard.jsx";

const NotificationList = ({ notifications }) => {
  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h3 className="text-lg font-semibold text-gray-600">
          No notifications
        </h3>

        <p className="text-gray-400 mt-2">
          You're all caught up 🎉
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          notification={notification}
        />
      ))}
    </div>
  );
};

export default NotificationList;