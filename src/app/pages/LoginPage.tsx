import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";
import { Mail, Lock, AlertCircle, Info } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import logoImage from "figma:asset/79b6a382bb94aae20bd2a8bc584161504678b650.png";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, demoCredentials } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as { from?: string })?.from || "/dashboard";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const success = await login(email, password);

    setLoading(false);

    if (success) {
      navigate(from, { replace: true });
    } else {
      setError("Invalid email or password. Please try the demo credentials below.");
    }
  };

  const handleDemoLogin = () => {
    setEmail(demoCredentials.email);
    setPassword(demoCredentials.password);
  };

  return (
    <div className="min-h-screen bg-[#F5F0E1] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <img
            src={logoImage}
            alt="Mofel Hotel"
            className="h-16 w-auto object-contain mx-auto mb-6"
          />
          <h1 className="text-3xl font-serif mb-2">Welcome Back</h1>
          <p className="text-[#222222]/70">Sign in to access your dashboard</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Demo Credentials Info */}
          <div className="bg-[#D4AF37]/10 border border-[#D4AF37] rounded-xl p-4 mb-6">
            <div className="flex items-start space-x-3">
              <Info size={20} className="text-[#D4AF37] flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-[#222222] mb-1">Demo Access Available</p>
                <p className="text-[#222222]/70 mb-2">Use these credentials to test the system:</p>
                <div className="space-y-1 text-xs font-mono bg-white/50 p-2 rounded">
                  <p><strong>Email:</strong> {demoCredentials.email}</p>
                  <p><strong>Password:</strong> {demoCredentials.password}</p>
                </div>
                <button
                  type="button"
                  onClick={handleDemoLogin}
                  className="mt-2 text-xs text-[#D4AF37] hover:text-[#c49d2f] underline"
                >
                  Click to auto-fill
                </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-start space-x-3">
              <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#222222]/40" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-[#D9D9D9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#222222]/40" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-[#D9D9D9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#D4AF37] text-black font-medium rounded-xl hover:bg-[#c49d2f] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm">
            <p className="text-[#222222]/70">
              Don't have an account?{" "}
              <Link to="/booking" className="text-[#D4AF37] hover:text-[#c49d2f]">
                Book a stay
              </Link>
            </p>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-sm text-[#222222]/70 hover:text-[#222222]">
            ← Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
