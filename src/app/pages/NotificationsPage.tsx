import { motion } from "motion/react";
import { Bell, Check, Clock, Calendar, Users, Mail, Award, MessageSquare, X, CheckCheck } from "lucide-react";
import { Link } from "react-router";
import { useNotifications } from "../contexts/NotificationContext";
import { useState } from "react";

export function NotificationsPage() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } = useNotifications();
  const [selectedNotification, setSelectedNotification] = useState<string | null>(null);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "booking":
      case "reservation":
        return Calendar;
      case "loyalty":
        return Award;
      case "comment":
        return MessageSquare;
      case "system":
        return Bell;
      default:
        return Bell;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "booking":
      case "reservation":
        return "text-green-600 bg-green-50";
      case "loyalty":
        return "text-[#D4AF37] bg-[#D4AF37]/10";
      case "comment":
        return "text-blue-600 bg-blue-50";
      case "system":
        return "text-purple-600 bg-purple-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const notifTime = new Date(timestamp);
    const diffInMs = now.getTime() - notifTime.getTime();
    const diffInMins = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInMins < 1) return "Just now";
    if (diffInMins < 60) return `${diffInMins} minute${diffInMins > 1 ? "s" : ""} ago`;
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;
    if (diffInDays < 7) return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
    return notifTime.toLocaleDateString();
  };

  const handleNotificationClick = (id: string) => {
    markAsRead(id);
    setSelectedNotification(selectedNotification === id ? null : id);
  };

  const selectedNotif = notifications.find(n => n.id === selectedNotification);

  return (
    <div className="min-h-screen bg-[#F5F0E1] py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-serif mb-2">
                <span className="text-[#D4AF37]">Notifications</span>
              </h1>
              <p className="text-[#222222]/70">
                {unreadCount > 0
                  ? `You have ${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}`
                  : "All caught up!"}
              </p>
            </div>
            <div className="flex items-center space-x-3">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="flex items-center space-x-2 px-4 py-2.5 bg-[#D4AF37] text-black rounded-full hover:bg-[#c49d2f] transition-colors"
                >
                  <CheckCheck size={18} />
                  <span>Mark All Read</span>
                </button>
              )}
              <Link
                to="/dashboard"
                className="px-6 py-2.5 bg-white text-[#222222] rounded-full hover:bg-[#D9D9D9] transition-colors shadow-lg"
              >
                Dashboard
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Notifications List */}
            <div className="lg:col-span-2 space-y-4">
              {notifications.length > 0 ? (
                notifications.map((notification, index) => {
                  const Icon = getNotificationIcon(notification.type);
                  return (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleNotificationClick(notification.id)}
                      className={`bg-white rounded-2xl p-6 shadow-lg cursor-pointer transition-all hover:shadow-xl ${
                        !notification.read ? "border-2 border-[#D4AF37]" : ""
                      } ${selectedNotification === notification.id ? "ring-2 ring-[#D4AF37]" : ""}`}
                    >
                      <div className="flex items-start space-x-4">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${getNotificationColor(
                            notification.type
                          )}`}
                        >
                          <Icon size={24} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-medium text-lg">{notification.title}</h3>
                            <div className="flex items-center space-x-2">
                              {!notification.read && (
                                <span className="w-2 h-2 bg-[#D4AF37] rounded-full flex-shrink-0"></span>
                              )}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteNotification(notification.id);
                                }}
                                className="p-1 hover:bg-red-50 rounded-full transition-colors"
                              >
                                <X size={16} className="text-red-600" />
                              </button>
                            </div>
                          </div>
                          <p className="text-[#222222]/70 text-sm mb-2 line-clamp-2">{notification.message}</p>
                          <div className="flex items-center space-x-4 text-sm text-[#222222]/50">
                            <span>{getTimeAgo(notification.timestamp)}</span>
                            <span className="px-2 py-0.5 bg-[#F5F0E1] rounded-full text-xs capitalize">
                              {notification.type}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="bg-white rounded-2xl p-12 shadow-lg text-center">
                  <Bell size={64} className="mx-auto mb-4 text-[#222222]/20" />
                  <h3 className="text-xl font-serif mb-2">No Notifications</h3>
                  <p className="text-[#222222]/70">You're all caught up! Check back later for updates.</p>
                </div>
              )}
            </div>

            {/* Notification Detail Panel */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-24">
                {selectedNotif ? (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-serif">Details</h3>
                      <button
                        onClick={() => setSelectedNotification(null)}
                        className="p-1 hover:bg-gray-100 rounded-full"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${getNotificationColor(
                        selectedNotif.type
                      )}`}
                    >
                      {(() => {
                        const Icon = getNotificationIcon(selectedNotif.type);
                        return <Icon size={32} />;
                      })()}
                    </div>

                    <h4 className="text-xl font-medium mb-3">{selectedNotif.title}</h4>
                    <p className="text-[#222222]/70 mb-4">{selectedNotif.message}</p>

                    <div className="space-y-3 pt-4 border-t border-[#D9D9D9]/30">
                      <div className="flex justify-between text-sm">
                        <span className="text-[#222222]/60">Type:</span>
                        <span className="capitalize font-medium">{selectedNotif.type}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#222222]/60">Time:</span>
                        <span className="font-medium">{getTimeAgo(selectedNotif.timestamp)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#222222]/60">Status:</span>
                        <span className={`font-medium ${selectedNotif.read ? "text-gray-600" : "text-[#D4AF37]"}`}>
                          {selectedNotif.read ? "Read" : "Unread"}
                        </span>
                      </div>

                      {selectedNotif.data && (
                        <>
                          {selectedNotif.data.bookingId && (
                            <div className="flex justify-between text-sm">
                              <span className="text-[#222222]/60">Booking ID:</span>
                              <span className="font-mono text-xs">{selectedNotif.data.bookingId.slice(0, 12)}...</span>
                            </div>
                          )}
                          {selectedNotif.data.pointsEarned && (
                            <div className="flex justify-between text-sm">
                              <span className="text-[#222222]/60">Points Earned:</span>
                              <span className="font-medium text-[#D4AF37]">{selectedNotif.data.pointsEarned}</span>
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    <div className="mt-6 pt-6 border-t border-[#D9D9D9]/30">
                      {!selectedNotif.read && (
                        <button
                          onClick={() => markAsRead(selectedNotif.id)}
                          className="w-full px-4 py-2 bg-[#D4AF37] text-black rounded-full hover:bg-[#c49d2f] transition-colors mb-2"
                        >
                          Mark as Read
                        </button>
                      )}
                      <button
                        onClick={() => {
                          deleteNotification(selectedNotif.id);
                          setSelectedNotification(null);
                        }}
                        className="w-full px-4 py-2 bg-red-50 text-red-600 rounded-full hover:bg-red-100 transition-colors"
                      >
                        Delete Notification
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Bell size={48} className="mx-auto mb-4 text-[#222222]/20" />
                    <p className="text-[#222222]/60 text-sm">Select a notification to view details</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
