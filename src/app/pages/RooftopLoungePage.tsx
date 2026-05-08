import { motion } from "motion/react";
import { Link } from "react-router";
import { useState } from "react";
import {
  Calendar,
  Users,
  Clock,
  Wine,
  Music,
  Sparkles,
  Star,
  Phone,
  MessageCircle,
  Crown,
  ArrowRight,
  MapPin,
  Award
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { CommentForm } from "../components/CommentForm";
import { useComments } from "../contexts/CommentsContext";

export function RooftopLoungePage() {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const { comments, getCommentsByCategory } = useComments();
  const rooftopComments = getCommentsByCategory("bar");

  const whatsappNumber = "+254715015370";
  const whatsappMessage = encodeURIComponent("Hi! I'd like to make a reservation at the Rooftop & Lounge");

  const experiences = [
    {
      title: "Rooftop Experience",
      icon: Wine,
      description: "Breathtaking views, premium drinks, and sunset magic",
      image: "https://images.unsplash.com/photo-1770021601385-af0bf0136762?w=800",
      highlights: ["Panoramic Views", "Craft Cocktails", "Sunset Sessions", "Small Bites Menu"],
      bestFor: "Dates, Small Groups, Chill Sessions",
      timing: "Best at Sunset (5PM - 8PM)"
    },
    {
      title: "Lounge Experience",
      icon: Music,
      description: "Energy, music, and unforgettable social vibes",
      image: "https://images.unsplash.com/photo-1625937615270-6b4d05c0268b?w=800",
      highlights: ["Live DJ Sets", "Dance Floor", "Premium Sound System", "Themed Nights"],
      bestFor: "Weekends, Parties, Socializing",
      timing: "Weekends from 8PM"
    },
    {
      title: "VIP Experience",
      icon: Crown,
      description: "Exclusivity, privacy, and premium bottle service",
      image: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800",
      highlights: ["Private Seating", "Bottle Service", "Dedicated Server", "Priority Access"],
      bestFor: "Special Occasions, VIP Treatment",
      timing: "By Reservation"
    }
  ];

  const upcomingEvents = [
    {
      title: "Friday Night Live",
      date: "Every Friday",
      time: "9PM - Late",
      type: "Live DJ",
      description: "DJ Coolkid brings the weekend vibes"
    },
    {
      title: "Sunset Sessions",
      date: "Daily",
      time: "5PM - 8PM",
      type: "Chill Vibes",
      description: "Perfect evening atmosphere with acoustic sets"
    },
    {
      title: "Saturday Social",
      date: "Every Saturday",
      time: "8PM - Late",
      type: "Party Night",
      description: "The biggest party of the week"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1770021601385-af0bf0136762?w=1920"
            alt="Rooftop & Lounge"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center space-x-2 bg-[#D4AF37]/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <MapPin size={20} className="text-[#D4AF37]" />
              <span className="text-[#D4AF37]">Mitunguu's Premier Destination</span>
            </div>
            <h1 className="text-6xl md:text-8xl mb-6 font-serif">
              Elevate Your <span className="text-[#D4AF37]">Evenings</span>
            </h1>
            <p className="text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Where great views meet great vibes. Rooftop drinks, vibrant lounge, and unforgettable nights—all in one place.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-[#25D366] text-white hover:bg-[#20bd5a] transition-all duration-300 rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center space-x-2 group"
              >
                <MessageCircle size={20} />
                <span className="font-medium">Reserve via WhatsApp</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={`tel:${whatsappNumber}`}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-all duration-300 rounded-full border-2 border-white/30 flex items-center justify-center space-x-2"
              >
                <Phone size={20} />
                <span>Call Us</span>
              </a>
            </div>
          </motion.div>
        </div>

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
      </section>

      {/* Quick Overview */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <p className="text-xl text-[#222222]/80 leading-relaxed">
            Whether you're here for a relaxed afternoon, sunset drinks with panoramic views,
            or a high-energy night out with live music, our rooftop and lounge spaces offer
            the perfect setting for every mood and occasion.
          </p>
        </div>
      </section>

      {/* Experiences Section */}
      <section className="py-20 bg-[#F5F0E1]">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-serif mb-4">
              Choose Your <span className="text-[#D4AF37]">Experience</span>
            </h2>
            <p className="text-xl text-[#222222]/70">Three distinct vibes, one unforgettable location</p>
          </motion.div>

          <div className="space-y-16">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              const isReversed = index % 2 !== 0;
              return (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  viewport={{ once: true }}
                  className={`flex flex-col ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"} gap-8 items-center`}
                >
                  <div className="lg:w-1/2">
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                      <ImageWithFallback
                        src={exp.image}
                        alt={exp.title}
                        className="w-full h-[500px] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-6 left-6 right-6">
                        <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mb-4">
                          <Icon size={32} className="text-black" />
                        </div>
                        <h3 className="text-3xl font-serif text-white mb-2">{exp.title}</h3>
                      </div>
                    </div>
                  </div>

                  <div className="lg:w-1/2 space-y-6">
                    <p className="text-xl text-[#222222]/80">{exp.description}</p>

                    <div>
                      <h4 className="font-medium mb-3 text-lg">Highlights:</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {exp.highlights.map((highlight) => (
                          <div key={highlight} className="flex items-center space-x-2 text-sm">
                            <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-3">
                        <Star size={18} className="text-[#D4AF37]" />
                        <span className="text-[#222222]/70">Perfect for: <strong>{exp.bestFor}</strong></span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Clock size={18} className="text-[#D4AF37]" />
                        <span className="text-[#222222]/70">{exp.timing}</span>
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi! I'd like to book ${exp.title}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full"
                    >
                      <MessageCircle size={18} />
                      <span>Reserve {exp.title}</span>
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif mb-4">
              What's <span className="text-[#D4AF37]">Happening</span>
            </h2>
            <p className="text-lg text-[#222222]/70">Your weekly lineup of experiences</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-[#F5F0E1] to-white rounded-2xl p-6 shadow-lg"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-[#D4AF37] text-black text-xs rounded-full">{event.type}</span>
                  <Music size={24} className="text-[#D4AF37]" />
                </div>
                <h3 className="text-xl font-medium mb-2">{event.title}</h3>
                <div className="space-y-1 text-sm text-[#222222]/70 mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock size={16} />
                    <span>{event.time}</span>
                  </div>
                </div>
                <p className="text-sm text-[#222222]/70">{event.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/events"
              className="inline-flex items-center space-x-2 px-8 py-3 bg-[#222222] text-white hover:bg-[#333333] transition-colors rounded-full"
            >
              <span>See All Events</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Strip */}
      <section className="py-16 bg-[#222222]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=400",
              "https://images.unsplash.com/photo-1625937615270-6b4d05c0268b?w=400",
              "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400",
              "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400"
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative h-64 rounded-xl overflow-hidden group"
              >
                <ImageWithFallback
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Info */}
      <section className="py-16 bg-[#F5F0E1]">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <Clock size={32} className="mx-auto mb-3 text-[#D4AF37]" />
              <h4 className="font-medium mb-2">Opening Hours</h4>
              <p className="text-sm text-[#222222]/70">Daily: 12PM - Late</p>
              <p className="text-sm text-[#222222]/70">Best time: Sunset onwards</p>
            </div>
            <div>
              <Users size={32} className="mx-auto mb-3 text-[#D4AF37]" />
              <h4 className="font-medium mb-2">Dress Code</h4>
              <p className="text-sm text-[#222222]/70">Smart Casual</p>
              <p className="text-sm text-[#222222]/70">Elevated weekend attire</p>
            </div>
            <div>
              <Award size={32} className="mx-auto mb-3 text-[#D4AF37]" />
              <h4 className="font-medium mb-2">Age Policy</h4>
              <p className="text-sm text-[#222222]/70">18+ after 8PM</p>
              <p className="text-sm text-[#222222]/70">Family-friendly before</p>
            </div>
          </div>
        </div>
      </section>

      {/* Guest Reviews */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif mb-4">
              Guest <span className="text-[#D4AF37]">Reviews</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {rooftopComments.slice(0, 3).map((review) => (
              <div key={review.id} className="bg-[#F5F0E1] rounded-2xl p-6">
                <div className="flex items-center mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-[#D4AF37] fill-[#D4AF37]" />
                  ))}
                </div>
                <h4 className="font-medium mb-2">{review.title}</h4>
                <p className="text-sm text-[#222222]/70 mb-3 italic">"{review.comment}"</p>
                <p className="text-sm font-medium">{review.userName}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="px-8 py-3 bg-[#222222] text-white hover:bg-[#333333] transition-colors rounded-full"
            >
              {showReviewForm ? "Hide Review Form" : "Write a Review"}
            </button>
          </div>

          {showReviewForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-8 max-w-2xl mx-auto bg-white rounded-2xl p-8 shadow-lg"
            >
              <CommentForm category="bar" onSuccess={() => setShowReviewForm(false)} />
            </motion.div>
          )}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-[#D4AF37]">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-black">
              Ready to Experience It Yourself?
            </h2>
            <p className="text-xl mb-8 text-black/80 max-w-2xl mx-auto">
              Reserve your table today and discover why we're Meru's premier rooftop destination
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors rounded-full shadow-xl flex items-center justify-center space-x-2"
              >
                <MessageCircle size={20} />
                <span>Reserve via WhatsApp</span>
              </a>
              <a
                href={`tel:${whatsappNumber}`}
                className="w-full sm:w-auto px-8 py-4 bg-black text-white hover:bg-[#222222] transition-colors rounded-full shadow-xl flex items-center justify-center space-x-2"
              >
                <Phone size={20} />
                <span>Call to Reserve</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
