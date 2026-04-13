import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Activity, Users, LayoutDashboard, Settings } from 'lucide-react';
import DashboardPage from './pages/Dashboard';
import ApplicantPage from './pages/ApplicantPage';
import ApplicantsPage from './pages/ApplicantsPage';
import SettingsPage from './pages/SettingsPage';

function Sidebar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Activity size={24} />
        </div>
        <h1>AltScore <span className="text-gradient">AI</span></h1>
      </div>
      <nav>
        <Link to="/" className={isActive("/")}><LayoutDashboard size={20} /> Dashboard</Link>
        <Link to="/applicants" className={isActive("/applicants")}><Users size={20} /> Applicants</Link>
        <Link to="/settings" className={isActive("/settings")}><Settings size={20} /> Settings</Link>
      </nav>
    </aside>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/applicant/:id" element={<ApplicantPage />} />
            <Route path="/applicants" element={<ApplicantsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<div className="glass-panel text-center py-20"><h2 className="text-2xl text-gradient mb-2">Coming Soon</h2><p className="text-muted">This module is scheduled for the next release.</p></div>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
