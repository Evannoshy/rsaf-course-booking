import React, { useEffect, useState } from "react";
import type { ICourse, IUserProfile } from "../types";
import { CoursesService } from "../generated/services/DataService";

interface Props {
  user: IUserProfile;
  onSelect: (course: ICourse) => void;
  onLogout: () => void;
}

export const CatalogPage: React.FC<Props> = ({ user, onSelect, onLogout }) => {
  const [courses, setCourses] = useState<ICourse[]>([]);

  useEffect(() => {
    CoursesService.getAll().then(setCourses);
  }, []);

  return (
    <div>
      {/* Top nav bar */}
      <header style={styles.nav}>
        <span style={styles.navTitle}>📚 book_RSAF M365 Training</span>
        <div style={styles.navRight}>
          <span style={styles.userName}>{user.displayName}</span>
          <button onClick={onLogout} style={styles.logoutBtn}>Sign out</button>
        </div>
      </header>

      {/* Course grid */}
      <div style={styles.content}>
        <h1 style={styles.heading}>Available Courses</h1>
        <div style={styles.grid}>
          {courses.map((course) => (
            <div key={course.id} style={styles.card} onClick={() => onSelect(course)}>
              <div style={styles.cardCategory}>{course.category}</div>
              <h3 style={styles.cardTitle}>{course.title}</h3>
              <p style={styles.cardDesc}>{course.shortDescription}</p>
              <div style={styles.cardMeta}>
                <span>{course.cost} · {course.duration}</span>
                <span style={{ color: course.availableSlots < 10 ? "#d13438" : "#107c10" }}>
                  {course.availableSlots} slots
                </span>
              </div>
              <button style={styles.readMore}>Read more</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  nav: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    background: "#0078d4", padding: "12px 24px", color: "#fff",
  },
  navTitle: { fontWeight: 700, fontSize: 16 },
  navRight: { display: "flex", alignItems: "center", gap: 12 },
  userName: { fontSize: 13 },
  logoutBtn: {
    background: "rgba(255,255,255,0.15)", border: "none", color: "#fff",
    padding: "6px 14px", borderRadius: 4, cursor: "pointer", fontSize: 13,
  },
  content: { maxWidth: 1100, margin: "0 auto", padding: "24px 20px" },
  heading: { fontSize: 24, fontWeight: 700, marginBottom: 20, color: "#0078d4" },
  grid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: 20,
  },
  card: {
    background: "#fff", borderRadius: 8, padding: 0, overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)", cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  cardCategory: {
    background: "linear-gradient(135deg, #0078d4, #004578)", color: "#fff",
    padding: "10px 16px", fontSize: 11, fontWeight: 600, textTransform: "uppercase" as const,
    letterSpacing: 0.5,
  },
  cardTitle: { fontSize: 15, fontWeight: 600, padding: "14px 16px 6px", lineHeight: 1.3 },
  cardDesc: { fontSize: 13, color: "#605e5c", padding: "0 16px", lineHeight: 1.5 },
  cardMeta: {
    display: "flex", justifyContent: "space-between", padding: "12px 16px 0",
    fontSize: 13, fontWeight: 600,
  },
  readMore: {
    margin: "12px 16px 16px", padding: "8px 16px", background: "#0078d4",
    color: "#fff", border: "none", borderRadius: 4, cursor: "pointer",
    fontSize: 13, fontWeight: 600,
  },
};
