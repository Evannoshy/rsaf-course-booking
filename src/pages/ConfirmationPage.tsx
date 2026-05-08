import React from "react";
import type { ICourse, IBooking } from "../types";

interface Props {
  booking: IBooking;
  course: ICourse;
  onBackToCatalog: () => void;
}

export const ConfirmationPage: React.FC<Props> = ({ booking, course, onBackToCatalog }) => {
  return (
    <div>
      <header style={styles.nav}>
        <span style={styles.navTitle}>📚 book_RSAF M365 Training</span>
      </header>

      <div style={styles.container}>
        <div style={styles.card}>
          {/* Success icon */}
          <div style={styles.icon}>✓</div>
          <h1 style={styles.heading}>Booking Confirmed!</h1>
          <p style={styles.subtext}>
            A confirmation has been sent to <strong>{booking.email}</strong>
          </p>

          <div style={styles.details}>
            <Row label="Course" value={course.title} />
            <Row label="Date" value={new Date(course.date).toLocaleDateString("en-SG", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} />
            <Row label="Duration" value={course.duration} />
            <Row label="Cost" value={course.cost} />
            <Row label="Name" value={booking.fullName} />
            <Row label="Email" value={booking.email} />
            <Row label="Phone" value={booking.phone} />
            <Row label="Rank" value={booking.rank} />
            <Row label="Department" value={booking.department} />
            {booking.additionalInfo && <Row label="Notes" value={booking.additionalInfo} />}
          </div>

          <button onClick={onBackToCatalog} style={styles.btn}>
            Back to Courses
          </button>

          <p style={styles.footer}>Powered by Microsoft Power Platform</p>
        </div>
      </div>
    </div>
  );
};

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div style={{ display: "flex", padding: "8px 0", borderBottom: "1px solid #f3f2f1" }}>
    <span style={{ fontWeight: 600, minWidth: 110, color: "#323130", fontSize: 13 }}>{label}</span>
    <span style={{ color: "#605e5c", fontSize: 13 }}>{value}</span>
  </div>
);

const styles: Record<string, React.CSSProperties> = {
  nav: { background: "#0078d4", padding: "12px 24px", color: "#fff" },
  navTitle: { fontWeight: 700, fontSize: 16 },
  container: { display: "flex", justifyContent: "center", padding: "40px 20px" },
  card: {
    background: "#fff", borderRadius: 12, padding: "40px 36px",
    maxWidth: 520, width: "100%", boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    textAlign: "center" as const,
  },
  icon: {
    width: 64, height: 64, borderRadius: "50%", background: "#dff6dd",
    color: "#107c10", fontSize: 32, fontWeight: 700, display: "flex",
    alignItems: "center", justifyContent: "center", margin: "0 auto 16px",
  },
  heading: { fontSize: 22, fontWeight: 700, color: "#107c10", marginBottom: 8 },
  subtext: { fontSize: 14, color: "#605e5c", marginBottom: 24 },
  details: { textAlign: "left" as const, marginBottom: 24 },
  btn: {
    padding: "12px 28px", background: "#0078d4", color: "#fff", border: "none",
    borderRadius: 6, fontSize: 14, fontWeight: 600, cursor: "pointer",
  },
  footer: { fontSize: 11, color: "#a19f9d", marginTop: 20 },
};
