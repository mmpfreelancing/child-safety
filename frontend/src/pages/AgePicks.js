import "./AgePicks.css";

const recommendations = [
  {
    title: "Fun Math Adventures",
    type: "Educational",
    age: "8–10",
    duration: "15 mins/day",
    reason: "Improves logical thinking",
    emoji: "📐"
  },
  {
    title: "Science Stories for Kids",
    type: "Educational",
    age: "9–12",
    duration: "20 mins/day",
    reason: "Builds curiosity & science basics",
    emoji: "🔬"
  },
  {
    title: "Animated Moral Stories",
    type: "Values",
    age: "8–13",
    duration: "10 mins/day",
    reason: "Encourages empathy & kindness",
    emoji: "❤️"
  },
  {
    title: "Beginner Coding Games",
    type: "Skill-based",
    age: "10–13",
    duration: "20 mins/day",
    reason: "Develops problem-solving skills",
    emoji: "💻"
  },
  {
    title: "Creative Drawing Challenges",
    type: "Creative",
    age: "8–12",
    duration: "15 mins/day",
    reason: "Boosts creativity & focus",
    emoji: "🎨"
  }
];

function AgePicks() {
  return (
    <div className="age-page">
      <h2>🎯 Age-wise Recommendations</h2>
      <p className="subtitle">
        Expert-curated activities designed for healthy digital habits
      </p>

      <div className="age-grid">
        {recommendations.map((item, index) => (
          <div key={index} className="age-card">
            <div className="age-header">
              <span className="icon">{item.emoji}</span>
              <span className="type">{item.type}</span>
            </div>

            <h4>{item.title}</h4>

            <p className="meta">🎯 Age Group: {item.age}</p>
            <p className="meta">⏱️ Recommended: {item.duration}</p>

            <p className="reason">
              🧠 Why: <span>{item.reason}</span>
            </p>

            <span className="badge">✔ SafeSphere Approved</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AgePicks;
