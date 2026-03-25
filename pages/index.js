export default function Home() {
  return (
    <main style={styles.main}>
      <div style={styles.card}>
        <h1 style={styles.title}>🚀 App is Running</h1>
        <p style={styles.description}>
          Your Next.js service is live and deployed successfully.
        </p>
        <p style={styles.note}>
          This is a temporary placeholder. Replace these files with your actual
          application code restored from Google Drive.
        </p>
        <div style={styles.badge}>Status: Online ✅</div>
      </div>
    </main>
  );
}

const styles = {
  main: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#0f0f0f",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    margin: 0,
    padding: "1rem",
    boxSizing: "border-box",
  },
  card: {
    backgroundColor: "#1a1a1a",
    border: "1px solid #2a2a2a",
    borderRadius: "12px",
    padding: "2.5rem",
    maxWidth: "480px",
    width: "100%",
    textAlign: "center",
    boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
  },
  title: {
    color: "#ffffff",
    fontSize: "2rem",
    margin: "0 0 1rem",
  },
  description: {
    color: "#a0a0a0",
    fontSize: "1rem",
    lineHeight: "1.6",
    margin: "0 0 1rem",
  },
  note: {
    color: "#666",
    fontSize: "0.85rem",
    lineHeight: "1.5",
    margin: "0 0 1.5rem",
  },
  badge: {
    display: "inline-block",
    backgroundColor: "#0d2b0d",
    color: "#4caf50",
    border: "1px solid #2e7d32",
    borderRadius: "20px",
    padding: "0.4rem 1rem",
    fontSize: "0.875rem",
    fontWeight: "600",
  },
};
