import { Link } from "react-router";
import { motion } from "motion/react";
import { Home, Search } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#F5F0E1] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl"
      >
        <h1 className="text-9xl font-serif text-[#D4AF37] mb-4">404</h1>
        <h2 className="text-4xl font-serif mb-6">Page Not Found</h2>
        <p className="text-lg text-[#222222]/70 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Link
            to="/"
            className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full flex items-center justify-center space-x-2"
          >
            <Home size={20} />
            <span>Go Home</span>
          </Link>
          <Link
            to="/rooms"
            className="w-full sm:w-auto px-8 py-4 bg-[#222222] text-white hover:bg-[#333333] transition-colors rounded-full flex items-center justify-center space-x-2"
          >
            <Search size={20} />
            <span>Browse Rooms</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
