import { motion } from "motion/react";
import { Link } from "react-router";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  BedDouble,
  UtensilsCrossed,
  Calendar,
  Award,
  Facebook,
  Instagram,
  Send
} from "lucide-react";

export function ContactPage() {
  const whatsappNumber = "+254715015370";
  const phoneNumber = "+254 715 015 370";
  const email = "info@mofelhotel.com";
  const address = "Mitunguu Market, Meru County";
  const landmark = "Situated at Mitunguu Market, approximately 150 meters off the main road, directly opposite Solution SACCO";

  const quickActions = [
    {
      title: "Book a Room",
      icon: BedDouble,
      link: "/booking",
      color: "from-blue-500 to-blue-600",
      whatsappText: "I'd like to book a room"
    },
    {
      title: "Reserve a Table",
      icon: UtensilsCrossed,
      link: "/booking/restaurant",
      color: "from-green-500 to-green-600",
      whatsappText: "I'd like to reserve a table"
    },
    {
      title: "View Events",
      icon: Calendar,
      link: "/events",
      color: "from-purple-500 to-purple-600",
      whatsappText: "I'd like to know about upcoming events"
    },
    {
      title: "Loyalty Program",
      icon: Award,
      link: "/loyalty",
      color: "from-amber-500 to-amber-600",
      whatsappText: "I'd like to know about the loyalty program"
    }
  ];

  const faqs = [
    {
      question: "How do I book a room?",
      answer: "You can book via WhatsApp, call us directly, or use our online booking form. We typically respond within minutes during business hours."
    },
    {
      question: "Do I need a reservation for the rooftop?",
      answer: "While walk-ins are welcome during the day, we highly recommend reservations for evenings and weekends, especially for groups or VIP seating."
    },
    {
      question: "What services are available on-site?",
      answer: "We offer swimming pool, laundry, barber & salon, valet parking, restaurant, rooftop & lounge, and 24/7 concierge service."
    },
    {
      question: "How do I check availability?",
      answer: "Simply message us on WhatsApp or call. We'll check real-time availability and help you secure your preferred dates."
    },
    {
      question: "Do you host private events?",
      answer: "Yes! We host weddings, corporate events, birthdays, and private parties. Contact us to discuss your requirements."
    }
  ];

  const operatingHours = [
    { service: "Hotel Reception", hours: "24/7" },
    { service: "Restaurant", hours: "7AM - 11PM Daily" },
    { service: "Rooftop & Lounge", hours: "12PM - Late Daily" },
    { service: "Swimming Pool", hours: "6AM - 9PM Daily" },
    { service: "Concierge", hours: "24/7" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#222222] to-[#333333]">
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-6xl mb-6 font-serif">
              Get in <span className="text-[#D4AF37]">Touch</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Whether you're booking a room, reserving a table, or asking about our services,
              our team is ready to assist you anytime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick Contact Options */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* WhatsApp - PRIMARY */}
            <motion.a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-[#25D366] to-[#20bd5a] text-white shadow-xl hover:shadow-2xl transition-all hover:scale-105"
            >
              <div className="relative z-10">
                <MessageCircle size={48} className="mb-4" />
                <h3 className="text-2xl font-serif mb-2">WhatsApp</h3>
                <p className="text-white/90 mb-4">Fastest response time</p>
                <p className="font-mono">{phoneNumber}</p>
                <div className="mt-4 text-sm text-white/80">
                  Click to chat now →
                </div>
              </div>
            </motion.a>

            {/* Phone Call */}
            <motion.a
              href={`tel:${whatsappNumber}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-[#D4AF37] to-[#c49d2f] text-black shadow-xl hover:shadow-2xl transition-all hover:scale-105"
            >
              <div className="relative z-10">
                <Phone size={48} className="mb-4" />
                <h3 className="text-2xl font-serif mb-2">Phone Call</h3>
                <p className="text-black/80 mb-4">Speak directly with us</p>
                <p className="font-mono">{phoneNumber}</p>
                <div className="mt-4 text-sm text-black/70">
                  Click to call now →
                </div>
              </div>
            </motion.a>

            {/* Email */}
            <motion.a
              href={`mailto:${email}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-[#222222] to-[#333333] text-white shadow-xl hover:shadow-2xl transition-all hover:scale-105"
            >
              <div className="relative z-10">
                <Mail size={48} className="mb-4 text-[#D4AF37]" />
                <h3 className="text-2xl font-serif mb-2">Email</h3>
                <p className="text-white/80 mb-4">For detailed inquiries</p>
                <p className="font-mono text-sm break-all">{email}</p>
                <div className="mt-4 text-sm text-white/70">
                  Send us a message →
                </div>
              </div>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 bg-[#F5F0E1]">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif mb-4">
              Visit <span className="text-[#D4AF37]">Us</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Map */}
            <div className="bg-white rounded-3xl p-4 shadow-lg">
              <div className="aspect-video bg-[#D9D9D9] rounded-2xl overflow-hidden">
                {/* Google Maps Embed would go here */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.234567890123!2d37.6!3d0.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwMDMnMDAuMCJOIDM3wrAzNicwMC4wIkU!5e0!3m2!1sen!2ske!4v1234567890123!5m2!1sen!2ske"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mofel Royale Location"
                ></iframe>
              </div>
            </div>

            {/* Address Details */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <div className="flex items-start space-x-4 mb-6">
                  <MapPin size={32} className="text-[#D4AF37] flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-medium mb-2">Our Location</h3>
                    <p className="text-[#222222]/80 mb-4">{address}</p>
                    <p className="text-sm text-[#222222]/60 mb-4">{landmark}</p>
                    <a
                      href="https://maps.google.com/?q=Mofel+Royale+Mitunguu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-4 py-2 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full text-sm"
                    >
                      <MapPin size={16} />
                      <span>Get Directions</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <div className="flex items-start space-x-4">
                  <Clock size={32} className="text-[#D4AF37] flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="text-xl font-medium mb-4">Operating Hours</h3>
                    <div className="space-y-2">
                      {operatingHours.map((item) => (
                        <div key={item.service} className="flex justify-between text-sm">
                          <span className="text-[#222222]/70">{item.service}:</span>
                          <span className="font-medium">{item.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif mb-4">
              Quick <span className="text-[#D4AF37]">Actions</span>
            </h2>
            <p className="text-lg text-[#222222]/70">What would you like to do?</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.div
                  key={action.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Link
                    to={action.link}
                    className="block rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
                  >
                    <div className={`bg-gradient-to-br ${action.color} p-8 text-white`}>
                      <Icon size={40} className="mb-4" />
                      <h3 className="text-xl font-medium mb-2">{action.title}</h3>
                    </div>
                  </Link>
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(action.whatsappText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mt-2 px-4 py-2 bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors rounded-lg text-center text-sm"
                  >
                    Via WhatsApp
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-[#F5F0E1]">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif mb-4">
              Frequently Asked <span className="text-[#D4AF37]">Questions</span>
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg"
              >
                <h3 className="text-lg font-medium mb-2">{faq.question}</h3>
                <p className="text-[#222222]/70">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-serif mb-4">
              Follow <span className="text-[#D4AF37]">Us</span>
            </h2>
            <p className="text-[#222222]/70 mb-8">Stay updated on events, offers, and experiences</p>

            <div className="flex items-center justify-center space-x-6">
              <a
                href="https://facebook.com/mofelroyale"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-[#1877F2] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
              <a
                href="https://instagram.com/mofelroyale"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://tiktok.com/@mofelroyale"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-black text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="TikTok"
              >
                <Send size={24} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-[#D4AF37]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-black">
            We're Here to Help
          </h2>
          <p className="text-xl mb-8 text-black/80 max-w-2xl mx-auto">
            Have a question? Need assistance? We typically respond within minutes during business hours.
          </p>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi! I have a question")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors rounded-full shadow-xl text-lg"
          >
            <MessageCircle size={24} />
            <span>Chat with Us Now</span>
          </a>
        </div>
      </section>
    </div>
  );
}
