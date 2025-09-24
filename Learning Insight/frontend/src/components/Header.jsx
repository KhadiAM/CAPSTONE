import { useState } from "react";

export default function Header({ user, onLogout }) {
  const [open, setOpen] = useState(false);

  // Ambil inisial username
  const initials = user
    ? user.split(" ").map(w => w[0].toUpperCase()).join("")
    : "U";

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b bg-white">
      <h2 className="text-lg font-semibold">AI Learning Insight</h2>

      <div className="relative">
        {/* Profile + sapaan */}
        <div
          className="flex items-center gap-3 cursor-pointer select-none"
          onClick={() => setOpen(!open)}
        >
          <span className="text-gray-700">Hi, 👋 {user}</span>
          <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
            {initials}
          </div>
        </div>

        {/* Dropdown logout */}
        {open && (
          <div className="absolute right-0 mt-2 w-32 bg-white border rounded shadow-lg text-sm z-50">
            <button
              onClick={onLogout}
              className="block w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
