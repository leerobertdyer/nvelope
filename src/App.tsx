import "./App.css";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import Home from "./Pages/Home";
import Feedback from "./Pages/Feedback";
import Support from "./Pages/Support";
import Privacy from "./Pages/Privacy";
import InviteLandingPage from "./Pages/Invite";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/support" element={<Support />} />
        <Route path="/help" element={<Support />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/i/:token" element={<InviteLandingPage />} />
        <Route path="/invite/:token" element={<InviteLandingPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
