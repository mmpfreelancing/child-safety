import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell,
  LineChart, Line, CartesianGrid
} from "recharts";

function ParentDashboard() {
  const [data, setData] = useState(null);
  const [controlStatus, setControlStatus] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/parent-dashboard")
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  const handleControl = async (action, value) => {
    const res = await fetch("http://127.0.0.1:5000/parent-control", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, value })
    });

    const result = await res.json();
    setControlStatus(result.controls);
  };

  if (!data) return <p>Loading dashboard...</p>;

  /* ================= ANALYTICS DATA ================= */

  const riskTrend = [
    { time: "10 AM", risk: 0 },
    { time: "11 AM", risk: 1 },
    { time: "12 PM", risk: 2 },
    { time: "1 PM", risk: 1 },
    { time: "2 PM", risk: 0 }
  ];

  const categoryMap = {};
  data.appsUsage.forEach(app => {
    categoryMap[app.category] =
      (categoryMap[app.category] || 0) + app.minutes;
  });

  const pieData = Object.keys(categoryMap).map(key => ({
    name: key,
    value: categoryMap[key]
  }));

  const COLORS = ["#4c6ef5", "#15aabf", "#f59f00"];

  /* ================= AI CALCULATIONS ================= */

  const wellbeingScore = Math.max(
    100 - data.screenTimeToday / 2 - data.alertsToday * 10,
    0
  );

  const behaviorFlags = [];
  if (data.screenTimeToday > data.averageDailyTime)
    behaviorFlags.push("Screen time exceeds daily average");
  if (data.alertsToday > 0)
    behaviorFlags.push("Risky interactions detected");

  return (
    <div style={{ padding: "30px", fontFamily: "Segoe UI" }}>
      <h2>📊 Parent Dashboard</h2>
      <p style={{ color: "#6b7280", marginBottom: "20px" }}>
        AI-powered monitoring & behavioral insights
      </p>

      {/* ================= TOP ANALYTICS ================= */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }}>
        <div>
          <h4>📱 App Usage</h4>
          <BarChart width={400} height={250} data={data.appsUsage}>
            <XAxis dataKey="app" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="minutes" fill="#4c6ef5" />
          </BarChart>
        </div>

        <div>
          <h4>⏰ Screen Time Distribution</h4>
          <PieChart width={400} height={250}>
            <Pie data={pieData} dataKey="value" outerRadius={80} label>
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>
      </div>

      <div style={{ marginTop: "30px" }}>
        <h4>📈 Risk Trend</h4>
        <LineChart width={850} height={250} data={riskTrend}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="risk" stroke="#fa5252" />
        </LineChart>
      </div>

      {/* ================= METRICS ================= */}
      <div style={{ display: "flex", gap: "20px", marginTop: "30px" }}>
        <Card title="Screen Time Today" value={`${data.screenTimeToday} mins`} />
        <Card title="Daily Average" value={`${data.averageDailyTime} mins`} />
        <Card title="Alerts Today" value={data.alertsToday} />
        <Card title="Wellbeing Score" value={`${Math.round(wellbeingScore)} / 100`} />
      </div>

      {/* ================= BEHAVIOR INSIGHTS ================= */}
      <div style={{ marginTop: "30px", background: "#f8f9fa", padding: "20px", borderRadius: "12px" }}>
        <h4>🚩 Behavioral Indicators</h4>
        {behaviorFlags.length > 0 ? (
          <ul>
            {behaviorFlags.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
        ) : (
          <p>No abnormal behavior detected</p>
        )}
      </div>

      {/* ================= AI SUGGESTION ================= */}
      <div style={{
        marginTop: "20px",
        padding: "18px",
        background: "#e7f5ff",
        borderRadius: "12px",
        fontWeight: "600"
      }}>
        🧠 AI Recommendation: Encourage regular breaks and offline activities
        after prolonged screen usage.
      </div>

      {/* ================= CONTROLS ================= */}
      <h3 style={{ marginTop: "40px" }}>🔒 Parent Controls</h3>

      <div style={{ display: "flex", gap: "15px" }}>
        <button onClick={() => handleControl("block_app", "YouTube")}>
          🚫 Block YouTube
        </button>
        <button onClick={() => handleControl("mute_notifications", true)}>
          🔕 Mute Notifications
        </button>
        <button onClick={() => handleControl("request_explanation", true)}>
          📩 Request Explanation
        </button>
      </div>

      {controlStatus && (
        <div style={{ marginTop: "20px", background: "#f1f3f5", padding: "15px" }}>
          <h4>📋 Active Controls</h4>
          <p>Muted: {controlStatus.mute_notifications ? "Yes" : "No"}</p>
          <p>
            Blocked Apps:{" "}
            {controlStatus.blocked_apps.length
              ? controlStatus.blocked_apps.map(a => a.app).join(", ")
              : "None"}
          </p>
        </div>
      )}
    </div>
  );
}

/* ================= CARD ================= */
function Card({ title, value }) {
  return (
    <div style={{
      padding: "18px",
      background: "#ffffff",
      borderRadius: "12px",
      width: "180px",
      boxShadow: "0 6px 16px rgba(0,0,0,0.08)"
    }}>
      <p style={{ color: "#6b7280" }}>{title}</p>
      <h3>{value}</h3>
    </div>
  );
}

export default ParentDashboard;
