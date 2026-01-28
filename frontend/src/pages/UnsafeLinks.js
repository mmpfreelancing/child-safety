import { useState } from "react";

function UnsafeLinks() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeLink = async () => {
    if (!url) return;

    setLoading(true);

    // TEMP: Simulated AI response (replace with backend later)
    setTimeout(() => {
      const suspicious =
        url.includes("bit.ly") ||
        url.includes("tinyurl") ||
        url.includes("free") ||
        url.includes("adult") ||
        url.includes("casino");

      setResult({
        url,
        risk: suspicious ? "High Risk" : "Safe",
        reason: suspicious
          ? "This link looks suspicious or unsafe for children."
          : "This link appears safe.",
        action: suspicious ? "Blocked & Parent Alerted" : "Allowed",
      });

      setLoading(false);
    }, 1000);
  };

  return (
    <div style={styles.container}>
      <h2>🔗 Unsafe Link Detection</h2>
      <p style={styles.subtitle}>
        AI-powered protection against phishing, scams, and unsafe websites.
      </p>

      {/* INPUT */}
      <div style={styles.card}>
        <input
          type="text"
          placeholder="Paste a link here (e.g., bit.ly/xyz)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={styles.input}
        />

        <button onClick={analyzeLink} style={styles.button}>
          {loading ? "Analyzing..." : "Analyze Link"}
        </button>
      </div>

      {/* RESULT */}
      {result && (
        <div
          style={{
            ...styles.result,
            borderLeft:
              result.risk === "High Risk"
                ? "6px solid #e03131"
                : "6px solid #2f9e44",
          }}
        >
          <p><b>URL:</b> {result.url}</p>
          <p>
            <b>Risk Level:</b>{" "}
            <span
              style={{
                color: result.risk === "High Risk" ? "#e03131" : "#2f9e44",
                fontWeight: "bold",
              }}
            >
              {result.risk}
            </span>
          </p>
          <p><b>Reason:</b> {result.reason}</p>
          <p><b>Action Taken:</b> {result.action}</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    fontFamily: "Segoe UI",
    maxWidth: "700px",
  },
  subtitle: {
    color: "#6b7280",
    marginBottom: "20px",
  },
  card: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ced4da",
    fontSize: "15px",
  },
  button: {
    padding: "12px 18px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  result: {
    background: "#f8f9fa",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "10px",
  },
};

export default UnsafeLinks;
