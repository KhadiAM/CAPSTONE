// src/api.js
// MOCK API used by frontend so UI works without backend.
// When backend & ML are ready, replace implementations with real fetch/axios calls.

export async function getLearningOverview() {
  // simulate network latency
  await new Promise((r) => setTimeout(r, 200));
  return {
    user: "Mahasiswa 7",
    progressPercent: 72,
    averageScore: 82,
    productivity: "Malam Hari",
    prediction: 0.87,
    learnerType: {
      label: "Reflective Learner",
      description:
        "Kamu sering mengulang materi dan mendalami setiap topik. Cocok dengan sesi belajar panjang sekaligus review berkala.",
    },
    insightNarrative:
      "Kamu menunjukkan pola belajar reflektif: durasi panjang dan pengulangan. Fokus pada latihan praktis setelah review akan meningkatkan retention.",
    recommendations: [
      "Review materi Algoritma Dasar — fokus pada konsep O(log n).",
      "Kerjakan 1 kuis mini setiap hari selama 15 menit.",
      "Tonton video praktek coding untuk topik React hooks.",
    ],
    history: [
      { date: "2025-09-01", score: 70 },
      { date: "2025-09-02", score: 75 },
      { date: "2025-09-03", score: 80 },
      { date: "2025-09-04", score: 85 },
      { date: "2025-09-05", score: 90 },
    ],
  };
}

/* ===== Example of how to switch to real backend:
export async function getLearningOverview() {
  const res = await fetch("http://localhost:8000/learning-insight");
  if (!res.ok) throw new Error("failed to fetch");
  return res.json();
}
*/
