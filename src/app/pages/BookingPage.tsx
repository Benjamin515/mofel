import { Link, useLocation } from "react-router";
import { motion } from "motion/react";
import { Calendar, Users, Clock, User, Mail, Phone, CreditCard, Check, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useAuth } from "../contexts/AuthContext";
import { useBookingData } from "../contexts/BookingDataContext";
import { useNotifications } from "../contexts/NotificationContext";
import { toast } from "sonner";

type BookingType = "room" | "restaurant" | "rooftop" | "nightclub" | "service";

interface BookingState {
  type?: BookingType;
  itemId?: number;
  itemName?: string;
  price?: number;
}

export function BookingPage() {
  const location = useLocation();
  const bookingState = location.state as BookingState | null;
  const { user, isAuthenticated, addPoints } = useAuth();
  const { addBooking } = useBookingData();
  const { addNotification } = useNotifications();

  // Determine booking type and set appropriate defaults
  const bookingType = bookingState?.type || "room";

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Generic fields
    bookingType: bookingType,
    itemName: bookingState?.itemName || "",
    date: "",
    time: "",
    guests: 1,

    // Room-specific fields
    roomType: bookingType === "room" ? bookingState?.itemName || "" : "",
    checkIn: "",
    checkOut: "",

    // Contact fields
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Save booking
      const booking = addBooking({
        type: bookingType as any,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        ...(bookingType === "room" ? {
          roomType: formData.roomType,
          checkIn: formData.checkIn,
          checkOut: formData.checkOut,
          guests: formData.guests,
          specialRequests: formData.specialRequests,
          totalPrice: calculateTotal(),
        } : bookingType === "restaurant" ? {
          date: formData.date,
          time: formData.time,
          guests: formData.guests,
          specialRequests: formData.specialRequests,
        } : bookingType === "service" ? {
          serviceName: formData.itemName,
          date: formData.date,
          time: formData.time,
          specialRequests: formData.specialRequests,
        } : {
          date: formData.date,
          time: formData.time || "",
          guests: formData.guests,
          specialRequests: formData.specialRequests,
        }),
      });

      // Add notification
      const notificationTitle = bookingType === "room" ? "Room Booked!" :
                                bookingType === "restaurant" ? "Table Reserved!" :
                                bookingType === "service" ? "Service Booked!" :
                                "Reservation Confirmed!";

      const notificationMessage = bookingType === "room"
        ? `Your ${formData.roomType} is confirmed from ${formData.checkIn} to ${formData.checkOut}`
        : bookingType === "restaurant"
        ? `Your table for ${formData.guests} is reserved on ${formData.date} at ${formData.time}`
        : bookingType === "service"
        ? `Your ${formData.itemName} is scheduled for ${formData.date} at ${formData.time}`
        : `Your reservation is confirmed for ${formData.date}`;

      addNotification({
        type: "booking",
        title: notificationTitle,
        message: notificationMessage,
        data: {
          bookingId: booking.id,
          reservationType: bookingType,
        },
      });

      // Award loyalty points if user is logged in
      if (isAuthenticated && user) {
        const points = bookingType === "room" ? 100 : 50;
        addPoints(points);
        addNotification({
          type: "loyalty",
          title: "Loyalty Points Earned!",
          message: `You've earned ${points} points for your booking. Keep booking to unlock more rewards!`,
          data: {
            pointsEarned: points,
          },
        });
      }

      toast.success("Booking confirmed! A confirmation email has been sent.");
      setBookingConfirmed(true);
    }
  };

  const roomOptions = [
    { name: "Standard Room", price: 5000 },
    { name: "Deluxe Suite", price: 8500 },
    { name: "Executive Suite", price: 15000 }
  ];

  const calculateTotal = () => {
    if (bookingType === "room") {
      const room = roomOptions.find(r => r.name === formData.roomType);
      if (!room || !formData.checkIn || !formData.checkOut) return 0;

      const nights = Math.ceil(
        (new Date(formData.checkOut).getTime() - new Date(formData.checkIn).getTime()) / (1000 * 60 * 60 * 24)
      );
      return Math.max(nights, 0) * room.price;
    }
    // Other booking types don't have a pre-calculated total
    return 0;
  };

  const getBookingTitle = () => {
    switch (bookingType) {
      case "room": return "Book Your Stay";
      case "restaurant": return "Reserve a Table";
      case "rooftop": return "Reserve Rooftop Bar";
      case "nightclub": return "Reserve Nightclub Entry";
      case "service": return "Book Service";
      default: return "Make a Reservation";
    }
  };

  const getBackLink = () => {
    switch (bookingType) {
      case "room": return "/rooms";
      case "restaurant": return "/restaurant";
      case "rooftop": return "/rooftop-bar";
      case "nightclub": return "/nightclub";
      case "service": return "/services";
      default: return "/";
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
          <h1 className="text-4xl font-serif mb-4">Booking Confirmed!</h1>
          <p className="text-lg text-[#222222]/70 mb-6">
            Thank you for choosing Mofel Hotel. Your booking has been confirmed and a confirmation email has been sent to {formData.email}.
          </p>
          <div className="bg-[#F5F0E1] rounded-2xl p-6 mb-8 text-left">
            <h3 className="font-medium mb-4">Booking Summary</h3>
            <div className="space-y-2 text-sm">
              {bookingType === "room" && (
                <>
                  <div className="flex justify-between">
                    <span className="text-[#222222]/70">Room:</span>
                    <span>{formData.roomType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#222222]/70">Check-in:</span>
                    <span>{formData.checkIn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#222222]/70">Check-out:</span>
                    <span>{formData.checkOut}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#222222]/70">Guests:</span>
                    <span>{formData.guests}</span>
                  </div>
                  <div className="flex justify-between font-medium pt-2 border-t border-[#222222]/10">
                    <span>Total:</span>
                    <span className="text-[#D4AF37]">KES {calculateTotal().toLocaleString()}</span>
                  </div>
                </>
              )}
              {(bookingType === "restaurant" || bookingType === "rooftop") && (
                <>
                  <div className="flex justify-between">
                    <span className="text-[#222222]/70">Reservation:</span>
                    <span>{formData.itemName || (bookingType === "restaurant" ? "Table" : "Rooftop Bar")}</span>
                  </div>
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
                    <span>{formData.guests}</span>
                  </div>
                </>
              )}
              {bookingType === "nightclub" && (
                <>
                  <div className="flex justify-between">
                    <span className="text-[#222222]/70">Event:</span>
                    <span>Nightclub Entry</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#222222]/70">Date:</span>
                    <span>{formData.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#222222]/70">Party Size:</span>
                    <span>{formData.guests}</span>
                  </div>
                </>
              )}
              {bookingType === "service" && (
                <>
                  <div className="flex justify-between">
                    <span className="text-[#222222]/70">Service:</span>
                    <span>{formData.itemName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#222222]/70">Date:</span>
                    <span>{formData.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#222222]/70">Time:</span>
                    <span>{formData.time}</span>
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/dashboard" className="flex-1 px-6 py-3 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full">
              View Dashboard
            </Link>
            <Link to="/" className="flex-1 px-6 py-3 bg-[#222222] text-white hover:bg-[#333333] transition-colors rounded-full">
              Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F0E1] py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link to={getBackLink()} className="inline-flex items-center space-x-2 text-[#222222] hover:text-[#D4AF37] mb-8 transition-colors">
          <ArrowLeft size={20} />
          <span>Back</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
        >
          <h1 className="text-4xl font-serif mb-8">{getBookingTitle()}</h1>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                  s <= step ? "bg-[#D4AF37] text-black" : "bg-gray-200 text-gray-500"
                }`}>
                  {s}
                </div>
                {s < 3 && (
                  <div className={`flex-1 h-1 mx-2 transition-colors ${
                    s < step ? "bg-[#D4AF37]" : "bg-gray-200"
                  }`}></div>
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Service Details & Dates */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-serif mb-6">
                  {bookingType === "room" ? "Select Room & Dates" : "Reservation Details"}
                </h2>

                {bookingType === "room" && (
                  <>
                    <div>
                      <label className="block mb-2">Room Type</label>
                      <select
                        name="roomType"
                        value={formData.roomType}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                      >
                        <option value="">Select a room</option>
                        {roomOptions.map((room) => (
                          <option key={room.name} value={room.name}>
                            {room.name} - KES {room.price.toLocaleString()}/night
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block mb-2">Check-in Date</label>
                        <input
                          type="date"
                          name="checkIn"
                          value={formData.checkIn}
                          onChange={handleInputChange}
                          required
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                      </div>
                      <div>
                        <label className="block mb-2">Check-out Date</label>
                        <input
                          type="date"
                          name="checkOut"
                          value={formData.checkOut}
                          onChange={handleInputChange}
                          required
                          min={formData.checkIn || new Date().toISOString().split('T')[0]}
                          className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block mb-2">Number of Guests</label>
                      <input
                        type="number"
                        name="guests"
                        value={formData.guests}
                        onChange={handleInputChange}
                        required
                        min="1"
                        max="4"
                        className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                      />
                    </div>
                  </>
                )}

                {(bookingType === "restaurant" || bookingType === "rooftop" || bookingType === "nightclub" || bookingType === "service") && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block mb-2">Date</label>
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
                      {bookingType !== "nightclub" && (
                        <div>
                          <label className="block mb-2">Time</label>
                          <input
                            type="time"
                            name="time"
                            value={formData.time}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                          />
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block mb-2">
                        {bookingType === "service" ? "Number of People (if applicable)" : "Party Size"}
                      </label>
                      <input
                        type="number"
                        name="guests"
                        value={formData.guests}
                        onChange={handleInputChange}
                        required
                        min="1"
                        max="20"
                        className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                      />
                    </div>
                  </>
                )}
              </motion.div>
            )}

            {/* Step 2: Guest Details */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-serif mb-6">Guest Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2">First Name</label>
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
                    <label className="block mb-2">Last Name</label>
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
                  <label className="block mb-2">Email Address</label>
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
                  <label className="block mb-2">Phone Number</label>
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
                    rows={4}
                    placeholder="Any special requirements or requests..."
                    className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>
              </motion.div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-serif mb-6">Payment Method</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { value: "mpesa", label: "M-Pesa" },
                    { value: "card", label: "Credit/Debit Card" },
                    { value: "bank", label: "Bank Transfer" },
                    { value: "cash", label: "Pay at Hotel" }
                  ].map((method) => (
                    <label
                      key={method.value}
                      className={`flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.paymentMethod === method.value
                          ? "border-[#D4AF37] bg-[#D4AF37]/5"
                          : "border-[#D9D9D9] hover:border-[#D4AF37]/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.value}
                        checked={formData.paymentMethod === method.value}
                        onChange={handleInputChange}
                        className="text-[#D4AF37]"
                      />
                      <span>{method.label}</span>
                    </label>
                  ))}
                </div>

                <div className="bg-[#F5F0E1] rounded-2xl p-6 mt-8">
                  <h3 className="font-medium mb-4">Booking Summary</h3>
                  <div className="space-y-2 text-sm">
                    {bookingType === "room" && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-[#222222]/70">Room:</span>
                          <span>{formData.roomType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#222222]/70">Check-in:</span>
                          <span>{formData.checkIn}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#222222]/70">Check-out:</span>
                          <span>{formData.checkOut}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#222222]/70">Guests:</span>
                          <span>{formData.guests}</span>
                        </div>
                        <div className="flex justify-between text-lg font-medium pt-4 border-t border-[#222222]/10">
                          <span>Total Amount:</span>
                          <span className="text-[#D4AF37]">KES {calculateTotal().toLocaleString()}</span>
                        </div>
                      </>
                    )}
                    {(bookingType === "restaurant" || bookingType === "rooftop") && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-[#222222]/70">Reservation:</span>
                          <span>{formData.itemName || (bookingType === "restaurant" ? "Table" : "Rooftop Bar")}</span>
                        </div>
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
                          <span>{formData.guests}</span>
                        </div>
                      </>
                    )}
                    {bookingType === "nightclub" && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-[#222222]/70">Event:</span>
                          <span>Nightclub Entry</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#222222]/70">Date:</span>
                          <span>{formData.date}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#222222]/70">Party Size:</span>
                          <span>{formData.guests}</span>
                        </div>
                      </>
                    )}
                    {bookingType === "service" && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-[#222222]/70">Service:</span>
                          <span>{formData.itemName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#222222]/70">Date:</span>
                          <span>{formData.date}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#222222]/70">Time:</span>
                          <span>{formData.time}</span>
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
                {step < 3 ? "Continue" : "Confirm Booking"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
