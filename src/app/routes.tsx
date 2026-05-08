import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { HomePage } from "./pages/HomePage";
import { RoomsPage } from "./pages/RoomsPage";
import { RestaurantPage } from "./pages/RestaurantPage";
import { RestaurantBookingPage } from "./pages/RestaurantBookingPage";
import { RooftopLoungePage } from "./pages/RooftopLoungePage";
import { ServicesPage } from "./pages/ServicesPage";
import { EventsPage } from "./pages/EventsPage";
import { ContactPage } from "./pages/ContactPage";
import { BookingPage } from "./pages/BookingPage";
import { DashboardPage } from "./pages/DashboardPage";
import { LoginPage } from "./pages/LoginPage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { LoyaltyProgramPage } from "./pages/LoyaltyProgramPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { AuthProvider } from "./contexts/AuthContext";
import { NotificationProvider } from "./contexts/NotificationContext";
import { BookingDataProvider } from "./contexts/BookingDataContext";
import { CommentsProvider } from "./contexts/CommentsContext";
import { ProtectedRoute } from "./components/ProtectedRoute";

function ProtectedDashboard() {
  return (
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  );
}

function ProtectedNotifications() {
  return (
    <ProtectedRoute>
      <NotificationsPage />
    </ProtectedRoute>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthProvider>
        <NotificationProvider>
          <BookingDataProvider>
            <CommentsProvider>
              <RootLayout />
            </CommentsProvider>
          </BookingDataProvider>
        </NotificationProvider>
      </AuthProvider>
    ),
    children: [
      { index: true, Component: HomePage },
      { path: "rooms", Component: RoomsPage },
      { path: "restaurant", Component: RestaurantPage },
      { path: "booking/restaurant", Component: RestaurantBookingPage },
      { path: "rooftop-lounge", Component: RooftopLoungePage },
      { path: "services", Component: ServicesPage },
      { path: "events", Component: EventsPage },
      { path: "contact", Component: ContactPage },
      { path: "booking", Component: BookingPage },
      { path: "login", Component: LoginPage },
      { path: "dashboard", Component: ProtectedDashboard },
      { path: "notifications", Component: ProtectedNotifications },
      { path: "loyalty", Component: LoyaltyProgramPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
