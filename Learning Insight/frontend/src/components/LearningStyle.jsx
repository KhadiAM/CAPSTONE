function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl border bg-white shadow-md ${className}`}>
      {children}
    </div>
  );
}

function CardContent({ children, className = "" }) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}

export default function LearningStyle({ styles = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {Array.isArray(styles) && styles.length > 0 ? (
        styles.map((style, idx) => (
          <Card key={idx}>
            <CardContent>
              <h3 className="text-lg font-semibold">{style.name || "Unknown"}</h3>
              <p className="text-gray-600">
                {style.description || "No description available."}
              </p>
            </CardContent>
          </Card>
        ))
      ) : (
        <p className="text-gray-500 italic">Belum ada data learning style.</p>
      )}
    </div>
  );
}
