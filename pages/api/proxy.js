import axios from "axios";
import fs from "fs";
import path from "path";

export default async function handler(req, res) {
  const url =
    "https://pasardana.id/api/StockSearchResult/GetAll?pageBegin=0&pageLength=1000&sortField=Code&sortOrder=ASC";

  // Format nama file: pasardana-stock-YYYY-MM-DD.json
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const fileName = `pasardana-stock-${yyyy}-${mm}-${dd}.json`;

  // Simpan di folder .cache (atau bisa ganti)
  const cacheDir = path.join(process.cwd(), "pages/data");
  const filePath = path.join(cacheDir, fileName);

  try {
    // Pastikan folder cache ada
    if (!fs.existsSync(cacheDir)) {
      fs.mkdirSync(cacheDir, { recursive: true });
    }

    // Kalau file cache hari ini sudah ada → baca dan return
    if (fs.existsSync(filePath)) {
      const cached = fs.readFileSync(filePath, "utf-8");
      const data = JSON.parse(cached);
      return res.status(200).json(data);
    }

    // Kalau belum ada cache → fetch ke API eksternal
    const r = await axios.get(url);

    // Simpan ke file cache
    fs.writeFileSync(filePath, JSON.stringify(r.data), "utf-8");

    // Kirim ke client
    return res.status(200).json(r.data);
  } catch (err) {
    console.error("proxy error:", err.message);
    return res.status(500).json({ error: "API error", detail: err.message });
  }
}