export default function StockCard({ item }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
      <h2 className="text-lg font-bold">{item.Code} - {item.Name}</h2>

      <p className="text-sm text-gray-500">{item.NewSectorName}</p>

      <div className="mt-3">
        <p>Price: <strong>{item.Last.toLocaleString()}</strong></p>
        <p>PBR: {item.Pbr}</p>
        <p>ROE: {(item.Roe * 100).toFixed(2)}%</p>
      </div>
    </div>
  );
}