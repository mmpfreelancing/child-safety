import "./ScreenTime.css";

function ScreenTime() {
  const data = {
    today: 205, // minutes
    recommended: 120,
    weeklyAvg: 178,
    peakTime: "9:00 PM – 11:00 PM",
    focus: 45,
    distraction: 55,
    apps: [
      { name: "YouTube", minutes: 100 },
      { name: "Instagram", minutes: 50 },
      { name: "Games", minutes: 35 },
      { name: "Browser", minutes: 20 }
    ],
    flags: [
      "Late-night usage detected",
      "Continuous usage over 90 minutes",
      "High entertainment consumption"
    ]
  };

  return (
    <div className="screen-intel">
      <h2>📊 Screen Time Intelligence</h2>
      <p className="subtitle">
        AI-powered insights into your child’s digital habits
      </p>

      {/* SUMMARY */}
      <div className="grid">
        <Card title="Today’s Usage" value={`${data.today} mins`} status={data.today > data.recommended ? "warn" : "ok"} />
        <Card title="Recommended Limit" value={`${data.recommended} mins`} />
        <Card title="Weekly Avg" value={`${data.weeklyAvg} mins`} />
        <Card title="Peak Usage Time" value={data.peakTime} />
      </div>

      {/* APP USAGE */}
      <div className="card">
        <h4>📱 App-wise Usage</h4>
        {data.apps.map((app, i) => (
          <div key={i} className="bar">
            <span>{app.name}</span>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{ width: `${app.minutes / 2}%` }}
              />
            </div>
            <span>{app.minutes}m</span>
          </div>
        ))}
      </div>

      {/* FOCUS SCORE */}
      <div className="card split">
        <div>
          <h4>🎯 Focus Content</h4>
          <p className="good">{data.focus}%</p>
        </div>
        <div>
          <h4>🎮 Distraction Content</h4>
          <p className="bad">{data.distraction}%</p>
        </div>
      </div>

      {/* FLAGS */}
      <div className="card alert">
        <h4>🚩 Behavioral Flags</h4>
        <ul>
          {data.flags.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      </div>

      {/* AI SUGGESTION */}
      <div className="ai-box">
        🧠 <b>AI Suggestion:</b> Encourage a break and offline activity.
      </div>
    </div>
  );
}

function Card({ title, value, status }) {
  return (
    <div className={`mini-card ${status}`}>
      <h5>{title}</h5>
      <p>{value}</p>
    </div>
  );
}

export default ScreenTime;
