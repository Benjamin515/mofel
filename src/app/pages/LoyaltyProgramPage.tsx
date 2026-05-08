import { motion } from "motion/react";
import { Link } from "react-router";
import { Gift, Star, Crown, Trophy, TrendingUp, Award, Check, Sparkles, Calendar, Users } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "sonner";

export function LoyaltyProgramPage() {
  const { isAuthenticated, user, redeemPoints } = useAuth();

  const handleRedeem = (rewardName: string, points: number) => {
    const success = redeemPoints(points);
    if (success) {
      toast.success(`🎉 Congratulations! You've redeemed ${rewardName}`, {
        description: `${points} points have been deducted from your account.`
      });
    } else {
      toast.error("Unable to redeem reward", {
        description: "You don't have enough points for this reward."
      });
    }
  };

  const tiers = [
    {
      name: "Bronze",
      icon: Award,
      color: "#CD7F32",
      pointsRequired: 0,
      benefits: [
        "Earn 1 point per KES 100 spent",
        "Birthday bonus: 50 points",
        "Exclusive member newsletter",
        "Early access to event tickets"
      ]
    },
    {
      name: "Silver",
      icon: Star,
      color: "#C0C0C0",
      pointsRequired: 500,
      benefits: [
        "Earn 1.5 points per KES 100 spent",
        "Birthday bonus: 100 points",
        "10% discount on food & beverages",
        "Priority restaurant reservations",
        "Complimentary room upgrade (subject to availability)"
      ]
    },
    {
      name: "Gold",
      icon: Trophy,
      color: "#D4AF37",
      pointsRequired: 1000,
      benefits: [
        "Earn 2 points per KES 100 spent",
        "Birthday bonus: 200 points + free meal",
        "15% discount on food & beverages",
        "Complimentary valet parking",
        "Free room upgrade (subject to availability)",
        "Access to VIP lounge",
        "Late checkout until 2PM"
      ],
      featured: true
    },
    {
      name: "Platinum",
      icon: Crown,
      color: "#E5E4E2",
      pointsRequired: 2500,
      benefits: [
        "Earn 3 points per KES 100 spent",
        "Birthday bonus: 500 points + premium experience",
        "20% discount on all services",
        "Guaranteed room upgrade",
        "Complimentary valet parking",
        "Personal concierge service",
        "Exclusive platinum member events",
        "Free birthday celebration package"
      ]
    }
  ];

  const rewards = [
    {
      name: "Free Night Stay",
      points: 1000,
      category: "Accommodation",
      image: "https://images.unsplash.com/photo-1631049035182-249067d7618e?w=400",
      description: "One complimentary night in a Standard Room"
    },
    {
      name: "Rooftop Dinner for Two",
      points: 500,
      category: "Dining",
      image: "https://images.unsplash.com/photo-1761095596849-608b6a337c36?w=400",
      description: "Three-course meal at our rooftop restaurant"
    },
    {
      name: "Spa Day Package",
      points: 350,
      category: "Services",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400",
      description: "Full day access to pool and salon services"
    },
    {
      name: "VIP Nightclub Entry",
      points: 200,
      category: "Entertainment",
      image: "https://images.unsplash.com/photo-1625612446042-afd3fe024131?w=400",
      description: "VIP table reservation with bottle service"
    },
    {
      name: "Complimentary Breakfast",
      points: 100,
      category: "Dining",
      image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400",
      description: "Full breakfast buffet for two"
    },
    {
      name: "Room Upgrade Voucher",
      points: 300,
      category: "Accommodation",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400",
      description: "Upgrade to next room category"
    }
  ];

  const howItWorks = [
    {
      step: 1,
      title: "Join for Free",
      description: "Sign up for your free Mofel Rewards account and start earning points immediately",
      icon: Users
    },
    {
      step: 2,
      title: "Earn Points",
      description: "Collect points with every booking, dining experience, and service you enjoy",
      icon: TrendingUp
    },
    {
      step: 3,
      title: "Unlock Tiers",
      description: "Progress through Bronze, Silver, Gold, and Platinum tiers for exclusive benefits",
      icon: Star
    },
    {
      step: 4,
      title: "Redeem Rewards",
      description: "Use your points for free stays, dining experiences, upgrades, and more",
      icon: Gift
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1549294413-26f195200c16?w=1920"
            alt="Loyalty Program"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#D4AF37] text-black rounded-full mb-6">
              <Sparkles size={20} />
              <span className="font-medium">REWARDS PROGRAM</span>
            </div>
            <h1 className="text-5xl md:text-6xl mb-4 font-serif">
              Mofel <span className="text-[#D4AF37]">Rewards</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Experience more, earn more, and unlock exclusive benefits with every stay
            </p>
            {isAuthenticated ? (
              <div className="inline-flex items-center space-x-4 px-8 py-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                <div className="text-left">
                  <p className="text-sm text-gray-300">Your Points</p>
                  <p className="text-3xl font-serif text-[#D4AF37]">{user?.loyaltyPoints || 0}</p>
                </div>
                <div className="w-px h-12 bg-white/20"></div>
                <div className="text-left">
                  <p className="text-sm text-gray-300">Tier Status</p>
                  <p className="text-xl font-medium">{user?.tier || "Bronze"}</p>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full shadow-lg"
              >
                <span>Join Rewards Program</span>
              </Link>
            )}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-serif mb-4">
              How It <span className="text-[#D4AF37]">Works</span>
            </h2>
            <p className="text-lg text-[#222222]/70">Simple steps to start earning rewards</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative inline-block mb-6">
                  <div className="w-20 h-20 bg-[#D4AF37] rounded-full flex items-center justify-center">
                    <item.icon size={32} className="text-black" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-medium">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-medium mb-3">{item.title}</h3>
                <p className="text-sm text-[#222222]/70">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Tiers */}
      <section className="py-20 bg-[#F5F0E1]">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-serif mb-4">
              Membership <span className="text-[#D4AF37]">Tiers</span>
            </h2>
            <p className="text-lg text-[#222222]/70">Unlock exclusive benefits as you progress</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-3xl p-8 shadow-lg transition-all hover:shadow-2xl ${
                  tier.featured ? "lg:scale-105 border-2 border-[#D4AF37]" : ""
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1 bg-[#D4AF37] text-black text-xs font-medium rounded-full">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: `${tier.color}20` }}
                  >
                    <tier.icon size={32} style={{ color: tier.color }} />
                  </div>
                  <h3 className="text-2xl font-serif mb-2" style={{ color: tier.color }}>
                    {tier.name}
                  </h3>
                  <p className="text-sm text-[#222222]/70">
                    {tier.pointsRequired === 0
                      ? "Free to join"
                      : `${tier.pointsRequired}+ points`}
                  </p>
                </div>

                <ul className="space-y-3">
                  {tier.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start space-x-2 text-sm">
                      <Check size={16} className="text-[#D4AF37] flex-shrink-0 mt-0.5" />
                      <span className="text-[#222222]/80">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Redeem Rewards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-serif mb-4">
              Redeem Your <span className="text-[#D4AF37]">Points</span>
            </h2>
            <p className="text-lg text-[#222222]/70">Choose from our exclusive rewards catalog</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rewards.map((reward, index) => (
              <motion.div
                key={reward.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#F5F0E1] rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-48">
                  <ImageWithFallback
                    src={reward.image}
                    alt={reward.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-black/80 text-white text-xs rounded-full backdrop-blur-sm">
                      {reward.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-medium mb-2">{reward.name}</h3>
                  <p className="text-sm text-[#222222]/70 mb-4">{reward.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Gift size={18} className="text-[#D4AF37]" />
                      <span className="text-lg font-medium text-[#D4AF37]">
                        {reward.points} pts
                      </span>
                    </div>
                    {isAuthenticated && (
                      <button
                        onClick={() => handleRedeem(reward.name, reward.points)}
                        className={`px-4 py-2 rounded-full text-sm transition-colors ${
                          (user?.loyaltyPoints || 0) >= reward.points
                            ? "bg-[#D4AF37] text-black hover:bg-[#c49d2f]"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                        disabled={(user?.loyaltyPoints || 0) < reward.points}
                      >
                        Redeem
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#222222] to-[#2a2a2a] text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Sparkles size={48} className="text-[#D4AF37] mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif mb-6">
              Start Earning Rewards <span className="text-[#D4AF37]">Today</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              {isAuthenticated
                ? "Book your next stay and continue earning exclusive benefits"
                : "Join Mofel Rewards and unlock a world of exclusive benefits and privileges"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!isAuthenticated && (
                <Link
                  to="/login"
                  className="px-8 py-4 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full shadow-lg"
                >
                  Join Now - It's Free
                </Link>
              )}
              <Link
                to="/booking"
                className={`px-8 py-4 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors rounded-full ${
                  isAuthenticated ? "bg-[#D4AF37] text-black" : ""
                }`}
              >
                {isAuthenticated ? "Book Your Stay" : "Learn More"}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
