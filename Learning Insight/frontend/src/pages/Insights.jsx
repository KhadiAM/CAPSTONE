export default function Insights() {
  return (
    <div className="p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-2">Insights Detail</h3>
      <p className="text-gray-600">Halaman ini akan menampilkan analitik mendalam (clustering, pola waktu belajar, dsb.).</p>

      <div className="mt-6 bg-white rounded-lg p-4 shadow">
        <h4 className="font-medium mb-2">Contoh insight</h4>
        <ul className="list-disc pl-6 text-gray-700 space-y-1">
          <li>Cluster: Consistent / Fast / Reflective</li>
          <li>Waktu produktif: Malam hari</li>
          <li>Topik yang perlu review: Algoritma Dasar</li>
        </ul>
      </div>
    </div>
  );
}
