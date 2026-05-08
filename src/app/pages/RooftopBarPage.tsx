import { motion } from "motion/react";
import { Link } from "react-router";
import { Wine, Star, Clock, Users, Calendar, Sparkles, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function RooftopBarPage() {
  return (
    <div className="min-h-screen">
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1770021601385-af0bf0136762?w=1920"
            alt="Rooftop Bar"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-7xl mb-4 font-serif">
              Rooftop <span className="text-[#D4AF37]">Bar</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200">Unwind with breathtaking views and premium cocktails</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-serif mb-6">Experience the <span className="text-[#D4AF37]">Heights</span></h2>
              <p className="text-lg text-[#222222]/70 mb-6">
                Our rooftop bar offers stunning panoramic views of Mitunguu and beyond. Whether you're enjoying a sunset cocktail or a late-night drink under the stars, our rooftop provides the perfect ambiance for any occasion.
              </p>
              <ul className="space-y-3">
                {[
                  "Premium cocktails & spirits",
                  "Panoramic city views",
                  "Regular & VIP seating",
                  "Live music weekends",
                  "Happy hour specials",
                  "Private event hosting"
                ].map((item) => (
                  <li key={item} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1770021601385-af0bf0136762?w=800"
              alt="Rooftop Views"
              className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#F5F0E1] rounded-2xl p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center">
                  <Users size={24} className="text-black" />
                </div>
                <h3 className="text-2xl font-serif">Regular Seating</h3>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center space-x-2">
                  <Check size={16} className="text-[#D4AF37]" />
                  <span>Comfortable bar stools & tables</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check size={16} className="text-[#D4AF37]" />
                  <span>Full menu access</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check size={16} className="text-[#D4AF37]" />
                  <span>Walk-in welcome</span>
                </li>
              </ul>
              <p className="text-[#D4AF37] text-2xl font-serif">No cover charge</p>
            </div>

            <div className="bg-[#222222] text-white rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <Sparkles className="text-[#D4AF37]" size={32} />
              </div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center">
                  <Star size={24} className="text-black" />
                </div>
                <h3 className="text-2xl font-serif">VIP Section</h3>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center space-x-2">
                  <Check size={16} className="text-[#D4AF37]" />
                  <span>Private lounge seating</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check size={16} className="text-[#D4AF37]" />
                  <span>Dedicated server</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check size={16} className="text-[#D4AF37]" />
                  <span>Bottle service available</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check size={16} className="text-[#D4AF37]" />
                  <span>Priority reservation</span>
                </li>
              </ul>
              <p className="text-[#D4AF37] text-2xl font-serif">KES 5,000 minimum spend</p>
            </div>
          </div>

          <div className="mt-16 bg-[#D4AF37] rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-3xl font-serif mb-4 text-black">Operating Hours</h3>
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-12 text-black/80 mb-8">
              <div>
                <Clock size={24} className="mx-auto mb-2" />
                <p>Monday - Thursday</p>
                <p className="font-medium">5PM - 12AM</p>
              </div>
              <div>
                <Clock size={24} className="mx-auto mb-2" />
                <p>Friday - Sunday</p>
                <p className="font-medium">4PM - 2AM</p>
              </div>
            </div>
            <Link
              to="/booking/rooftop-bar"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-black text-white hover:bg-[#222222] transition-colors rounded-full shadow-lg group"
            >
              <Calendar size={20} />
              <span>Reserve Your Spot</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Check({ size, className }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );
}
