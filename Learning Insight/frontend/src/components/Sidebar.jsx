// Sidebar without external icon libs (simple SVGs)
import { Link } from "react-router-dom";

function IconHome() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="inline-block">
      <path d="M3 10L12 3l9 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5 21h14a1 1 0 0 0 1-1V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 21V12h6v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function IconChart() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="4" height="14" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="10" y="8" width="4" height="9" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="17" y="12" width="4" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/></svg>
  );
}
function IconBook() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 19.5A2.5 2.5 0 0 1 5.5 17H20" stroke="currentColor" strokeWidth="1.5"/><path d="M3 4.5A2.5 2.5 0 0 1 5.5 7H20" stroke="currentColor" strokeWidth="1.5"/></svg>
  );
}
function IconSettings() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 15.5A3.5 3.5 0 1 0 12 8.5a3.5 3.5 0 0 0 0 7z" stroke="currentColor" strokeWidth="1.5"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06A2 2 0 0 1 2.3 16.9l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09c.61 0 1.12-.43 1.51-1a1.65 1.65 0 0 0-.33-1.82L4.3 3.7A2 2 0 0 1 7.13.87l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V1a2 2 0 0 1 4 0v.09c.61 0 1.12.43 1.51 1 .39.58 1 .97 1.82.33l.06-.06A2 2 0 0 1 21 7.13l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.47.11.9.36 1.22.68.32.32.57.75.68 1.22H21a2 2 0 0 1 0 4h-.09z" stroke="currentColor" strokeWidth="1.0"/></svg>
  );
}

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen p-6 hidden md:block">
      <h1 className="text-2xl font-bold text-indigo-600 mb-8">LearningApp</h1>
      <nav className="flex flex-col space-y-3 text-sm">
        <Link to="/" className="flex items-center gap-3 text-gray-700 hover:text-indigo-600">
          <IconHome /> <span>Dashboard</span>
        </Link>
        <Link to="/insights" className="flex items-center gap-3 text-gray-700 hover:text-indigo-600">
          <IconBook /> <span>Insights</span>
        </Link>
        <Link to="/progress" className="flex items-center gap-3 text-gray-700 hover:text-indigo-600">
          <IconChart /> <span>Progress</span>
        </Link>
        <Link to="/settings" className="flex items-center gap-3 text-gray-700 hover:text-indigo-600">
          <IconSettings /> <span>Settings</span>
        </Link>
      </nav>

      <div className="mt-auto text-xs text-gray-400">
        © 2025 LearningApp
      </div>
    </aside>
  );
}
