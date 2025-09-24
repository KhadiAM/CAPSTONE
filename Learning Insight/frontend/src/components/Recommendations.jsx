export default function Recommendations({ recs }) {
  const defaultRecos = [
    { title: "Review materi Algoritma Dasar", desc: "Fokus di complexity dan implementasi." },
    { title: "Video: React Hooks Praktis", desc: "Tonton video 15 menit + latihan." },
    { title: "Kuis harian: 10 soal", desc: "Bangun konsistensi scoring." },
  ];
  const list = recs ?? defaultRecos;

  return (
    <div className="grid md:grid-cols-3 gap-4">
      {list.map((r, i) => (
        <div key={i} className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition">
          <h4 className="font-semibold text-gray-800">{r.title}</h4>
          <p className="text-sm text-gray-600 mt-2">{r.desc}</p>
        </div>
      ))}
    </div>
  );
}
