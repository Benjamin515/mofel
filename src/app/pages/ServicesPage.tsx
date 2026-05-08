import { motion } from "motion/react";
import { Link } from "react-router";
import { Waves, Sparkles, Scissors, Car, Calendar, Check, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function ServicesPage() {
  const services = [
    {
      icon: Waves,
      title: "Swimming Pool",
      description: "Relax and unwind in our pristine swimming pool with lounge service",
      image: "https://images.unsplash.com/photo-1722409195473-d322e99621e3?w=800",
      features: [
        "Heated pool",
        "Poolside bar service",
        "Sun loungers & umbrellas",
        "Changing rooms & showers",
        "Pool safety equipment",
        "Lifeguard on duty"
      ],
      pricing: [
        { type: "Hotel Guests", price: "Complimentary" },
        { type: "Day Pass", price: "KES 500" },
        { type: "VIP Cabana", price: "KES 3,000/day" }
      ],
      hours: "6AM - 8PM Daily"
    },
    {
      icon: Sparkles,
      title: "Laundry Services",
      description: "Professional laundry and dry cleaning for your convenience",
      image: "https://images.unsplash.com/photo-1774192621035-20d11389f781?w=800",
      features: [
        "Same-day service available",
        "Wash, dry & iron",
        "Dry cleaning",
        "Express service",
        "Pickup & delivery",
        "Itemized pricing"
      ],
      pricing: [
        { type: "Shirt/Blouse", price: "KES 150" },
        { type: "Trousers", price: "KES 200" },
        { type: "Suit", price: "KES 500" },
        { type: "Express (2hr)", price: "+50%" }
      ],
      hours: "7AM - 9PM Daily"
    },
    {
      icon: Scissors,
      title: "Barber & Salon",
      description: "Professional grooming and styling services",
      image: "https://images.unsplash.com/photo-1774192621035-20d11389f781?w=800",
      features: [
        "Experienced stylists",
        "Men's haircuts & shaves",
        "Women's hair styling",
        "Manicure & pedicure",
        "Facial treatments",
        "Appointment-based"
      ],
      pricing: [
        { type: "Men's Haircut", price: "KES 500" },
        { type: "Women's Styling", price: "From KES 800" },
        { type: "Shave", price: "KES 300" },
        { type: "Manicure/Pedicure", price: "KES 600/800" }
      ],
      hours: "8AM - 8PM Daily"
    },
    {
      icon: Car,
      title: "Valet Parking",
      description: "Secure parking with valet service for your peace of mind",
      image: "https://images.unsplash.com/photo-1774192621035-20d11389f781?w=800",
      features: [
        "24/7 security",
        "Covered parking available",
        "Valet service",
        "CCTV monitoring",
        "Easy access",
        "Electric vehicle charging"
      ],
      pricing: [
        { type: "Hotel Guests", price: "Complimentary" },
        { type: "Visitors (hourly)", price: "KES 100" },
        { type: "Visitors (daily)", price: "KES 500" },
        { type: "Valet Service", price: "KES 200" }
      ],
      hours: "24/7"
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1722409195473-d322e99621e3?w=1920"
            alt="Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-6xl mb-4 font-serif">
              Premium <span className="text-[#D4AF37]">Services</span>
            </h1>
            <p className="text-xl text-gray-200">Everything you need for a comfortable stay</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-[#F5F0E1]">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-12 items-center max-w-7xl mx-auto`}
              >
                <div className="lg:w-1/2">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
                  />
                </div>

                <div className="lg:w-1/2">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center">
                      <service.icon size={32} className="text-black" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-serif">{service.title}</h2>
                      <p className="text-[#222222]/60">{service.hours}</p>
                    </div>
                  </div>

                  <p className="text-lg text-[#222222]/70 mb-6">{service.description}</p>

                  <div className="bg-white rounded-2xl p-6 mb-6">
                    <h3 className="font-medium mb-4">Features</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center space-x-2">
                          <Check size={16} className="text-[#D4AF37]" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-6 mb-6">
                    <h3 className="font-medium mb-4">Pricing</h3>
                    <div className="space-y-3">
                      {service.pricing.map((item) => (
                        <div key={item.type} className="flex justify-between items-center">
                          <span className="text-sm">{item.type}</span>
                          <span className="text-[#D4AF37] font-medium">{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    to="/booking"
                    state={{ type: "service", itemName: service.title }}
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full shadow-lg group"
                  >
                    <Calendar size={18} />
                    <span>Book This Service</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}