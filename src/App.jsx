import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import SupportHub from './pages/SupportHub';
import CalmToolsPage from './pages/CalmToolsPage';
import ThoughtJournalPage from './pages/ThoughtJournalPage';
import DistractionPage from './pages/DistractionPage';
import EmergencyPage from './pages/EmergencyPage';
import PositiveReadingsPage from './pages/PositiveReadingsPage';
import ReminderPage from './pages/ReminderPage';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<SupportHub />} />
        <Route path="/journal" element={<ThoughtJournalPage />} />
        <Route path="/breathe" element={<CalmToolsPage />} />
        <Route path="/distract" element={<DistractionPage />} />
        <Route path="/reminders" element={<ReminderPage />} />
        <Route path="/emergency" element={<EmergencyPage />} />
        <Route path="/read" element={<PositiveReadingsPage />} />
        {/* Redirect unknown routes to home or landing */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
