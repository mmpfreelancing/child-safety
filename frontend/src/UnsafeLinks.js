import { useEffect, useState } from "react";

function UnsafeLinks() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/alerts")
      .then(res => res.json())
      .then(data => {
        const linkAlerts = data.filter(a => a.risk === "unsafe_link");
        setAlerts(linkAlerts);
      });
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>🔗 Unsafe Link Detection</h2>

      {alerts.length === 0 ? (
        <p>✅ No unsafe links detected.</p>
      ) : (
        alerts.map((a, i) => (
          <div key={i} style={{
            background: "#fff3bf",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "8px"
          }}>
            <p><b>Blocked URL:</b> {a.url}</p>
            <p><b>Time:</b> {a.time}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default UnsafeLinks;
