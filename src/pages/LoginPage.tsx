import React, { useState } from "react";
import type { IUserProfile } from "../types";
import { Office365UsersService } from "../generated/services/DataService";

interface Props {
  onLogin: (profile: IUserProfile) => void;
}

export const LoginPage: React.FC<Props> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  // Login with M365 (simulates Power Apps host SSO)
  const handleM365Login = async () => {
    setLoading(true);
    try {
      const profile = await Office365UsersService.MyProfile();
      onLogin({
        displayName: profile.DisplayName,
        email: profile.Mail,
        jobTitle: profile.JobTitle,
        department: profile.Department,
      });
    } catch {
      setError("Failed to authenticate with M365.");
    } finally {
      setLoading(false);
    }
  };

  // Manual login (fallback for demo/testing)
  const handleManualLogin = () => {
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid M365 email address.");
      return;
    }
    onLogin({
      displayName: email.split("@")[0].replace(/_/g, " "),
      email,
      jobTitle: "",
      department: "",
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.logo}>🛡️</div>
          <h1 style={styles.title}>RSAF Course Booking</h1>
          <p style={styles.subtitle}>Sign in to access training courses</p>
        </div>

        {/* M365 SSO Button */}
        <button
          onClick={handleM365Login}
          disabled={loading}
          style={styles.m365Button}
        >
          <svg width="20" height="20" viewBox="0 0 21 21" style={{ marginRight: 10 }}>
            <rect x="1" y="1" width="9" height="9" fill="#f25022" />
            <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
            <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
            <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
          </svg>
          {loading ? "Signing in…" : "Sign in with Microsoft 365"}
        </button>

        <div style={styles.divider}>
          <span style={styles.dividerLine} />
          <span style={styles.dividerText}>or</span>
          <span style={styles.dividerLine} />
        </div>

        {/* Manual email login */}
        <div style={styles.field}>
          <label style={styles.label}>M365 Email Address</label>
          <input
            type="email"
            placeholder="e.g. Your_Name@defence.gov.sg"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
            onKeyDown={(e) => e.key === "Enter" && handleManualLogin()}
            style={styles.input}
          />
        </div>

        <button onClick={handleManualLogin} style={styles.loginButton}>
          Sign In
        </button>

        {error && <p style={styles.error}>{error}</p>}

        {/* Footer */}
        <p style={styles.footer}>
          Powered by Microsoft Power Platform<br />
          <span style={{ fontSize: 11 }}>Use your M365 organisational account to sign in</span>
        </p>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex", alignItems: "center", justifyContent: "center",
    minHeight: "100vh", background: "linear-gradient(135deg, #0078d4 0%, #004578 100%)",
    padding: 20,
  },
  card: {
    background: "#fff", borderRadius: 12, padding: "40px 36px", width: "100%",
    maxWidth: 420, boxShadow: "0 8px 40px rgba(0,0,0,0.2)",
  },
  header: { textAlign: "center" as const, marginBottom: 28 },
  logo: { fontSize: 48, marginBottom: 8 },
  title: { fontSize: 22, fontWeight: 700, color: "#0078d4", margin: "8px 0 4px" },
  subtitle: { fontSize: 14, color: "#605e5c" },
  m365Button: {
    width: "100%", padding: "12px 16px", border: "1px solid #8c8c8c",
    borderRadius: 6, background: "#fff", cursor: "pointer", fontSize: 14,
    fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center",
    transition: "background 0.2s",
  },
  divider: { display: "flex", alignItems: "center", margin: "20px 0", gap: 12 },
  dividerLine: { flex: 1, height: 1, background: "#edebe9" },
  dividerText: { fontSize: 12, color: "#a19f9d" },
  field: { marginBottom: 16 },
  label: { display: "block", fontSize: 13, fontWeight: 600, color: "#323130", marginBottom: 6 },
  input: {
    width: "100%", padding: "10px 12px", border: "1px solid #8c8c8c",
    borderRadius: 4, fontSize: 14, outline: "none",
  },
  loginButton: {
    width: "100%", padding: "12px 16px", background: "#0078d4", color: "#fff",
    border: "none", borderRadius: 6, fontSize: 14, fontWeight: 600, cursor: "pointer",
  },
  error: { color: "#d13438", fontSize: 13, marginTop: 12, textAlign: "center" as const },
  footer: { textAlign: "center" as const, fontSize: 12, color: "#a19f9d", marginTop: 24 },
};
