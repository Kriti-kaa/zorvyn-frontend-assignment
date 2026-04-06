import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useStore } from '../../store/useStore';

const NAV = [
  { to: '/',             icon: '⊞', label: 'Dashboard'    },
  { to: '/transactions', icon: '⇄', label: 'Transactions' },
  { to: '/insights',     icon: '◈', label: 'Insights'     },
];

export default function Layout({ children }) {
  const { role, setRole } = useStore();
  const [open, setOpen]   = useState(false);
  const {  darkMode, toggleDarkMode } = useStore();
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* ── Sidebar ──────────────────────────────── */}
      <aside
        className={`
        fixed top-0 left-0 h-full w-56 bg-white border-r border-gray-100 z-30 flex flex-col
        transition-transform duration-200
        ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
      `}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-gray-100">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            F
          </div>
          <span className="font-semibold text-sm text-gray-900 tracking-tight">
            FinanceOS
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5">
          {NAV.map(({ to, icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `sidebar-link${isActive ? " active" : ""}`
              }
            >
              <span className="w-5 text-center text-base">{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-4 pb-3">
          <button
            onClick={toggleDarkMode}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 dark:text-gray-400 border border-gray-100 dark:border-gray-700 transition-colors"
          >
            <span>{darkMode ? "☀ Light mode" : "☾ Dark mode"}</span>
            <span
              className={`w-8 h-4 rounded-full transition-colors flex items-center px-0.5 ${darkMode ? "bg-indigo-500" : "bg-gray-200"}`}
            >
              <span
                className={`w-3 h-3 rounded-full bg-white transition-transform ${darkMode ? "translate-x-4" : "translate-x-0"}`}
              />
            </span>
          </button>
        </div>
        {/* Role switcher */}
        <div className="p-4 border-t border-gray-100">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-2">
            Role
          </p>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full input-base py-1.5 text-xs"
          >
            <option value="viewer">👁 Viewer</option>
            <option value="admin">⚡ Admin</option>
          </select>
          <p
            className={`text-[11px] mt-1.5 ${role === "admin" ? "text-indigo-500" : "text-gray-400"}`}
          >
            {role === "admin" ? "Full edit access enabled" : "Read-only mode"}
          </p>
        </div>
      </aside>

      {/* ── Main ─────────────────────────────────── */}
      <div className="flex-1 lg:ml-56 flex flex-col">
        {/* mobile header */}
        <header className="lg:hidden sticky top-0 z-10 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
              F
            </div>
            <span className="font-semibold text-sm text-gray-900">
              FinanceOS
            </span>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 text-lg"
          >
            ☰
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
