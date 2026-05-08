import { motion } from "motion/react";
import { Link } from "react-router";
import { useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Music,
  Download,
  Share2,
  MessageCircle,
  Phone,
  Star,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { toast } from "sonner";

export function EventsPage() {
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const whatsappNumber = "+254715015370";

  const featuredEvent = {
    title: "Weekend Extravaganza with DJ Coolkid",
    date: "Saturday, May 10, 2026",
    time: "8PM - Late",
    location: "Rooftop & Lounge",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200",
    description: "Join us for the biggest party of the month! DJ Coolkid returns with an explosive set featuring the hottest tracks. VIP tables available.",
    highlights: ["Live DJ Performance", "VIP Bottle Service", "Special Cocktails", "Premium Sound & Lights"],
    ticketPrice: "Free Entry (Table Reservations Recommended)"
  };

  const weeklyOffers = [
    {
      day: "Monday",
      title: "Mellow Monday",
      offer: "2-for-1 Cocktails",
      time: "5PM - 10PM",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600",
      description: "Start your week right with our signature cocktails",
      color: "from-blue-500 to-blue-600"
    },
    {
      day: "Tuesday",
      title: "Taco Tuesday",
      offer: "50% Off Tacos + Free Shot",
      time: "6PM - 9PM",
      image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600",
      description: "Delicious tacos paired with your favorite drinks",
      color: "from-orange-500 to-orange-600"
    },
    {
      day: "Wednesday",
      title: "Wine Wednesday",
      offer: "Premium Wine by the Glass",
      time: "5PM - 11PM",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600",
      description: "Curated selection of fine wines at special prices",
      color: "from-purple-500 to-purple-600"
    },
    {
      day: "Thursday",
      title: "Throwback Thursday",
      offer: "Classic Hits + Happy Hour",
      time: "7PM - 12AM",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600",
      description: "Nostalgic music and extended happy hour deals",
      color: "from-yellow-500 to-yellow-600"
    },
    {
      day: "Friday",
      title: "Friday Night Live",
      offer: "Live DJ + VIP Tables",
      time: "9PM - Late",
      image: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600",
      description: "DJ Coolkid kicks off the weekend in style",
      color: "from-pink-500 to-pink-600"
    },
    {
      day: "Saturday",
      title: "Saturday Social",
      offer: "The Biggest Party of the Week",
      time: "8PM - Late",
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600",
      description: "Peak energy, premium vibes, unforgettable nights",
      color: "from-red-500 to-red-600"
    },
    {
      day: "Sunday",
      title: "Sunday Sunset",
      offer: "Rooftop Chill Sessions",
      time: "4PM - 9PM",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600",
      description: "Relax and unwind with sunset views and smooth tunes",
      color: "from-teal-500 to-teal-600"
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: "Live Band Night",
      date: "May 15, 2026",
      time: "8PM",
      type: "Live Music",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400",
      description: "Local band performing classic and contemporary hits"
    },
    {
      id: 2,
      title: "Karaoke Night",
      date: "May 20, 2026",
      time: "7PM",
      type: "Entertainment",
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400",
      description: "Sing your heart out with our premium karaoke system"
    },
    {
      id: 3,
      title: "Cocktail Masterclass",
      date: "May 25, 2026",
      time: "6PM",
      type: "Workshop",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400",
      description: "Learn to make signature cocktails with our mixologist"
    }
  ];

  const handleDownloadPoster = (day: string) => {
    toast.success(`${day} poster downloaded!`, {
      description: "Share it on your social media"
    });
  };

  const handleSharePoster = (day: string, title: string) => {
    const message = `Check out ${title} at Mofel Royale! 🎉\n\nEvery ${day} at our Rooftop & Lounge.\n\nReserve your table: wa.me/${whatsappNumber}`;

    if (navigator.share) {
      navigator.share({
        title: `${day} at Mofel Royale`,
        text: message
      }).then(() => {
        toast.success("Shared successfully!");
      }).catch(() => {
        // Fallback to WhatsApp
        window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
      });
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1920"
            alt="Events"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center space-x-2 bg-[#D4AF37]/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Sparkles size={20} className="text-[#D4AF37]" />
              <span className="text-[#D4AF37]">Every Week, New Experiences</span>
            </div>
            <h1 className="text-6xl md:text-7xl mb-6 font-serif">
              Unforgettable <span className="text-[#D4AF37]">Events</span>
            </h1>
            <p className="text-2xl text-gray-200 mb-8">
              From sunset sessions to Saturday socials, there's always something happening at Mofel Royale
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Event */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-4">
              Featured <span className="text-[#D4AF37]">Event</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="relative h-96 lg:h-auto">
                <ImageWithFallback
                  src={featuredEvent.image}
                  alt={featuredEvent.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              <div className="bg-[#F5F0E1] p-8 lg:p-12 flex flex-col justify-center">
                <div className="mb-4">
                  <span className="px-4 py-2 bg-[#D4AF37] text-black rounded-full text-sm font-medium">
                    Featured Event
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-serif mb-4">{featuredEvent.title}</h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3 text-[#222222]/80">
                    <Calendar size={20} className="text-[#D4AF37]" />
                    <span>{featuredEvent.date}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-[#222222]/80">
                    <Clock size={20} className="text-[#D4AF37]" />
                    <span>{featuredEvent.time}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-[#222222]/80">
                    <MapPin size={20} className="text-[#D4AF37]" />
                    <span>{featuredEvent.location}</span>
                  </div>
                </div>

                <p className="text-[#222222]/80 mb-6">{featuredEvent.description}</p>

                <div className="mb-6">
                  <h4 className="font-medium mb-3">Event Highlights:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {featuredEvent.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-center space-x-2 text-sm">
                        <Star size={16} className="text-[#D4AF37]" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-6 p-4 bg-white rounded-xl">
                  <p className="text-sm text-[#222222]/70 mb-1">Entry:</p>
                  <p className="font-medium">{featuredEvent.ticketPrice}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`I'd like to reserve a table for ${featuredEvent.title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-6 py-3 bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors rounded-full text-center flex items-center justify-center space-x-2"
                  >
                    <MessageCircle size={18} />
                    <span>Reserve via WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${whatsappNumber}`}
                    className="px-6 py-3 bg-[#222222] text-white hover:bg-[#333333] transition-colors rounded-full text-center flex items-center justify-center space-x-2"
                  >
                    <Phone size={18} />
                    <span>Call</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* This Week's Offers - SHAREABLE POSTERS */}
      <section className="py-20 bg-[#222222]">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-4 text-white">
              This Week's <span className="text-[#D4AF37]">Offers</span>
            </h2>
            <p className="text-xl text-white/70">Download and share your favorite day!</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {weeklyOffers.map((offer, index) => (
              <motion.div
                key={offer.day}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group relative"
              >
                {/* Poster Card */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl cursor-pointer"
                     onClick={() => setSelectedDay(selectedDay === offer.day ? null : offer.day)}>
                  <div className="relative h-96">
                    <ImageWithFallback
                      src={offer.image}
                      alt={offer.day}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${offer.color} opacity-80`}></div>

                    {/* Poster Content */}
                    <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
                      <div>
                        <div className="text-sm font-medium mb-2 opacity-90">{offer.day.toUpperCase()}</div>
                        <h3 className="text-2xl font-serif mb-2">{offer.title}</h3>
                        <div className="w-12 h-1 bg-white mb-3"></div>
                        <p className="text-3xl font-bold mb-2">{offer.offer}</p>
                      </div>

                      <div>
                        <div className="flex items-center space-x-2 mb-3 text-sm">
                          <Clock size={16} />
                          <span>{offer.time}</span>
                        </div>
                        <p className="text-sm opacity-90">{offer.description}</p>
                        <div className="mt-4 text-xs opacity-75">
                          Mofel Royale • Rooftop & Lounge
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => handleDownloadPoster(offer.day)}
                    className="flex-1 px-4 py-2 bg-white text-black hover:bg-gray-100 transition-colors rounded-full text-sm flex items-center justify-center space-x-2"
                  >
                    <Download size={16} />
                    <span>Download</span>
                  </button>
                  <button
                    onClick={() => handleSharePoster(offer.day, offer.title)}
                    className="flex-1 px-4 py-2 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full text-sm flex items-center justify-center space-x-2"
                  >
                    <Share2 size={16} />
                    <span>Share</span>
                  </button>
                </div>

                {/* Book Button */}
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`I'd like to book for ${offer.title} on ${offer.day}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block w-full px-4 py-2 bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors rounded-full text-sm text-center"
                >
                  Book Now
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-[#F5F0E1]">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-4">
              More <span className="text-[#D4AF37]">Events</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="relative h-56">
                  <ImageWithFallback
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#D4AF37] text-black rounded-full text-xs">
                      {event.type}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-medium mb-3">{event.title}</h3>
                  <div className="space-y-2 mb-4 text-sm text-[#222222]/70">
                    <div className="flex items-center space-x-2">
                      <Calendar size={16} />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock size={16} />
                      <span>{event.time}</span>
                    </div>
                  </div>
                  <p className="text-sm text-[#222222]/70 mb-4">{event.description}</p>
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`I'm interested in ${event.title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full px-4 py-2 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full text-center text-sm"
                  >
                    Get Tickets
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#D4AF37]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-black">
            Don't Miss Out!
          </h2>
          <p className="text-xl mb-8 text-black/80 max-w-2xl mx-auto">
            Follow us on social media to stay updated on all upcoming events
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("I'd like to learn more about upcoming events")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors rounded-full flex items-center justify-center space-x-2"
            >
              <MessageCircle size={20} />
              <span>Get Event Updates</span>
            </a>
            <Link
              to="/rooftop-lounge"
              className="w-full sm:w-auto px-8 py-4 bg-black text-white hover:bg-[#222222] transition-colors rounded-full flex items-center justify-center space-x-2"
            >
              <span>Visit Rooftop & Lounge</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
