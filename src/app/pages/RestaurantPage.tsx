import { motion } from "motion/react";
import { Link } from "react-router";
import { useState } from "react";
import { Clock, Users, Calendar, ChefHat, UtensilsCrossed, Wine, ArrowRight, Star, Award } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { CommentForm } from "../components/CommentForm";
import { useComments } from "../contexts/CommentsContext";

export function RestaurantPage() {
  const [showMenu, setShowMenu] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const { comments, getCommentsByCategory } = useComments();

  const restaurantComments = getCommentsByCategory("restaurant");

  const menuCategories = [
    {
      name: "Appetizers",
      image: "https://images.unsplash.com/photo-1625937615270-6b4d05c26b9c?w=800",
      items: [
        { name: "Caesar Salad", price: 850, description: "Crisp romaine, parmesan, garlic croutons, house dressing" },
        { name: "Beef Samosa", price: 650, description: "Spiced minced beef in crispy golden pastry" },
        { name: "Prawn Cocktail", price: 1200, description: "Fresh prawns with zesty cocktail sauce" },
        { name: "Caprese Salad", price: 750, description: "Fresh mozzarella, tomatoes, basil, balsamic glaze" }
      ]
    },
    {
      name: "Main Course",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
      items: [
        { name: "Grilled Tilapia", price: 1800, description: "Fresh tilapia with lemon butter, seasonal vegetables" },
        { name: "Nyama Choma", price: 2200, description: "Traditional Kenyan grilled beef, kachumbari, ugali" },
        { name: "Chicken Tikka", price: 1600, description: "Marinated grilled chicken, saffron rice, naan" },
        { name: "Vegetarian Platter", price: 1400, description: "Seasonal vegetables, basmati rice, lentil curry" },
        { name: "Ribeye Steak", price: 2800, description: "Premium aged beef, truffle mashed potatoes" },
        { name: "Seafood Pasta", price: 2100, description: "Fresh seafood, linguine, white wine sauce" }
      ]
    },
    {
      name: "Desserts",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800",
      items: [
        { name: "Chocolate Lava Cake", price: 650, description: "Warm molten chocolate, vanilla ice cream" },
        { name: "Fruit Platter", price: 550, description: "Fresh seasonal tropical fruits" },
        { name: "Cheesecake", price: 700, description: "Classic New York style with berry compote" },
        { name: "Tiramisu", price: 750, description: "Italian classic, espresso-soaked layers" }
      ]
    },
    {
      name: "Beverages",
      image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800",
      items: [
        { name: "Fresh Juices", price: 350, description: "Orange, passion, mango, pineapple" },
        { name: "Premium Coffee", price: 280, description: "Espresso, cappuccino, latte, americano" },
        { name: "House Wine", price: 1200, description: "Red or white, by the glass" },
        { name: "Signature Cocktails", price: 800, description: "Mojito, Margarita, Old Fashioned" }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1761095596849-608b6a337c36?w=1920"
            alt="Fine Dining"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center space-x-2 bg-[#D4AF37]/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Award size={20} className="text-[#D4AF37]" />
              <span className="text-[#D4AF37]">Award-Winning Cuisine</span>
            </div>
            <h1 className="text-6xl md:text-8xl mb-6 font-serif">
              Fine <span className="text-[#D4AF37]">Dining</span>
            </h1>
            <p className="text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Exquisite cuisine crafted by our award-winning chefs using the finest local and international ingredients
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/booking/restaurant"
                className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-all duration-300 rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center space-x-2 group"
              >
                <span className="font-medium">Reserve a Table</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button
                onClick={() => setShowMenu(true)}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-all duration-300 rounded-full border-2 border-white/30"
              >
                View Full Menu
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#F5F0E1] to-white rounded-3xl p-8 shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-black" size={32} />
              </div>
              <h3 className="text-xl mb-2">Operating Hours</h3>
              <p className="text-[#222222]/70">Monday - Sunday</p>
              <p className="text-[#D4AF37] font-medium">7:00 AM - 11:00 PM</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#F5F0E1] to-white rounded-3xl p-8 shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-black" size={32} />
              </div>
              <h3 className="text-xl mb-2">Seating</h3>
              <p className="text-[#222222]/70">Indoor & Outdoor</p>
              <p className="text-[#D4AF37] font-medium">Private Dining Available</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#F5F0E1] to-white rounded-3xl p-8 shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                <ChefHat className="text-black" size={32} />
              </div>
              <h3 className="text-xl mb-2">Cuisine</h3>
              <p className="text-[#222222]/70">International & Local</p>
              <p className="text-[#D4AF37] font-medium">Farm-to-Table</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="py-20 bg-[#F5F0E1]">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-serif mb-4">
              Our <span className="text-[#D4AF37]">Menu</span>
            </h2>
            <p className="text-xl text-[#222222]/70 max-w-2xl mx-auto">
              A curated selection of our signature dishes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {menuCategories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl"
              >
                <div className="relative h-64">
                  <ImageWithFallback
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <h3 className="absolute bottom-6 left-6 text-3xl font-serif text-white">
                    {category.name}
                  </h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {category.items.slice(0, 3).map((item) => (
                      <div key={item.name} className="flex justify-between items-start border-b border-[#D9D9D9]/30 pb-3 last:border-0">
                        <div className="flex-1">
                          <h4 className="font-medium mb-1">{item.name}</h4>
                          <p className="text-sm text-[#222222]/70">{item.description}</p>
                        </div>
                        <div className="text-[#D4AF37] font-medium ml-4">KES {item.price}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => setShowMenu(true)}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full shadow-lg group"
            >
              <UtensilsCrossed size={20} />
              <span>View Complete Menu</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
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
            <p className="text-lg text-[#222222]/70">What our guests say about their dining experience</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {restaurantComments.slice(0, 3).map((review) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-[#F5F0E1] rounded-2xl p-6"
              >
                <div className="flex items-center mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-[#D4AF37] fill-[#D4AF37]" />
                  ))}
                </div>
                <h4 className="font-medium mb-2">{review.title}</h4>
                <p className="text-sm text-[#222222]/70 mb-4 italic">"{review.comment}"</p>
                <p className="text-sm font-medium">{review.userName}</p>
              </motion.div>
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
              <CommentForm category="restaurant" onSuccess={() => setShowReviewForm(false)} />
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#D4AF37]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-black">
            Ready to Dine with Us?
          </h2>
          <p className="text-xl mb-8 text-black/80 max-w-2xl mx-auto">
            Reserve your table today and experience exceptional cuisine
          </p>
          <Link
            to="/booking/restaurant"
            className="inline-block px-8 py-4 bg-black text-white hover:bg-[#222222] transition-all duration-300 rounded-full shadow-xl"
          >
            Make a Reservation
          </Link>
        </div>
      </section>

      {/* Full Menu Modal */}
      {showMenu && (
        <div className="fixed inset-0 z-50 bg-black/90 overflow-y-auto">
          <div className="min-h-screen px-4 py-12">
            <div className="max-w-7xl mx-auto">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-4xl font-serif text-white">Complete <span className="text-[#D4AF37]">Menu</span></h2>
                <button
                  onClick={() => setShowMenu(false)}
                  className="px-6 py-2 bg-white text-black hover:bg-gray-200 transition-colors rounded-full"
                >
                  Close
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {menuCategories.map((category) => (
                  <div key={category.name} className="bg-white rounded-3xl p-8">
                    <h3 className="text-3xl font-serif mb-6 text-[#D4AF37]">{category.name}</h3>
                    <div className="space-y-6">
                      {category.items.map((item) => (
                        <div key={item.name} className="border-b border-[#D9D9D9]/30 pb-4 last:border-0">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="text-lg font-medium">{item.name}</h4>
                            <div className="text-[#D4AF37] font-medium ml-4">KES {item.price}</div>
                          </div>
                          <p className="text-sm text-[#222222]/70">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 text-center">
                <Link
                  to="/booking/restaurant"
                  onClick={() => setShowMenu(false)}
                  className="inline-flex items-center space-x-2 px-8 py-4 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full shadow-xl"
                >
                  <Calendar size={20} />
                  <span>Reserve a Table</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
