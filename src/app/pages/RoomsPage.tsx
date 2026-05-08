import { Link } from "react-router";
import { motion } from "motion/react";
import { 
  Bed, 
  Users, 
  Wifi, 
  Tv, 
  Coffee, 
  AirVent,
  Bath,
  Shield,
  Check,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function RoomsPage() {
  const rooms = [
    {
      id: 1,
      name: "Standard Room",
      description: "Comfortable and elegantly designed for a relaxing stay",
      price: 5000,
      image: "https://images.unsplash.com/photo-1590490359854-dfba19688d70?w=800",
      capacity: 2,
      size: "25 sqm",
      amenities: [
        "Queen-size bed",
        "Air conditioning",
        "High-speed WiFi",
        "Smart TV",
        "Mini fridge",
        "En-suite bathroom",
        "Work desk",
        "Daily housekeeping"
      ],
      features: [
        { icon: Bed, label: "Queen Bed" },
        { icon: Users, label: "2 Guests" },
        { icon: Wifi, label: "Free WiFi" },
        { icon: AirVent, label: "AC" }
      ]
    },
    {
      id: 2,
      name: "Deluxe Suite",
      description: "Spacious suite with premium amenities and exceptional comfort",
      price: 8500,
      image: "https://images.unsplash.com/photo-1590490359854-dfba19688d70?w=800",
      capacity: 3,
      size: "40 sqm",
      badge: "Popular",
      amenities: [
        "King-size bed",
        "Separate living area",
        "Premium bedding",
        "Air conditioning",
        "High-speed WiFi",
        "55\" Smart TV",
        "Mini bar",
        "Luxury bathroom with bathtub",
        "Work desk",
        "Room service",
        "Daily housekeeping",
        "Complimentary breakfast"
      ],
      features: [
        { icon: Bed, label: "King Bed" },
        { icon: Users, label: "3 Guests" },
        { icon: Coffee, label: "Mini Bar" },
        { icon: Bath, label: "Bathtub" }
      ]
    },
    {
      id: 3,
      name: "Executive Suite",
      description: "Ultimate luxury with panoramic views and exclusive VIP services",
      price: 15000,
      image: "https://images.unsplash.com/photo-1767105101639-77fecc344081?w=800",
      capacity: 4,
      size: "65 sqm",
      badge: "VIP",
      amenities: [
        "King-size bed + sofa bed",
        "Spacious living room",
        "Premium luxury bedding",
        "Dual air conditioning",
        "High-speed WiFi",
        "65\" Smart TV + sound system",
        "Premium mini bar",
        "Luxury bathroom with jacuzzi",
        "Private balcony",
        "Executive work station",
        "24/7 concierge service",
        "Priority room service",
        "Daily housekeeping",
        "Complimentary breakfast & dinner",
        "VIP welcome package",
        "Complimentary valet parking"
      ],
      features: [
        { icon: Sparkles, label: "VIP Service" },
        { icon: Users, label: "4 Guests" },
        { icon: Shield, label: "Concierge" },
        { icon: Coffee, label: "Premium Bar" }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1759223198981-661cadbbff36?w=1920"
            alt="Luxury Rooms"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl mb-4 font-serif">
              Luxury <span className="text-[#D4AF37]">Accommodation</span>
            </h1>
            <p className="text-xl text-gray-200">
              Choose from our meticulously designed rooms and suites
            </p>
          </motion.div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-20 bg-[#F5F0E1]">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {rooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`bg-white rounded-3xl shadow-2xl overflow-hidden ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } lg:flex`}
              >
                {/* Image */}
                <div className="lg:w-1/2 relative h-[400px] lg:h-auto">
                  <ImageWithFallback
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover"
                  />
                  {room.badge && (
                    <div className="absolute top-4 left-4 px-4 py-2 bg-[#D4AF37] text-black rounded-full text-sm font-medium">
                      {room.badge}
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                    <p className="text-white text-lg">{room.size}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:w-1/2 p-8 lg:p-12">
                  <h2 className="text-3xl md:text-4xl font-serif mb-4">
                    {room.name}
                  </h2>
                  <p className="text-[#222222]/70 mb-6">
                    {room.description}
                  </p>

                  {/* Price */}
                  <div className="mb-6 p-4 bg-[#F5F0E1] rounded-xl">
                    <div className="flex items-baseline space-x-2">
                      <span className="text-3xl font-serif text-[#D4AF37]">
                        KES {room.price.toLocaleString()}
                      </span>
                      <span className="text-[#222222]/60">/ night</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {room.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-full flex items-center justify-center">
                          <feature.icon size={20} className="text-[#D4AF37]" />
                        </div>
                        <span className="text-sm">{feature.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Amenities */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-4 flex items-center space-x-2">
                      <Check size={20} className="text-[#D4AF37]" />
                      <span>Amenities</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {room.amenities.map((amenity, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-sm text-[#222222]/80">
                          <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"></div>
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <Link
                    to="/booking"
                    state={{ type: "room", itemId: room.id, itemName: room.name, price: room.price }}
                    className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-all duration-300 rounded-full shadow-lg hover:shadow-xl group"
                  >
                    <span className="font-medium">Book This Room</span>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-serif text-center mb-12">
            Booking <span className="text-[#D4AF37]">Information</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-[#F5F0E1] rounded-2xl">
              <h3 className="font-medium mb-4">Check-in / Check-out</h3>
              <ul className="space-y-2 text-sm text-[#222222]/80">
                <li>• Check-in: 2:00 PM</li>
                <li>• Check-out: 11:00 AM</li>
                <li>• Early check-in subject to availability</li>
                <li>• Late check-out available (charges apply)</li>
              </ul>
            </div>
            <div className="p-6 bg-[#F5F0E1] rounded-2xl">
              <h3 className="font-medium mb-4">Cancellation Policy</h3>
              <ul className="space-y-2 text-sm text-[#222222]/80">
                <li>• Free cancellation up to 48 hours</li>
                <li>• 50% charge within 24-48 hours</li>
                <li>• Full charge within 24 hours</li>
                <li>• VIP guests: Flexible terms apply</li>
              </ul>
            </div>
            <div className="p-6 bg-[#F5F0E1] rounded-2xl">
              <h3 className="font-medium mb-4">Payment Options</h3>
              <ul className="space-y-2 text-sm text-[#222222]/80">
                <li>• M-Pesa</li>
                <li>• Credit/Debit Cards</li>
                <li>• Bank Transfer</li>
                <li>• Cash (at reception)</li>
              </ul>
            </div>
            <div className="p-6 bg-[#F5F0E1] rounded-2xl">
              <h3 className="font-medium mb-4">Additional Services</h3>
              <ul className="space-y-2 text-sm text-[#222222]/80">
                <li>• Extra bed: KES 1,500/night</li>
                <li>• Breakfast package: KES 800/person</li>
                <li>• Laundry service: On request</li>
                <li>• Extended stay discounts available</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
