import { useState } from "react";

function LanguageSafety() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeText = async () => {
    if (!text) return;

    setLoading(true);

    // 🔹 TEMP AI SIMULATION (replace with backend NLP later)
    setTimeout(() => {
      const abusiveWords = ["stupid", "idiot", "hate", "kill", "ugly"];
      const detected = abusiveWords.find(word =>
        text.toLowerCase().includes(word)
      );

      if (detected) {
        setResult({
          risk: "Unsafe Language",
          severity: "High",
          reason: `Detected abusive word: "${detected}"`,
          action: "Message Blocked & Parent Alerted",
        });
      } else {
        setResult({
          risk: "Safe",
          severity: "Low",
          reason: "No harmful language detected.",
          action: "Message Allowed",
        });
      }

      setLoading(false);
    }, 900);
  };

  return (
    <div style={styles.container}>
      <h2>🗣️ Language Safety</h2>
      <p style={styles.subtitle}>
        AI-powered detection of abusive, bullying, and harmful language.
      </p>

      {/* INPUT */}
      <div style={styles.card}>
        <textarea
          rows="4"
          placeholder="Type a message to analyze..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={styles.textarea}
        />

        <button onClick={analyzeText} style={styles.button}>
          {loading ? "Analyzing..." : "Analyze Language"}
        </button>
      </div>

      {/* RESULT */}
      {result && (
        <div
          style={{
            ...styles.result,
            borderLeft:
              result.risk === "Unsafe Language"
                ? "6px solid #e03131"
                : "6px solid #2f9e44",
          }}
        >
          <p>
            <b>Risk:</b>{" "}
            <span
              style={{
                color:
                  result.risk === "Unsafe Language" ? "#e03131" : "#2f9e44",
                fontWeight: "bold",
              }}
            >
              {result.risk}
            </span>
          </p>

          <p><b>Severity:</b> {result.severity}</p>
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
    flexDirection: "column",
    gap: "12px",
  },
  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ced4da",
    fontSize: "15px",
    resize: "none",
  },
  button: {
    alignSelf: "flex-start",
    padding: "10px 18px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  result: {
    marginTop: "20px",
    background: "#f8f9fa",
    padding: "20px",
    borderRadius: "10px",
  },
};

export default LanguageSafety;
