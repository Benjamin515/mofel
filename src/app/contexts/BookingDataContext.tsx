import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from "react";

export interface RoomBooking {
  id: string;
  type: "room";
  roomType: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  specialRequests?: string;
  timestamp: string;
  status: "confirmed" | "pending" | "cancelled";
  totalPrice?: number;
}

export interface RestaurantReservation {
  id: string;
  type: "restaurant";
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  timestamp: string;
  status: "confirmed" | "pending" | "cancelled";
}

export interface ServiceBooking {
  id: string;
  type: "service";
  serviceName: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  specialRequests?: string;
  timestamp: string;
  status: "confirmed" | "pending" | "cancelled";
}

export interface BarReservation {
  id: string;
  type: "bar";
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  timestamp: string;
  status: "confirmed" | "pending" | "cancelled";
}

export type Booking = RoomBooking | RestaurantReservation | ServiceBooking | BarReservation;

interface BookingDataContextType {
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, "id" | "timestamp" | "status">) => Booking;
  updateBookingStatus: (id: string, status: "confirmed" | "pending" | "cancelled") => void;
  getBookingById: (id: string) => Booking | undefined;
  getUserBookings: (email: string) => Booking[];
}

const BookingDataContext = createContext<BookingDataContextType | undefined>(undefined);

const STORAGE_KEY = "mofel_bookings";

export function BookingDataProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Load bookings from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setBookings(parsed);
      } catch (error) {
        console.error("Failed to parse bookings:", error);
      }
    }
  }, []);

  // Save to localStorage whenever bookings change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = useCallback((booking: Omit<Booking, "id" | "timestamp" | "status">): Booking => {
    const newBooking: Booking = {
      ...booking,
      id: `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      status: "confirmed",
    } as Booking;

    setBookings(prev => [newBooking, ...prev]);
    return newBooking;
  }, []);

  const updateBookingStatus = useCallback((id: string, status: "confirmed" | "pending" | "cancelled") => {
    setBookings(prev =>
      prev.map(booking =>
        booking.id === id ? { ...booking, status } : booking
      )
    );
  }, []);

  const getBookingById = useCallback((id: string) => {
    return bookings.find(b => b.id === id);
  }, [bookings]);

  const getUserBookings = useCallback((email: string) => {
    return bookings.filter(b => b.email.toLowerCase() === email.toLowerCase());
  }, [bookings]);

  return (
    <BookingDataContext.Provider
      value={{
        bookings,
        addBooking,
        updateBookingStatus,
        getBookingById,
        getUserBookings,
      }}
    >
      {children}
    </BookingDataContext.Provider>
  );
}

export function useBookingData() {
  const context = useContext(BookingDataContext);
  if (context === undefined) {
    throw new Error("useBookingData must be used within a BookingDataProvider");
  }
  return context;
}
