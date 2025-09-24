import { useEffect, useState } from "react";
import ProgressChart from "../components/ProgressChart";
import LearningStyle from "../components/LearningStyle";
import Recommendations from "../components/Recommendations";
import { getLearningOverview } from "../api";

export default function Dashboard() {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await getLearningOverview(); // mock API for now
        if (mounted) setOverview(res);
      } catch (e) {
        console.error(e);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, []);

  if (loading) {
    return <div className="p-6">Loading ...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      {/* Summary block */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 shadow">
          <div className="text-sm text-gray-500">Progress</div>
          <div className="text-2xl font-bold text-indigo-700">{overview.progressPercent}%</div>
          <div className="text-sm text-gray-500 mt-1">Materi selesai</div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow">
          <div className="text-sm text-gray-500">Avg Score</div>
          <div className="text-2xl font-bold text-indigo-700">{overview.averageScore}</div>
          <div className="text-sm text-gray-500 mt-1">Rata-rata kuis</div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow">
          <div className="text-sm text-gray-500">Prediksi Capai Target</div>
          <div className="text-2xl font-bold text-indigo-700">{Math.round(overview.prediction * 100)}%</div>
          <div className="text-sm text-gray-500 mt-1">Perkiraan minggu ini</div>
        </div>
      </div>

      {/* Narrative / Strava-like */}
      <div className="bg-white rounded-lg p-4 shadow">
        <h3 className="font-semibold text-gray-800">Insight Singkat</h3>
        <p className="text-gray-700 mt-2">{overview.insightNarrative}</p>
      </div>

      {/* Two column: Left charts + Right side info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg p-4 shadow">
          <h4 className="font-semibold text-gray-800 mb-3">Riwayat Skor</h4>
          <ProgressChart history={overview.history.map(h => ({ date: h.date, score: h.score }))} />
        </div>

        <aside className="space-y-6">
          <div className="bg-white rounded-lg p-4 shadow">
            <h4 className="font-semibold text-gray-800 mb-2">Gaya Belajar</h4>
            <LearningStyle learnerType={overview.learnerType} />
          </div>

          <div className="bg-white rounded-lg p-4 shadow">
            <h4 className="font-semibold text-gray-800 mb-2">Rekomendasi</h4>
            <Recommendations recs={overview.recommendations.map((r, i) => ({title: r.split(" - ")[0] ?? `Rekomendasi ${i+1}`, desc: r }))} />
          </div>
        </aside>
      </div>
    </div>
  );
}
