import "./Watch.css";

const videos = [
  {
    title: "Science for Kids – Solar System",
    category: "Science",
    age: "8–10",
    youtubeId: "libKVRa01L8"
  },
  {
    title: "Math Tricks for Kids",
    category: "Education",
    age: "9–13",
    youtubeId: "H0GJ8kz4n3M"
  },
  {
    title: "Moral Story – Kindness",
    category: "Values",
    age: "8–12",
    youtubeId: "2k5d7Q8dZJ4"
  },
  {
    title: "Fun Coding for Kids",
    category: "Technology",
    age: "10–13",
    youtubeId: "bJzb-RuUcMU"
  }
];

function Watch() {
  return (
    <div className="watch-page">
      <h2>🎬 What to Watch</h2>
      <p className="subtitle">
        Curated, age-appropriate & safe videos for children
      </p>

      <div className="video-grid">
        {videos.map((v, i) => (
          <div key={i} className="video-card">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
              title={v.title}
              allowFullScreen
            ></iframe>

            <div className="video-info">
              <h4>{v.title}</h4>
              <span>📚 {v.category}</span>
              <span>🎯 Age: {v.age}</span>
              <span className="safe">🛡️ SafeSphere Approved</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Watch;
