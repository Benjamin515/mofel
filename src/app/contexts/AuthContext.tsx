import { createContext, useContext, useState, ReactNode, useEffect } from "react";

interface User {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  loyaltyPoints: number;
  tier: string;
  memberSince: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  redeemPoints: (points: number) => boolean;
  addPoints: (points: number) => void;
  demoCredentials: { email: string; password: string };
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo user credentials for testing
const DEMO_EMAIL = "demo@mofelhotel.com";
const DEMO_PASSWORD = "demo123";

const DEMO_USER: User = {
  firstName: "John",
  lastName: "Doe",
  email: DEMO_EMAIL,
  phone: "+1 (555) 123-4567",
  loyaltyPoints: 1250,
  tier: "Gold",
  memberSince: "January 2024"
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("mofel_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Check demo credentials
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      setUser(DEMO_USER);
      setIsAuthenticated(true);
      localStorage.setItem("mofel_user", JSON.stringify(DEMO_USER));
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("mofel_user");
  };

  const redeemPoints = (points: number): boolean => {
    if (!user || user.loyaltyPoints < points) {
      return false;
    }

    const updatedUser = {
      ...user,
      loyaltyPoints: user.loyaltyPoints - points
    };

    setUser(updatedUser);
    localStorage.setItem("mofel_user", JSON.stringify(updatedUser));
    return true;
  };

  const addPoints = (points: number) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      loyaltyPoints: user.loyaltyPoints + points
    };

    setUser(updatedUser);
    localStorage.setItem("mofel_user", JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        logout,
        redeemPoints,
        addPoints,
        demoCredentials: { email: DEMO_EMAIL, password: DEMO_PASSWORD }
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
