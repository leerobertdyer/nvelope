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
import Guides from "./Pages/Guides";
import HowEnvelopeBudgetingWorks from "./Pages/guides/HowEnvelopeBudgetingWorks";
import DebtSnowballExplained from "./Pages/guides/DebtSnowballExplained";
import InviteLandingPage from "./Pages/Invite";
import ScrollToTop from "./components/ScrollToTop";
import { usePageMeta } from "./hooks/usePageMeta";

/**
 * Renders the routes and wires up the two route-change side effects
 * (scroll-to-top, SEO tag swap). Split out from `App` because both rely on
 * `useLocation`/`useRoutes`-style hooks, which only work inside <Router>.
 */
function AppRoutes() {
  usePageMeta();

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/how-envelope-budgeting-works" element={<HowEnvelopeBudgetingWorks />} />
        <Route path="/debt-snowball-explained" element={<DebtSnowballExplained />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/support" element={<Support />} />
        <Route path="/help" element={<Support />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/i/:token" element={<InviteLandingPage />} />
        <Route path="/invite/:token" element={<InviteLandingPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
