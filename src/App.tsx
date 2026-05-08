import React, { useState } from "react";
import { LoginPage } from "./pages/LoginPage";
import { CatalogPage } from "./pages/CatalogPage";
import { BookingPage } from "./pages/BookingPage";
import { ConfirmationPage } from "./pages/ConfirmationPage";
import type { ICourse, IUserProfile, IBooking } from "./types";

type Page = "login" | "catalog" | "booking" | "confirmation";

export const App: React.FC = () => {
  const [page, setPage] = useState<Page>("login");
  const [user, setUser] = useState<IUserProfile | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<ICourse | null>(null);
  const [lastBooking, setLastBooking] = useState<IBooking | null>(null);

  const handleLogin = (profile: IUserProfile) => {
    setUser(profile);
    setPage("catalog");
  };

  const handleSelectCourse = (course: ICourse) => {
    setSelectedCourse(course);
    setPage("booking");
  };

  const handleBookingComplete = (booking: IBooking) => {
    setLastBooking(booking);
    setPage("confirmation");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      {page === "login" && <LoginPage onLogin={handleLogin} />}
      {page === "catalog" && user && (
        <CatalogPage user={user} onSelect={handleSelectCourse} onLogout={() => { setUser(null); setPage("login"); }} />
      )}
      {page === "booking" && user && selectedCourse && (
        <BookingPage
          course={selectedCourse}
          user={user}
          onBack={() => setPage("catalog")}
          onComplete={handleBookingComplete}
        />
      )}
      {page === "confirmation" && lastBooking && selectedCourse && (
        <ConfirmationPage
          booking={lastBooking}
          course={selectedCourse}
          onBackToCatalog={() => setPage("catalog")}
        />
      )}
    </div>
  );
};
