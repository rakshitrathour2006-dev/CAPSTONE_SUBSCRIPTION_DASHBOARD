import { useLocation, useNavigate } from "react-router-dom";
import { Icons } from "./Icons";
 
const NAV_ITEMS = [
  { path: "/",        label: "Dashboard",     Icon: Icons.Dashboard },
  { path: "/list",    label: "Subscriptions", Icon: Icons.List },
  { path: "/add",     label: "Add New",       Icon: Icons.Add },
  { path: "/alerts",  label: "Alerts",        Icon: Icons.Bell, showBadge: true },
];
 
export default function Navbar({ alertCount }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
 
  return (
    <>
      {/* ── Desktop sidebar ── */}
      <nav className="w-48 min-h-screen bg-white border-r border-gray-200 pt-4 hidden sm:block flex-shrink-0">
        {NAV_ITEMS.map(({ path, label, Icon, showBadge }) => (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors text-left ${
              pathname === path
                ? "bg-gray-100 text-gray-800 font-medium"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
            }`}
          >
            <Icon />
            {label}
            {showBadge && alertCount > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {alertCount}
              </span>
            )}
          </button>
        ))}
      </nav>
 
      {/* ── Mobile bottom tab bar ── */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex z-10">
        {NAV_ITEMS.map(({ path, label, Icon, showBadge }) => (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={`flex-1 flex flex-col items-center py-2 text-xs gap-1 ${
              pathname === path ? "text-gray-800 font-medium" : "text-gray-400"
            }`}
          >
            <span className="relative">
              <Icon />
              {showBadge && alertCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-3.5 h-3.5 flex items-center justify-center"
                  style={{ fontSize: 9 }}
                >
                  {alertCount}
                </span>
              )}
            </span>
            {label}
          </button>
        ))}
      </div>
    </>
  );
}
 