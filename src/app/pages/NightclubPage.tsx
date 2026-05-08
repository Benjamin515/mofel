import { motion } from "motion/react";
import { Link } from "react-router";
import { Music, Users, Calendar, Star, Clock, Ticket, ArrowRight, Sparkles } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function NightclubPage() {
  const recurringEvents = [
    {
      name: "Friday Night Fever",
      date: "Every Friday",
      dj: "DJ Ace",
      price: { standard: 500, vip: 2000 },
      image: "https://images.unsplash.com/photo-1625612446042-afd3fe024131?w=600",
      description: "Dance the night away with DJ Ace spinning the hottest tracks"
    },
    {
      name: "Weekend Vibes with DJ Coolkid",
      date: "Every Saturday & Sunday",
      dj: "DJ Coolkid",
      price: { standard: 800, vip: 3000 },
      image: "https://images.unsplash.com/photo-1758179764880-7513421d202a?w=600",
      description: "The weekend sensation is here! Experience electrifying beats with DJ Coolkid",
      featured: true,
      djImage: "https://images.unsplash.com/photo-1758179764880-7513421d202a?w=400"
    }
  ];

  const specialEvents = [
    {
      id: 1,
      name: "New Year's Eve Extravaganza",
      date: "December 31, 2026",
      performer: "DJ Spinmaster & Live Band",
      price: { standard: 2500, vip: 8000 },
      image: "https://images.unsplash.com/photo-1768885510237-9238a40a4f93?w=600",
      description: "Ring in the new year with an unforgettable night of music and celebration"
    },
    {
      id: 2,
      name: "Summer Music Festival",
      date: "July 15, 2026",
      performer: "International DJ Guest",
      price: { standard: 1500, vip: 5000 },
      image: "https://images.unsplash.com/photo-1724055652202-53bfec92ee35?w=600",
      description: "A night of non-stop music featuring international talent"
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1625612446042-afd3fe024131?w=1920"
            alt="Nightclub"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-7xl mb-4 font-serif">
              Exclusive <span className="text-[#D4AF37]">Nightclub</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200">Where the night comes alive with music and energy</p>
          </motion.div>
        </div>
      </section>

      {/* DJ Coolkid Featured Section */}
      <section className="py-20 bg-gradient-to-br from-[#222222] via-[#2a2a2a] to-[#222222] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#D4AF37] text-black rounded-full mb-4">
              <Sparkles size={20} />
              <span className="font-medium">WEEKLY RESIDENT DJ</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif mb-4">
              DJ <span className="text-[#D4AF37]">Coolkid</span>
            </h2>
            <p className="text-xl text-gray-300">Every Saturday & Sunday</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758179764880-7513421d202a?w=600"
                  alt="DJ Coolkid"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex items-center space-x-3 mb-2">
                    <Music className="text-[#D4AF37]" size={24} />
                    <span className="text-2xl font-serif">DJ Coolkid</span>
                  </div>
                  <p className="text-gray-300">Master of the Decks</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#D4AF37] rounded-full flex items-center justify-center animate-pulse">
                <Star size={32} className="text-black" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-serif mb-6">Experience the Energy</h3>
              <p className="text-lg text-gray-300 mb-6">
                DJ Coolkid brings electrifying beats and infectious energy to Mofel Nightclub every weekend. Known for seamlessly blending Afrobeat, Hip-Hop, and Electronic Dance Music, he creates an unforgettable atmosphere that keeps the dance floor packed all night long.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium">Musical Style</p>
                    <p className="text-sm text-gray-400">Afrobeat, Hip-Hop, EDM, Dancehall</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium">Performance Time</p>
                    <p className="text-sm text-gray-400">10PM - 3AM (Saturdays & Sundays)</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full mt-2"></div>
                  <div>
                    <p className="font-medium">Experience</p>
                    <p className="text-sm text-gray-400">10+ years in the industry</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <h4 className="font-medium mb-4">Weekend Entry Prices</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-400 mb-1">Standard Entry</p>
                    <p className="text-2xl font-serif text-[#D4AF37]">KES 800</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-400 mb-1">VIP Table</p>
                    <p className="text-2xl font-serif text-[#D4AF37]">KES 3,000</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Regular Events */}
      <section className="py-20 bg-[#222222] text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-4xl font-serif text-center mb-4">
            Weekly <span className="text-[#D4AF37]">Events</span>
          </h2>
          <p className="text-center text-gray-400 mb-16">Your regular dose of nightlife excitement</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {recurringEvents.map((event) => (
              <motion.div
                key={event.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`rounded-2xl overflow-hidden border ${
                  event.featured
                    ? "border-[#D4AF37] bg-gradient-to-br from-[#D4AF37]/10 to-transparent"
                    : "border-white/10 bg-white/5"
                } backdrop-blur-sm`}
              >
                {event.featured && (
                  <div className="bg-[#D4AF37] text-black text-center py-2 px-4 text-sm font-medium">
                    ⭐ FEATURED EVENT
                  </div>
                )}
                <div className="relative h-64">
                  <ImageWithFallback
                    src={event.image}
                    alt={event.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-serif mb-2">{event.name}</h3>
                    <p className="text-[#D4AF37]">{event.date}</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <Music className="text-[#D4AF37]" size={20} />
                    <span className="font-medium">{event.dj}</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-4">{event.description}</p>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white/5 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-400 mb-1">Standard Entry</p>
                      <p className="text-xl font-medium text-[#D4AF37]">KES {event.price.standard}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-400 mb-1">VIP Table</p>
                      <p className="text-xl font-medium text-[#D4AF37]">KES {event.price.vip}</p>
                    </div>
                  </div>
                  <Link
                    to="/booking"
                    state={{ type: "nightclub", itemName: event.name, price: event.price }}
                    className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full"
                  >
                    <Ticket size={18} />
                    <span>Book Entry</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Special Events */}
          <div className="mt-20">
            <h2 className="text-4xl font-serif text-center mb-4">
              Special <span className="text-[#D4AF37]">Events</span>
            </h2>
            <p className="text-center text-gray-400 mb-12">Limited-time performances and celebrations</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {specialEvents.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37] transition-colors"
                >
                  <div className="relative h-56">
                    <ImageWithFallback
                      src={event.image}
                      alt={event.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-[#D4AF37] text-black text-xs font-medium rounded-full">
                        SPECIAL EVENT
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-serif mb-1">{event.name}</h3>
                      <p className="text-sm text-[#D4AF37]">{event.date}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <Star className="text-[#D4AF37]" size={18} />
                      <span className="text-sm font-medium">{event.performer}</span>
                    </div>
                    <p className="text-sm text-gray-400 mb-4">{event.description}</p>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-white/5 rounded-lg p-2 text-center">
                        <p className="text-xs text-gray-400">Standard</p>
                        <p className="font-medium text-[#D4AF37]">KES {event.price.standard.toLocaleString()}</p>
                      </div>
                      <div className="bg-white/5 rounded-lg p-2 text-center">
                        <p className="text-xs text-gray-400">VIP</p>
                        <p className="font-medium text-[#D4AF37]">KES {event.price.vip.toLocaleString()}</p>
                      </div>
                    </div>
                    <Link
                      to="/booking"
                      state={{ type: "nightclub", itemName: event.name, isSpecialEvent: true, price: event.price }}
                      className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full text-sm"
                    >
                      <Ticket size={16} />
                      <span>Buy Tickets</span>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Facilities */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                <Music size={32} className="text-black" />
              </div>
              <h3 className="text-xl font-medium mb-2">Live DJs</h3>
              <p className="text-gray-400">Top DJs spinning the best tracks every night</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                <Star size={32} className="text-black" />
              </div>
              <h3 className="text-xl font-medium mb-2">VIP Experience</h3>
              <p className="text-gray-400">Premium tables with bottle service and dedicated staff</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} className="text-black" />
              </div>
              <h3 className="text-xl font-medium mb-2">Large Capacity</h3>
              <p className="text-gray-400">Spacious dance floor and private event hosting</p>
            </div>
          </div>
        </div>
      </section>

      {/* Club Information */}
      <section className="py-16 bg-[#F5F0E1]">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-serif text-center mb-12">
            Club <span className="text-[#D4AF37]">Information</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-medium mb-4 flex items-center space-x-2">
                <Clock size={20} className="text-[#D4AF37]" />
                <span>Operating Hours</span>
              </h3>
              <ul className="space-y-2 text-sm">
                <li>• Friday: 9PM - 4AM (DJ Ace)</li>
                <li>• Saturday: 10PM - 4AM (DJ Coolkid)</li>
                <li>• Sunday: 10PM - 3AM (DJ Coolkid)</li>
                <li>• Special events announced weekly</li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-medium mb-4 flex items-center space-x-2">
                <Users size={20} className="text-[#D4AF37]" />
                <span>Entry Requirements</span>
              </h3>
              <ul className="space-y-2 text-sm">
                <li>• Age 18+ (Valid ID required)</li>
                <li>• Smart casual dress code enforced</li>
                <li>• VIP tables require advance reservation</li>
                <li>• Early bird discounts available</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
