import { Outlet, Link, useLocation } from "react-router";
import { Menu, X, Calendar, User, Bell, Award } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import logoImage from "figma:asset/79b6a382bb94aae20bd2a8bc584161504678b650.png";
import { Toaster } from "./ui/sonner";
import { useNotifications } from "../contexts/NotificationContext";
import { useAuth } from "../contexts/AuthContext";
import { BookingCategoryDialog } from "./BookingCategoryDialog";

export function RootLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  const location = useLocation();
  const { unreadCount } = useNotifications();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/rooms", label: "Rooms" },
    { path: "/restaurant", label: "Restaurant" },
    { path: "/rooftop-lounge", label: "Rooftop & Lounge" },
    { path: "/services", label: "Amenities & Services" },
    { path: "/events", label: "Events" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster position="top-center" richColors />
      <BookingCategoryDialog open={bookingDialogOpen} onClose={() => setBookingDialogOpen(false)} />
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md"
            : "bg-white"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img 
                src={logoImage} 
                alt="Mofel Hotel & Rooftop Bar" 
                className="h-12 lg:h-16 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-[#D4AF37] ${
                    location.pathname === link.path
                      ? "text-[#D4AF37]"
                      : "text-[#222222]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link
                to="/loyalty"
                className="p-2 hover:bg-[#F5F0E1] rounded-full transition-colors"
                title="Loyalty Program"
              >
                <Award size={20} className="text-[#D4AF37]" />
              </Link>
              <Link
                to="/dashboard"
                className="p-2 hover:bg-[#F5F0E1] rounded-full transition-colors"
                title="Dashboard"
              >
                <User size={20} className="text-[#222222]" />
              </Link>
              <Link
                to="/notifications"
                className="p-2 hover:bg-[#F5F0E1] rounded-full transition-colors relative"
                title="Notifications"
              >
                <Bell size={20} className="text-[#222222]" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-5 h-5 bg-[#D4AF37] rounded-full flex items-center justify-center text-xs text-black font-semibold px-1">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setBookingDialogOpen(true)}
                className="px-6 py-2.5 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-all duration-300 rounded-full flex items-center space-x-2 shadow-lg hover:shadow-xl"
              >
                <Calendar size={18} />
                <span>Book Now</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-[#F5F0E1] rounded-full transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-[#D9D9D9]"
            >
              <nav className="container mx-auto px-4 py-4 space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block py-2 px-4 rounded-lg transition-colors ${
                      location.pathname === link.path
                        ? "bg-[#D4AF37] text-black"
                        : "hover:bg-[#F5F0E1]"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-2 space-y-2">
                  <Link
                    to="/loyalty"
                    className="block py-2 px-4 rounded-lg hover:bg-[#F5F0E1] flex items-center space-x-2"
                  >
                    <Award size={18} className="text-[#D4AF37]" />
                    <span>Loyalty Program</span>
                  </Link>
                  <Link
                    to="/notifications"
                    className="block py-2 px-4 rounded-lg hover:bg-[#F5F0E1] flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-2">
                      <Bell size={18} />
                      <span>Notifications</span>
                    </div>
                    {unreadCount > 0 && (
                      <span className="min-w-5 h-5 bg-[#D4AF37] rounded-full flex items-center justify-center text-xs text-black font-semibold px-1">
                        {unreadCount > 9 ? "9+" : unreadCount}
                      </span>
                    )}
                  </Link>
                  <Link
                    to="/dashboard"
                    className="block py-2 px-4 rounded-lg hover:bg-[#F5F0E1] flex items-center space-x-2"
                  >
                    <User size={18} />
                    <span>Dashboard</span>
                  </Link>
                  <button
                    onClick={() => setBookingDialogOpen(true)}
                    className="block w-full py-2.5 px-4 bg-[#D4AF37] text-black rounded-lg text-center"
                  >
                    Book Now
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#222222] text-[#F5F0E1] mt-auto">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About */}
            <div>
              <img 
                src={logoImage} 
                alt="Mofel Hotel" 
                className="h-12 w-auto object-contain mb-4 brightness-0 invert"
              />
              <p className="text-sm text-[#D9D9D9]">
                Experience luxury hospitality in the heart of Mitunguu, Meru. Your comfort is our priority.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg mb-4 text-[#D4AF37]">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/rooms" className="hover:text-[#D4AF37] transition-colors">Rooms</Link></li>
                <li><Link to="/restaurant" className="hover:text-[#D4AF37] transition-colors">Restaurant</Link></li>
                <li><Link to="/rooftop-lounge" className="hover:text-[#D4AF37] transition-colors">Rooftop & Lounge</Link></li>
                <li><Link to="/events" className="hover:text-[#D4AF37] transition-colors">Events</Link></li>
              </ul>
            </div>

            {/* Amenities */}
            <div>
              <h3 className="text-lg mb-4 text-[#D4AF37]">Amenities</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/services" className="hover:text-[#D4AF37] transition-colors">Swimming Pool</Link></li>
                <li><Link to="/services" className="hover:text-[#D4AF37] transition-colors">Laundry</Link></li>
                <li><Link to="/services" className="hover:text-[#D4AF37] transition-colors">Barber & Salon</Link></li>
                <li><Link to="/services" className="hover:text-[#D4AF37] transition-colors">Valet Parking</Link></li>
                <li><Link to="/loyalty" className="hover:text-[#D4AF37] transition-colors font-medium">Loyalty Program</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg mb-4 text-[#D4AF37]">Contact</h3>
              <ul className="space-y-2 text-sm text-[#D9D9D9]">
                <li>Mitunguu, Meru</li>
                <li>Kenya</li>
                <li className="pt-2">
                  <a href="tel:+254715015370" className="hover:text-[#D4AF37] transition-colors">+254 715 015 370</a>
                </li>
                <li>
                  <a href="mailto:info@mofelhotel.com" className="hover:text-[#D4AF37] transition-colors">info@mofelhotel.com</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-[#D9D9D9]/20 text-center text-sm text-[#D9D9D9]">
            <p>&copy; {new Date().getFullYear()} Mofel Hotel & Rooftop Bar. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
