import { Link } from "react-router";
import { motion } from "motion/react";
import { useState } from "react";
import {
  Bed,
  UtensilsCrossed,
  Wine,
  Music,
  Waves,
  Sparkles,
  Award,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Star,
} from "lucide-react";
import mofelRoyale from "../../assets/mofel-royale.jpeg";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { BookingCategoryDialog } from "../components/BookingCategoryDialog";

export function HomePage() {
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);

  const facilities = [
    {
      icon: Bed,
      title: "Luxury Accommodation",
      description:
        "Experience world-class comfort in our Standard, Deluxe, and Executive rooms",
      image:
        "https://images.unsplash.com/photo-1759223198981-661cadbbff36?w=600",
      link: "/rooms",
      price: "From KES 5,000",
    },
    {
      icon: UtensilsCrossed,
      title: "Fine Dining Restaurant",
      description:
        "Savor exquisite cuisine prepared by our award-winning chefs",
      image:
        "https://images.unsplash.com/photo-1761095596849-608b6a337c36?w=600",
      link: "/restaurant",
      price: "À la carte",
    },
    {
      icon: Wine,
      title: "Rooftop Bar",
      description: "Unwind with premium beverages and stunning panoramic views",
      image:
        "https://images.unsplash.com/photo-1770021601385-af0bf0136762?w=600",
      link: "/rooftop-bar",
      price: "VIP Available",
    },
    {
      icon: Music,
      title: "Exclusive Nightclub",
      description: "Dance the night away with live DJs and themed events",
      image:
        "https://images.unsplash.com/photo-1625612446042-afd3fe024131?w=600",
      link: "/nightclub",
      price: "Events & VIP",
    },
    {
      icon: Waves,
      title: "Swimming Pool",
      description: "Relax by our pristine pool with dedicated lounge service",
      image:
        "https://images.unsplash.com/photo-1722409195473-d322e99621e3?w=600",
      link: "/services",
      price: "Guest Access",
    },
    {
      icon: Sparkles,
      title: "Premium Services",
      description:
        "Laundry, barber & salon, and valet parking at your convenience",
      image:
        "https://images.unsplash.com/photo-1774192621035-20d11389f781?w=600",
      link: "/services",
      price: "On Demand",
    },
  ];

  const stats = [
    { number: "20+", label: "Luxury Rooms" },
    { number: "5★", label: "Rating" },
    { number: "24/7", label: "Service" },
    { number: "100%", label: "Satisfaction" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      rating: 5,
      comment:
        "An exceptional experience from start to finish. The attention to detail and service quality is unmatched.",
      location: "Nairobi",
    },
    {
      name: "David Kimani",
      rating: 5,
      comment:
        "The rooftop bar has the most amazing views in Meru. Perfect for special occasions!",
      location: "Meru",
    },
    {
      name: "Emma Williams",
      rating: 5,
      comment:
        "A hidden gem in Mitunguu. The rooms are luxurious and the staff is incredibly welcoming.",
      location: "London",
    },
  ];

  return (
    <div className="min-h-screen">
      <BookingCategoryDialog
        open={bookingDialogOpen}
        onClose={() => setBookingDialogOpen(false)}
      />
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            // src="https://images.unsplash.com/photo-1774192621035-20d11389f781?w=1920"
            src={mofelRoyale}
            alt="Mofel Hotel Luxury Lobby"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <div className="inline-block px-4 py-2 bg-[#D4AF37]/20 backdrop-blur-sm rounded-full mb-6">
              <span className="text-[#D4AF37] text-sm flex items-center space-x-2">
                <MapPin size={16} />
                <span>Mitunguu, Meru</span>
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl mb-6 font-serif">
              Experience <span className="text-[#D4AF37]">Luxury</span>{" "}
              Redefined
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
              Where elegance meets comfort in the heart of Meru. Your
              unforgettable stay begins here.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => setBookingDialogOpen(true)}
                className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-all duration-300 rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center space-x-2 group"
              >
                <span className="font-medium">Book Your Stay</span>
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
              <Link
                to="/rooms"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-all duration-300 rounded-full border-2 border-white/30"
              >
                Explore Rooms
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
          >
            <motion.div className="w-1 h-2 bg-white/70 rounded-full"></motion.div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Stats Section */}
      <section className="py-16 bg-[#222222] text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-serif text-[#D4AF37] mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-20 bg-[#F5F0E1]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-4">
              Our <span className="text-[#D4AF37]">Facilities</span>
            </h2>
            <p className="text-lg text-[#222222]/70 max-w-2xl mx-auto">
              Discover a world of luxury amenities designed to exceed your
              expectations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link
                  to={facility.link}
                  className="group block bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                >
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={facility.image}
                      alt={facility.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute top-4 right-4 w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center">
                      <facility.icon size={24} className="text-black" />
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-[#D4AF37] text-sm">
                        {facility.price}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-serif mb-2 group-hover:text-[#D4AF37] transition-colors">
                      {facility.title}
                    </h3>
                    <p className="text-[#222222]/70 text-sm">
                      {facility.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Award size={48} className="text-[#D4AF37] mb-6" />
              <h2 className="text-4xl md:text-5xl font-serif mb-6">
                Why Choose <span className="text-[#D4AF37]">Mofel Royale</span>
              </h2>
              <p className="text-lg text-[#222222]/70 mb-6">
                We combine world-class hospitality with authentic Kenyan warmth
                to create unforgettable experiences. From our luxurious
                accommodations to our exceptional dining and entertainment
                venues, every detail is crafted with your comfort in mind.
              </p>
              <ul className="space-y-4">
                {[
                  "24/7 Concierge Service",
                  "VIP Experiences & Exclusive Access",
                  "Award-Winning Culinary Team",
                  "State-of-the-Art Facilities",
                  "Strategic Location in Mitunguu",
                  "Personalized Guest Services",
                ].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759223198981-661cadbbff36?w=800"
                alt="Luxury Room"
                className="w-full h-[600px] object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/20 to-transparent rounded-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#222222] text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-4">
              Guest <span className="text-[#D4AF37]">Experiences</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Hear what our valued guests have to say about their stay
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-[#D4AF37] fill-[#D4AF37]"
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">
                  "{testimonial.comment}"
                </p>
                <div>
                  <p className="font-medium">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">
                    {testimonial.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#D4AF37]">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-black">
              Ready to Experience Luxury?
            </h2>
            <p className="text-xl mb-8 text-black/80 max-w-2xl mx-auto">
              Book your stay today and discover why Mofel Royale is Meru's
              premier destination
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => setBookingDialogOpen(true)}
                className="w-full sm:w-auto px-8 py-4 bg-black text-white hover:bg-[#222222] transition-all duration-300 rounded-full shadow-xl"
              >
                Book Now
              </button>
              <a
                href="tel:+254715015370"
                className="w-full sm:w-auto px-8 py-4 bg-white text-black hover:bg-gray-100 transition-all duration-300 rounded-full flex items-center justify-center space-x-2"
              >
                <Phone size={20} />
                <span>Call Us</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
