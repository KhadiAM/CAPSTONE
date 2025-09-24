import { useState } from "react";

export default function Settings() {
  const [language, setLanguage] = useState("Indonesia");
  const [mode, setMode] = useState("Light");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simpan ke localStorage (sementara)
    localStorage.setItem("settings", JSON.stringify({ language, mode }));

    alert("Pengaturan tersimpan ✅");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Pengaturan</h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow rounded-xl p-6 space-y-4"
      >
        <div>
          <label className="block font-medium mb-1">Bahasa</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full border rounded-lg p-2"
          >
            <option>Indonesia</option>
            <option>English</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-1">Mode Tampilan</label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="w-full border rounded-lg p-2"
          >
            <option>Light</option>
            <option>Dark</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Simpan
        </button>
      </form>
    </div>
  );
}
