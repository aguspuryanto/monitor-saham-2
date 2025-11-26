// import Image from "next/image";
import { getStocks } from "../lib/api";
import StockList from "../components/StockList";

export default async function Home() {
  const stocks = await getStocks();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">📊 Indonesia Stock Screener</h1>
      <StockList stocks={stocks} />
    </main>
  );
}
