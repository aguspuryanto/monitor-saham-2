export function computeValuation(stock) {
  const price = stock.Last;
  const per = stock.Per;
  const pbr = stock.Pbr;
  const roe = stock.Roe;

  const BVPS = pbr ? price / pbr : null;
  const EPS = per ? price / per : null;

  // Fair multiples per sektor (dummy — bisa upgrade)
  const FairPER = 8;
  const FairPBV = 1.2;

  const intrinsicPER = EPS ? EPS * FairPER : null;
  const intrinsicPBV = BVPS ? BVPS * FairPBV : null;

  const intrinsic = [intrinsicPER, intrinsicPBV]
    .filter(Boolean)
    .reduce((a, b) => a + b, 0) /
    [intrinsicPER, intrinsicPBV].filter(Boolean).length;

  return {
    BVPS,
    EPS,
    intrinsic,
    buyShort: intrinsic * 0.95,
    buyMedium: intrinsic * 0.80,
    buyLong: intrinsic * 0.60,
  };
}