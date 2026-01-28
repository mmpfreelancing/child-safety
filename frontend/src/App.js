import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

/* CORE COMPONENTS */
import Navbar from "./Navbar";
import ParentDashboard from "./ParentDashboard";

/* PAGES */
import Watch from "./pages/Watch";
import AgePicks from "./pages/AgePicks";
import UnsafeLinks from "./pages/UnsafeLinks";
import LanguageSafety from "./pages/LanguageSafety";
import MatureFilter from "./pages/MatureFilter";
import ScreenTime from "./pages/ScreenTime";

function App() {
  return (
    <Router>
      {/* GLOBAL NAVBAR */}
      <Navbar />

      <Routes>
        {/* ✅ DEFAULT LANDING PAGE */}
        <Route path="/" element={<Navigate to="/parent" replace />} />

        {/* 📊 PARENT DASHBOARD */}
        <Route path="/parent" element={<ParentDashboard />} />

        {/* 🎬 CHILD CONTENT */}
        <Route path="/watch" element={<Watch />} />
        <Route path="/age" element={<AgePicks />} />

        {/* 🔐 SAFETY & CONTROL MODULES */}
        <Route path="/links" element={<UnsafeLinks />} />
        <Route path="/language" element={<LanguageSafety />} />
        <Route path="/mature" element={<MatureFilter />} />
        <Route path="/screentime" element={<ScreenTime />} />

        {/* ❌ FALLBACK (ANY UNKNOWN URL) */}
        <Route path="*" element={<Navigate to="/parent" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
