import React, { useState } from "react";
import type { ICourse, IUserProfile, IBooking } from "../types";
import { BookingsService } from "../generated/services/DataService";

interface Props {
  course: ICourse;
  user: IUserProfile;
  onBack: () => void;
  onComplete: (booking: IBooking) => void;
}

export const BookingPage: React.FC<Props> = ({ course, user, onBack, onComplete }) => {
  const [fullName, setFullName] = useState(user.displayName);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState("+65 ");
  const [rank, setRank] = useState(user.jobTitle);
  const [department, setDepartment] = useState(user.department);
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!fullName.trim()) e.fullName = "Please enter your first and last name";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.email = "Invalid email format. Enter a valid email address: it can include letters, numbers, apostrophe, underscores, hyphens, or dots (but not starting with a dot), followed by @ and a valid domain like example.com.";
    }
    // Singapore phone: +65 followed by 8 digits
    const phoneDigits = phone.replace(/[\s\-\+]/g, "");
    if (!phoneDigits.match(/^65\d{8}$/)) {
      e.phone = "Enter a valid Singapore phone number (+65 XXXX XXXX)";
    }
    if (!rank.trim()) e.rank = "Please indicate your Rank";
    if (!department.trim()) e.department = "Please indicate your Dept/Unit";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    try {
      const booking = await BookingsService.create({
        courseId: course.id,
        fullName,
        email,
        phone,
        rank,
        department,
        additionalInfo: additionalInfo || undefined,
        bookedOn: new Date().toISOString(),
      });
      onComplete(booking);
    } catch {
      alert("Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <header style={styles.nav}>
        <span style={styles.navTitle}>📚 book_RSAF M365 Training</span>
      </header>

      <div style={styles.container}>
        {/* Left: Course details */}
        <div style={styles.coursePanel}>
          <button onClick={onBack} style={styles.backBtn}>← Back to courses</button>
          <h2 style={styles.courseTitle}>{course.title}</h2>
          <p style={styles.courseDesc}>{course.description}</p>
          <div style={styles.courseMeta}>
            <span>{course.cost} · {course.duration}</span>
          </div>
          <div style={styles.staffGroup}>
            <strong>STAFF GROUP</strong>
            <p>{course.staffGroup.join(", ")}</p>
          </div>
        </div>

        {/* Right: Booking form */}
        <div style={styles.formPanel}>
          <h2 style={styles.formTitle}>Booking for {course.title}</h2>
          <p style={styles.formSubtitle}>
            All times are in (UTC+08:00) Kuala Lumpur, Singapore
          </p>

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Add your details</h3>

            <Field label="First and last name" error={errors.fullName}>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="First and last name"
                style={styles.input}
              />
            </Field>

            <Field label="Email" error={errors.email}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. Your_Name@defence.gov.sg"
                style={styles.input}
              />
            </Field>

            <Field label="Phone number" error={errors.phone}>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+65 9123 4567"
                style={styles.input}
              />
            </Field>
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Provide additional information</h3>
            <p style={styles.hint}>
              Register with your M365 full name and M365 email address (e.g. Tan_Keng_Boon_Edwin@defence.gov.sg)
            </p>

            <Field label="Please indicate your Rank" error={errors.rank}>
              <input
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                placeholder="Add your answer here"
                style={styles.input}
              />
            </Field>

            <Field label="Please indicate your Dept/Unit" error={errors.department}>
              <input
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="Add your answer here"
                style={styles.input}
              />
            </Field>

            <Field label="Additional information (optional)">
              <textarea
                value={additionalInfo}
                onChange={(e) => setAdditionalInfo(e.target.value)}
                placeholder="Add your answer here"
                rows={3}
                style={{ ...styles.input, resize: "vertical" as const }}
              />
            </Field>
          </div>

          <button
            onClick={handleSubmit}
            disabled={submitting}
            style={styles.bookBtn}
          >
            {submitting ? "Booking…" : "Book"}
          </button>

          <p style={styles.policy}>
            The Policies and Practices of book_RSAF M365 Training apply to the use of your data
          </p>
          <p style={styles.powered}>Powered by Microsoft Power Platform</p>
        </div>
      </div>
    </div>
  );
};

// Simple field wrapper
const Field: React.FC<{ label: string; error?: string; children: React.ReactNode }> = ({ label, error, children }) => (
  <div style={{ marginBottom: 16 }}>
    <label style={fieldStyles.label}>{label}</label>
    {children}
    {error && <p style={fieldStyles.error}>{error}</p>}
  </div>
);

const fieldStyles: Record<string, React.CSSProperties> = {
  label: { display: "block", fontSize: 13, fontWeight: 600, color: "#323130", marginBottom: 4 },
  error: { fontSize: 12, color: "#d13438", marginTop: 4 },
};

const styles: Record<string, React.CSSProperties> = {
  nav: { background: "#0078d4", padding: "12px 24px", color: "#fff" },
  navTitle: { fontWeight: 700, fontSize: 16 },
  container: {
    display: "flex", flexWrap: "wrap" as const, maxWidth: 1100,
    margin: "0 auto", padding: 20, gap: 24,
  },
  coursePanel: {
    flex: "1 1 340px", background: "#fff", borderRadius: 8, padding: 24,
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },
  backBtn: {
    background: "none", border: "none", color: "#0078d4", cursor: "pointer",
    fontSize: 13, fontWeight: 600, padding: 0, marginBottom: 16,
  },
  courseTitle: { fontSize: 18, fontWeight: 700, marginBottom: 12, color: "#0078d4" },
  courseDesc: { fontSize: 14, color: "#323130", lineHeight: 1.6, marginBottom: 12 },
  courseMeta: { fontSize: 14, fontWeight: 600, color: "#107c10", marginBottom: 16 },
  staffGroup: { fontSize: 13, color: "#605e5c", borderTop: "1px solid #edebe9", paddingTop: 12 },
  formPanel: {
    flex: "1 1 400px", background: "#fff", borderRadius: 8, padding: 24,
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },
  formTitle: { fontSize: 16, fontWeight: 700, marginBottom: 4 },
  formSubtitle: { fontSize: 12, color: "#a19f9d", marginBottom: 20 },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 14, fontWeight: 700, marginBottom: 12, color: "#323130" },
  hint: { fontSize: 12, color: "#605e5c", marginBottom: 12, fontStyle: "italic" as const },
  input: {
    width: "100%", padding: "10px 12px", border: "1px solid #c8c6c4",
    borderRadius: 4, fontSize: 14, outline: "none", fontFamily: "inherit",
  },
  bookBtn: {
    width: "100%", padding: "14px", background: "#0078d4", color: "#fff",
    border: "none", borderRadius: 6, fontSize: 15, fontWeight: 700,
    cursor: "pointer", marginTop: 8,
  },
  policy: { fontSize: 11, color: "#a19f9d", marginTop: 16, textAlign: "center" as const },
  powered: { fontSize: 11, color: "#a19f9d", textAlign: "center" as const, marginTop: 4 },
};
