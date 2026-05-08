import { motion } from "motion/react";
import { Calendar, Users, Package, Star, Award, TrendingUp, LogOut, MessageSquare, Bell, BedDouble, UtensilsCrossed, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useAuth } from "../contexts/AuthContext";
import { useBookingData } from "../contexts/BookingDataContext";
import { useComments } from "../contexts/CommentsContext";
import { useNotifications } from "../contexts/NotificationContext";

export function DashboardPage() {
  const { user, logout } = useAuth();
  const { getUserBookings } = useBookingData();
  const { getUserComments } = useComments();
  const { notifications, unreadCount } = useNotifications();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"bookings" | "comments">("bookings");

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!user) {
    return null;
  }

  const userBookings = getUserBookings(user.email);
  const userComments = getUserComments(user.email);
  const upcomingBookings = userBookings.filter(b => b.status === "confirmed" || b.status === "pending");
  const pastBookings = userBookings.filter(b => b.status === "cancelled");

  const getBookingIcon = (type: string) => {
    switch (type) {
      case "room": return BedDouble;
      case "restaurant": return UtensilsCrossed;
      default: return Sparkles;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F0E1] py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <h1 className="text-4xl md:text-5xl font-serif">
              Welcome back, <span className="text-[#D4AF37]">{user.firstName}</span>
            </h1>
            <button
              onClick={handleLogout}
              className="flex items-center justify-center space-x-2 px-6 py-3 bg-[#222222] text-white rounded-full hover:bg-[#333333] transition-colors"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-gradient-to-br from-white to-[#F5F0E1] rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center">
                  <Star className="text-black" size={24} />
                </div>
                <span className="text-sm text-[#222222]/60">Member Tier</span>
              </div>
              <div className="text-3xl font-serif text-[#D4AF37]">{user.tier}</div>
            </div>

            <div className="bg-gradient-to-br from-white to-[#F5F0E1] rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center">
                  <Award className="text-black" size={24} />
                </div>
                <span className="text-sm text-[#222222]/60">Loyalty Points</span>
              </div>
              <div className="text-3xl font-serif">{user.loyaltyPoints}</div>
              <Link to="/loyalty" className="text-sm text-[#D4AF37] hover:underline mt-2 inline-block">
                View Rewards →
              </Link>
            </div>

            <div className="bg-gradient-to-br from-white to-[#F5F0E1] rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center">
                  <Calendar className="text-black" size={24} />
                </div>
                <span className="text-sm text-[#222222]/60">Bookings</span>
              </div>
              <div className="text-3xl font-serif">{upcomingBookings.length}</div>
              <div className="text-sm text-[#222222]/60 mt-1">Upcoming</div>
            </div>

            <div className="bg-gradient-to-br from-white to-[#F5F0E1] rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center">
                  <Bell className="text-black" size={24} />
                </div>
                <span className="text-sm text-[#222222]/60">Notifications</span>
              </div>
              <div className="text-3xl font-serif">{unreadCount}</div>
              <Link to="/notifications" className="text-sm text-[#D4AF37] hover:underline mt-2 inline-block">
                View All →
              </Link>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
            <h2 className="text-xl font-serif mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                to="/booking"
                className="flex items-center space-x-3 p-4 bg-[#D4AF37] text-black rounded-xl hover:bg-[#c49d2f] transition-colors"
              >
                <Calendar size={24} />
                <span className="font-medium">New Booking</span>
              </Link>
              <Link
                to="/loyalty"
                className="flex items-center space-x-3 p-4 bg-[#F5F0E1] rounded-xl hover:bg-[#D4AF37] hover:text-black transition-colors"
              >
                <Award size={24} />
                <span className="font-medium">Loyalty Program</span>
              </Link>
              <Link
                to="/notifications"
                className="flex items-center space-x-3 p-4 bg-[#F5F0E1] rounded-xl hover:bg-[#D4AF37] hover:text-black transition-colors relative"
              >
                <Bell size={24} />
                <span className="font-medium">Notifications</span>
                {unreadCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-4 mb-6">
            <button
              onClick={() => setActiveTab("bookings")}
              className={`px-6 py-3 rounded-full transition-colors ${
                activeTab === "bookings"
                  ? "bg-[#D4AF37] text-black"
                  : "bg-white text-[#222222] hover:bg-[#F5F0E1]"
              }`}
            >
              My Bookings
            </button>
            <button
              onClick={() => setActiveTab("comments")}
              className={`px-6 py-3 rounded-full transition-colors ${
                activeTab === "comments"
                  ? "bg-[#D4AF37] text-black"
                  : "bg-white text-[#222222] hover:bg-[#F5F0E1]"
              }`}
            >
              My Reviews
            </button>
          </div>

          {/* Bookings Tab */}
          {activeTab === "bookings" && (
            <div className="space-y-8">
              {/* Upcoming Bookings */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-serif mb-6">Upcoming Bookings</h2>
                {upcomingBookings.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingBookings.map((booking) => {
                      const Icon = getBookingIcon(booking.type);
                      return (
                        <div key={booking.id} className="flex items-center justify-between p-6 bg-[#F5F0E1] rounded-xl hover:shadow-md transition-shadow">
                          <div className="flex items-center space-x-4 flex-1">
                            <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center">
                              <Icon size={24} className="text-black" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <span className="px-3 py-1 bg-[#D4AF37] text-black text-xs rounded-full capitalize">
                                  {booking.type}
                                </span>
                                <span className="font-medium">
                                  {booking.type === "room" && booking.roomType}
                                  {booking.type === "restaurant" && "Table Reservation"}
                                  {booking.type === "service" && booking.serviceName}
                                  {booking.type === "bar" && "Rooftop Bar Reservation"}
                                </span>
                              </div>
                              <div className="text-sm text-[#222222]/60">
                                {booking.type === "room"
                                  ? `${formatDate(booking.checkIn)} - ${formatDate(booking.checkOut)}`
                                  : formatDate(booking.date)}
                                {booking.type !== "room" && booking.time && ` at ${booking.time}`}
                              </div>
                              {booking.guests && (
                                <div className="text-sm text-[#222222]/60 mt-1">
                                  {booking.guests} {booking.guests === 1 ? "guest" : "guests"}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className={`text-sm font-medium mb-1 ${
                              booking.status === "confirmed" ? "text-green-600" : "text-yellow-600"
                            }`}>
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </div>
                            {booking.totalPrice && booking.totalPrice > 0 && (
                              <div className="font-medium">KES {booking.totalPrice.toLocaleString()}</div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Calendar size={48} className="mx-auto mb-4 text-[#222222]/30" />
                    <p className="text-[#222222]/60 mb-4">No upcoming bookings</p>
                    <Link to="/booking" className="inline-block px-6 py-3 bg-[#D4AF37] text-black rounded-full hover:bg-[#c49d2f] transition-colors">
                      Make a Booking
                    </Link>
                  </div>
                )}
              </div>

              {/* Past Bookings */}
              {pastBookings.length > 0 && (
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h2 className="text-2xl font-serif mb-6">Past Bookings</h2>
                  <div className="space-y-4">
                    {pastBookings.map((booking) => {
                      const Icon = getBookingIcon(booking.type);
                      return (
                        <div key={booking.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-xl opacity-75">
                          <div className="flex items-center space-x-4 flex-1">
                            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                              <Icon size={24} className="text-gray-600" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <span className="px-3 py-1 bg-gray-300 text-gray-700 text-xs rounded-full capitalize">
                                  {booking.type}
                                </span>
                                <span className="font-medium text-gray-700">
                                  {booking.type === "room" && booking.roomType}
                                  {booking.type === "restaurant" && "Table Reservation"}
                                  {booking.type === "service" && booking.serviceName}
                                  {booking.type === "bar" && "Rooftop Bar Reservation"}
                                </span>
                              </div>
                              <div className="text-sm text-gray-500">
                                {booking.type === "room"
                                  ? `${formatDate(booking.checkIn)} - ${formatDate(booking.checkOut)}`
                                  : formatDate(booking.date)}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-500">Completed</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Comments Tab */}
          {activeTab === "comments" && (
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-serif mb-6">Your Reviews</h2>
              {userComments.length > 0 ? (
                <div className="space-y-6">
                  {userComments.map((comment) => (
                    <div key={comment.id} className="p-6 bg-[#F5F0E1] rounded-xl">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          {[...Array(comment.rating)].map((_, i) => (
                            <Star key={i} size={16} className="text-[#D4AF37] fill-[#D4AF37]" />
                          ))}
                        </div>
                        <span className="text-xs text-[#222222]/60 capitalize">
                          {comment.category}
                        </span>
                      </div>
                      <h4 className="font-medium mb-2">{comment.title}</h4>
                      <p className="text-sm text-[#222222]/70 mb-3">{comment.comment}</p>
                      <div className="text-xs text-[#222222]/50">
                        {formatDate(comment.timestamp)}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <MessageSquare size={48} className="mx-auto mb-4 text-[#222222]/30" />
                  <p className="text-[#222222]/60 mb-4">You haven't written any reviews yet</p>
                  <Link to="/rooms" className="inline-block px-6 py-3 bg-[#D4AF37] text-black rounded-full hover:bg-[#c49d2f] transition-colors">
                    Explore Our Services
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* Member Info */}
          <div className="mt-8 bg-gradient-to-br from-[#222222] to-[#333333] rounded-2xl p-8 shadow-lg text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-serif mb-2">Member Since {user.memberSince}</h3>
                <p className="text-white/70">Thank you for being a valued guest at Mofel Royale</p>
              </div>
              <div className="text-right">
                <div className="text-[#D4AF37] text-3xl font-serif mb-1">{user.tier}</div>
                <div className="text-sm text-white/70">Tier Status</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
