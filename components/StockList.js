"use client";

import { useState, useMemo } from "react";
import StockCard from "./StockCard";

export default function StockList({ stocks }) {
  const [query, setQuery] = useState("");

  const filteredStocks = useMemo(
    () =>
      stocks.filter((item) =>
        (item.Code || "")
          .toString()
          .toLowerCase()
          .includes(query.toLowerCase())
      ),
    [stocks, query]
  );

  return (
    <div className="space-y-4">
      <input
        type="text"
        placeholder="Cari kode saham (misal: BBCA)..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStocks.map((item) => (
          <StockCard key={item.Code} item={item} />
        ))}
      </div>
    </div>
  );
}