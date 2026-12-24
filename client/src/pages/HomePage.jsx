function HomePage() {
  return (
    <main style={styles.container}>
      <h1 style={styles.title}>Welcome</h1>
      <p style={styles.subtitle}>
        Sign in or create an account to continue.
      </p>

      <div style={styles.actions}>
        <a href="/login" style={styles.primaryButton}>
          Login
        </a>
        <a href="/register" style={styles.secondaryButton}>
          Register
        </a>
      </div>
    </main>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "2rem",
    fontFamily: "system-ui, sans-serif",
  },
  title: {
    fontSize: "2.5rem",
    margin: "0 0 0.75rem",
  },
  subtitle: {
    fontSize: "1.1rem",
    color: "#555",
    margin: "0 0 1.5rem",
  },
  actions: {
    display: "flex",
    gap: "1rem",
  },
  primaryButton: {
    padding: "0.75rem 1.5rem",
    backgroundColor: "#111827",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "6px",
    fontWeight: 500,
  },
  secondaryButton: {
    padding: "0.75rem 1.5rem",
    backgroundColor: "transparent",
    color: "#111827",
    border: "1px solid #111827",
    textDecoration: "none",
    borderRadius: "6px",
    fontWeight: 500,
  },
};

export default HomePage;

