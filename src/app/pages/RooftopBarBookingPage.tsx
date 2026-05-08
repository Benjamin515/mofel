import { motion } from "motion/react";
import { Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { ArrowLeft, Calendar, Clock, Users, User, Mail, Phone, Check, X, Plus, Minus, ShoppingBag, Search, Sparkles } from "lucide-react";
import { rooftopBarMenu, drinkCategories, DrinkItem } from "../data/rooftopBarMenu";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useAuth } from "../contexts/AuthContext";
import { useBookingData } from "../contexts/BookingDataContext";
import { useNotifications } from "../contexts/NotificationContext";
import { toast } from "sonner";

interface CartItem extends DrinkItem {
  quantity: number;
}

export function RooftopBarBookingPage() {
  const navigate = useNavigate();
  const { isAuthenticated, user, addPoints } = useAuth();
  const { addBooking } = useBookingData();
  const { addNotification } = useNotifications();
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [seatingType, setSeatingType] = useState<"regular" | "vip">("regular");

  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: 2,
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
    paymentMethod: "mpesa"
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Auto-populate from user data if logged in
  useEffect(() => {
    if (user && isAuthenticated) {
      setFormData(prev => ({
        ...prev,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
      }));
    }
  }, [user, isAuthenticated]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addToCart = (item: DrinkItem) => {
    const existingItem = cart.find(i => i.id === item.id);
    if (existingItem) {
      setCart(cart.map(i =>
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId: number) => {
    setCart(cart.filter(i => i.id !== itemId));
  };

  const updateQuantity = (itemId: number, change: number) => {
    setCart(cart.map(i => {
      if (i.id === itemId) {
        const newQuantity = Math.max(1, i.quantity + change);
        return { ...i, quantity: newQuantity };
      }
      return i;
    }).filter(i => i.quantity > 0));
  };

  const calculateTotal = () => {
    const drinksTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const seatingCharge = seatingType === "vip" ? 5000 : 0;
    return drinksTotal + seatingCharge;
  };

  const filteredMenu = rooftopBarMenu.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Save booking
      const booking = addBooking({
        type: "bar",
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        date: formData.date,
        time: formData.time,
        guests: formData.guests,
        specialRequests: `${seatingType === "vip" ? "VIP Seating" : "Regular Seating"}${formData.specialRequests ? " - " + formData.specialRequests : ""}`,
      });

      // Add notification
      addNotification({
        type: "reservation",
        title: "Rooftop Bar Reserved!",
        message: `Your ${seatingType.toUpperCase()} table for ${formData.guests} is reserved on ${formData.date} at ${formData.time}`,
        data: {
          bookingId: booking.id,
          reservationType: "bar",
        },
      });

      // Award loyalty points if user is logged in
      if (isAuthenticated && user) {
        addPoints(50);
        addNotification({
          type: "loyalty",
          title: "Loyalty Points Earned!",
          message: `You've earned 50 points for your reservation!`,
          data: { pointsEarned: 50 },
        });
      }

      toast.success("Reservation confirmed!");
      setBookingConfirmed(true);
    }
  };

  if (bookingConfirmed) {
    return (
      <div className="min-h-screen bg-[#F5F0E1] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center"
        >
          <div className="w-20 h-20 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-black" />
          </div>
          <h1 className="text-4xl font-serif mb-4">Reservation Confirmed!</h1>
          <p className="text-lg text-[#222222]/70 mb-6">
            Thank you for choosing Mofel Rooftop Bar. Your {seatingType === "vip" ? "VIP table" : "seating"} has been reserved and a confirmation has been sent to {formData.email}.
          </p>
          <div className="bg-[#F5F0E1] rounded-2xl p-6 mb-8 text-left">
            <h3 className="font-medium mb-4">Reservation Summary</h3>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between">
                <span className="text-[#222222]/70">Date:</span>
                <span>{formData.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#222222]/70">Time:</span>
                <span>{formData.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#222222]/70">Party Size:</span>
                <span>{formData.guests} guests</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#222222]/70">Seating:</span>
                <span className="capitalize">{seatingType}</span>
              </div>
            </div>
            {cart.length > 0 && (
              <>
                <h4 className="font-medium mb-2 mt-4">Pre-ordered Drinks</h4>
                <div className="space-y-1 text-sm">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between">
                      <span className="text-[#222222]/70">{item.quantity}x {item.name}</span>
                      <span>KES {(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                  {seatingType === "vip" && (
                    <div className="flex justify-between text-sm">
                      <span className="text-[#222222]/70">VIP Seating Charge</span>
                      <span>KES 5,000</span>
                    </div>
                  )}
                  <div className="flex justify-between font-medium pt-2 border-t border-[#222222]/10">
                    <span>Total:</span>
                    <span className="text-[#D4AF37]">KES {calculateTotal().toLocaleString()}</span>
                  </div>
                </div>
              </>
            )}
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            {isAuthenticated && (
              <button
                onClick={() => navigate("/dashboard")}
                className="flex-1 px-6 py-3 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full"
              >
                View Dashboard
              </button>
            )}
            <button
              onClick={() => navigate("/")}
              className="flex-1 px-6 py-3 bg-[#222222] text-white hover:bg-[#333333] transition-colors rounded-full"
            >
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F0E1] py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <Link to="/rooftop-bar" className="inline-flex items-center space-x-2 text-[#222222] hover:text-[#D4AF37] mb-8 transition-colors">
          <ArrowLeft size={20} />
          <span>Back to Rooftop Bar</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
        >
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-serif">Reserve Rooftop Bar</h1>
            {cart.length > 0 && (
              <div className="relative p-3 bg-[#D4AF37] rounded-full">
                <ShoppingBag size={24} className="text-black" />
                <span className="absolute -top-1 -right-1 w-6 h-6 bg-black text-white rounded-full text-xs flex items-center justify-center">
                  {cart.length}
                </span>
              </div>
            )}
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-12">
            {["Details", "Drinks", "Confirm"].map((label, index) => {
              const stepNum = index + 1;
              return (
                <div key={label} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                      stepNum <= step ? "bg-[#D4AF37] text-black" : "bg-gray-200 text-gray-500"
                    }`}>
                      {stepNum}
                    </div>
                    <span className="text-xs mt-2 hidden md:block">{label}</span>
                  </div>
                  {index < 2 && (
                    <div className={`flex-1 h-1 mx-2 transition-colors ${
                      stepNum < step ? "bg-[#D4AF37]" : "bg-gray-200"
                    }`}></div>
                  )}
                </div>
              );
            })}
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Reservation Details */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-serif mb-6">Reservation Details</h2>

                {/* Seating Type Selection */}
                <div>
                  <label className="block mb-3">Seating Type</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setSeatingType("regular")}
                      className={`p-6 rounded-2xl border-2 transition-all text-left ${
                        seatingType === "regular"
                          ? "border-[#D4AF37] bg-[#D4AF37]/5"
                          : "border-[#D9D9D9] hover:border-[#D4AF37]/50"
                      }`}
                    >
                      <h3 className="font-medium mb-2">Regular Seating</h3>
                      <p className="text-sm text-[#222222]/70 mb-2">Premium rooftop experience with stunning views</p>
                      <p className="text-[#D4AF37] font-medium">No seating charge</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSeatingType("vip")}
                      className={`p-6 rounded-2xl border-2 transition-all text-left relative overflow-hidden ${
                        seatingType === "vip"
                          ? "border-[#D4AF37] bg-[#D4AF37]/5"
                          : "border-[#D9D9D9] hover:border-[#D4AF37]/50"
                      }`}
                    >
                      <Sparkles className="absolute top-2 right-2 text-[#D4AF37]" size={20} />
                      <h3 className="font-medium mb-2">VIP Seating</h3>
                      <p className="text-sm text-[#222222]/70 mb-2">Exclusive private table with premium service</p>
                      <p className="text-[#D4AF37] font-medium">KES 5,000 seating charge</p>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2 flex items-center space-x-2">
                      <Calendar size={18} className="text-[#D4AF37]" />
                      <span>Date</span>
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 flex items-center space-x-2">
                      <Clock size={18} className="text-[#D4AF37]" />
                      <span>Time</span>
                    </label>
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 flex items-center space-x-2">
                    <Users size={18} className="text-[#D4AF37]" />
                    <span>Number of Guests</span>
                  </label>
                  <input
                    type="number"
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    required
                    min="1"
                    max={seatingType === "vip" ? "10" : "20"}
                    className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>
              </motion.div>
            )}

            {/* Step 2: Drinks Selection */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2 className="text-2xl font-serif mb-6">Pre-order Drinks (Optional)</h2>
                <p className="text-sm text-[#222222]/70 mb-6">
                  Select drinks from our extensive menu. You can also order at the bar.
                </p>

                {/* Search */}
                <div className="mb-6 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#222222]/40" size={20} />
                  <input
                    type="text"
                    placeholder="Search drinks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>

                {/* Category Filter */}
                <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                  {drinkCategories.map(category => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                        selectedCategory === category
                          ? "bg-[#D4AF37] text-black"
                          : "bg-[#F5F0E1] hover:bg-[#D4AF37]/20"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* Drinks Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6 max-h-[600px] overflow-y-auto pr-2">
                  {filteredMenu.map(item => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-[#F5F0E1] rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <div className="relative h-40">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                        {item.isPopular && (
                          <span className="absolute top-2 right-2 px-2 py-1 bg-[#D4AF37] text-black text-xs rounded-full">
                            Popular
                          </span>
                        )}
                        {item.alcoholContent && item.alcoholContent !== "0%" && (
                          <span className="absolute top-2 left-2 px-2 py-1 bg-black/70 text-white text-xs rounded-full">
                            {item.alcoholContent}
                          </span>
                        )}
                      </div>
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-medium text-sm">{item.name}</h3>
                          <span className="text-[#D4AF37] font-medium whitespace-nowrap ml-2 text-sm">
                            KES {item.price}
                          </span>
                        </div>
                        <p className="text-xs text-[#222222]/70 mb-3 line-clamp-2">{item.description}</p>
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          className="w-full py-2 bg-[#D4AF37] hover:bg-[#c49d2f] text-black rounded-xl transition-colors text-sm flex items-center justify-center space-x-1"
                        >
                          <Plus size={16} />
                          <span>Add</span>
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Cart Summary */}
                {cart.length > 0 && (
                  <div className="bg-[#F5F0E1] rounded-2xl p-6">
                    <h3 className="font-medium mb-4">Your Selection ({cart.length} items)</h3>
                    <div className="space-y-3 max-h-40 overflow-y-auto">
                      {cart.map(item => (
                        <div key={item.id} className="flex items-center justify-between">
                          <div className="flex-1">
                            <span className="text-sm">{item.name}</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1 hover:bg-white rounded"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="text-sm w-8 text-center">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1 hover:bg-white rounded"
                            >
                              <Plus size={14} />
                            </button>
                            <span className="text-sm w-20 text-right">KES {(item.price * item.quantity).toLocaleString()}</span>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              className="p-1 hover:bg-red-100 rounded text-red-600"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-2 pt-4 border-t border-[#222222]/10 mt-4">
                      <div className="flex justify-between text-sm">
                        <span>Drinks Subtotal:</span>
                        <span>KES {cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString()}</span>
                      </div>
                      {seatingType === "vip" && (
                        <div className="flex justify-between text-sm">
                          <span>VIP Seating:</span>
                          <span>KES 5,000</span>
                        </div>
                      )}
                      <div className="flex justify-between items-center pt-2 border-t border-[#222222]/10">
                        <span className="font-medium">Total:</span>
                        <span className="text-xl font-medium text-[#D4AF37]">KES {calculateTotal().toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 3: Guest Info & Confirmation */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-serif mb-6">Contact Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2 flex items-center space-x-2">
                      <User size={18} className="text-[#D4AF37]" />
                      <span>First Name</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      placeholder="John"
                      className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block mb-2">
                      <span>Last Name</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      placeholder="Doe"
                      className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 flex items-center space-x-2">
                    <Mail size={18} className="text-[#D4AF37]" />
                    <span>Email</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block mb-2 flex items-center space-x-2">
                    <Phone size={18} className="text-[#D4AF37]" />
                    <span>Phone</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="+254 XXX XXX XXX"
                    className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block mb-2">Special Requests (Optional)</label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Any special requirements or preferences..."
                    className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>

                <div className="bg-[#F5F0E1] rounded-2xl p-6 mt-6">
                  <h3 className="font-medium mb-4">Reservation Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#222222]/70">Date & Time:</span>
                      <span>{formData.date} at {formData.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#222222]/70">Guests:</span>
                      <span>{formData.guests}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#222222]/70">Seating:</span>
                      <span className="capitalize">{seatingType}</span>
                    </div>
                    {cart.length > 0 && (
                      <>
                        <div className="flex justify-between pt-2 border-t border-[#222222]/10">
                          <span className="text-[#222222]/70">Pre-ordered Drinks:</span>
                          <span>{cart.length}</span>
                        </div>
                        <div className="flex justify-between font-medium">
                          <span>Total:</span>
                          <span className="text-[#D4AF37]">KES {calculateTotal().toLocaleString()}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 bg-gray-200 hover:bg-gray-300 transition-colors rounded-full"
                >
                  Previous
                </button>
              )}
              <button
                type="submit"
                className="ml-auto px-8 py-3 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full shadow-lg"
              >
                {step < 3 ? "Continue" : "Confirm Reservation"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
