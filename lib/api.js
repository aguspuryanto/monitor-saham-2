const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function getStocks() {
  const res = await fetch(`${BASE_URL}/api/proxy`, { cache: "no-store" });
  const data = await res.json();
  const raw = data || [];
  console.log(raw);

  return raw.map((s) => ({
    Code: s.Code,
    Name: s.Name,
    Last: s.Last,
    Pbr: s.Pbr,
    Per: s.Per ?? s.PerAnnualized,
    Roe: s.Roe ?? 0,
    Capitalization: s.Capitalization,
    Sector: s.NewSectorName,
    BVPS: s.Pbr ? s.Last / s.Pbr : null,
    Shares:
      s.Capitalization && s.Last ? s.Capitalization / s.Last : null,
  }));
}