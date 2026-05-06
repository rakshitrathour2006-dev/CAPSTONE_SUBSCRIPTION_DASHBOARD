import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { SEED_SUBSCRIPTIONS, ALERT_DAYS } from "./data/subscriptions";
import { daysUntil } from "./utils/helpers";
import { Icons } from "./components/Icons";
import Dashboard from "./pages/Dashboard";
import SubscriptionList from "./pages/SubscriptionList";
import AddSubscription from "./pages/AddSubscription";
import Alerts from "./pages/Alerts";

const NAV_ITEMS = [
  { path: "/", label: "Dashboard", Icon: Icons.Dashboard },
  { path: "/list", label: "Subscriptions", Icon: Icons.List },
  { path: "/add", label: "Add New", Icon: Icons.Add },
  { path: "/alerts", label: "Alerts", Icon: Icons.Bell, showBadge: true },
];

function Navbar({ alertCount }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <nav className="sidebar">
        {NAV_ITEMS.map(({ path, label, Icon, showBadge }) => (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={`nav-btn ${pathname === path ? "active" : ""}`}
          >
            <Icon />
            {label}
            {showBadge && alertCount > 0 && (
              <span className="nav-badge">{alertCount}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="mobile-nav">
        {NAV_ITEMS.map(({ path, label, Icon, showBadge }) => (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={`mobile-nav-btn ${pathname === path ? "active" : ""}`}
          >
            <Icon />
            {label}
            {showBadge && alertCount > 0 && (
              <span className="nav-badge">{alertCount}</span>
            )}
          </button>
        ))}
      </div>
    </>
  );
}

function Layout({ subs, alertCount, onDelete, onAdd, dark, setDark }) {
  return (
    <div className="app-wrapper">
      <header className="header">
        <div>
          <div className="header-title">SubTrackr</div>
          <div className="header-sub">Subscription Manager</div>
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button
            onClick={() => setDark(d => !d)}
            style={{
              fontSize: 12,
              padding: "6px 10px",
              borderRadius: 6,
              border: "1px solid var(--border)"
            }}
          >
            {dark ? "🌙 Dark" : "☀️ Light"}
          </button>
          <div className="header-date">{new Date().toDateString()}</div>
        </div>
      </header>

      <div className="body-row">
        <Navbar alertCount={alertCount} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard subs={subs} />} />
            <Route path="/list" element={<SubscriptionList subs={subs} onDelete={onDelete} />} />
            <Route path="/add" element={<AddSubscription onAdd={onAdd} />} />
            <Route path="/alerts" element={<Alerts subs={subs} />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const [subs, setSubs] = useState(SEED_SUBSCRIPTIONS);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const alertCount = subs.filter(s => {
    const d = daysUntil(s.renewal);
    return d >= 0 && d <= ALERT_DAYS;
  }).length;

  return (
    <BrowserRouter>
      <Layout
        subs={subs}
        alertCount={alertCount}
        onDelete={(id) => setSubs(s => s.filter(x => x.id !== id))}
        onAdd={(sub) => setSubs(s => [...s, sub])}
        dark={dark}
        setDark={setDark}
      />
    </BrowserRouter>
  );
}