import { useState } from "react";
import "./MatureFilter.css";

function MatureFilter() {
  const [age, setAge] = useState(9);

  const maturityLevel = getMaturityLevel(age);

  return (
    <div className="mature-page">
      <h2>🧠 Age-Based Maturity Filter</h2>
      <p className="subtitle">
        Content exposure adapts responsibly as the child grows.
      </p>

      {/* AGE SELECTOR */}
      <div className="card">
        <h4>👶 Child Age: {age} years</h4>
        <input
          type="range"
          min="8"
          max="13"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
        />
        <div className="age-labels">
          <span>8</span>
          <span>13</span>
        </div>
      </div>

      {/* MATURITY CURVE */}
      <div className="card">
        <h4>📈 Maturity Exposure Curve</h4>

        <div className="curve">
          <div className={`level ${maturityLevel >= 1 ? "active" : ""}`}>
            Very Strict
          </div>
          <div className={`level ${maturityLevel >= 2 ? "active" : ""}`}>
            Guided
          </div>
          <div className={`level ${maturityLevel >= 3 ? "active" : ""}`}>
            Moderate
          </div>
          <div className={`level ${maturityLevel >= 4 ? "active" : ""}`}>
            Open (Monitored)
          </div>
        </div>
      </div>

      {/* EXPLANATION */}
      <div className="card explanation">
        <h4>🧩 What this means</h4>
        <p>{getExplanation(age)}</p>
      </div>

      {/* STATUS */}
      <div className="status">
        🛡️ AI Monitoring: <b>Active</b> <br />
        🔔 Parent Alerts: <b>Enabled</b>
      </div>
    </div>
  );
}

/* ---------- LOGIC ---------- */

function getMaturityLevel(age) {
  if (age <= 9) return 1;
  if (age <= 10) return 2;
  if (age <= 12) return 3;
  return 4;
}

function getExplanation(age) {
  if (age <= 9) {
    return "Content is highly restricted. Only educational, positive, and age-safe material is allowed.";
  }
  if (age <= 10) {
    return "Guided exposure enabled. Learning content and mild entertainment allowed with supervision.";
  }
  if (age <= 12) {
    return "Moderate exposure. Educational, creative, and limited social content allowed.";
  }
  return "Open but monitored exposure. AI actively filters harmful or inappropriate content.";
}

export default MatureFilter;
