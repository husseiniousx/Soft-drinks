// simple SVG bottle generator -> data URL
function bottleSVG({ name, color1 = "#0ea5e9", color2 = "#0369a1" }) {
  const label = (name || "Drink").slice(0, 12);
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${color1}"/>
      <stop offset="100%" stop-color="${color2}"/>
    </linearGradient>
    <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-opacity="0.25"/>
    </filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <!-- bottle -->
  <g filter="url(#s)" transform="translate(160,40)">
    <rect x="50" y="0" width="60" height="40" rx="8" fill="#ffffffcc"/>
    <rect x="25" y="40" width="110" height="310" rx="30" fill="white"/>
    <rect x="35" y="130" width="90" height="90" rx="8" fill="${color1}22"/>
    <text x="80" y="185" text-anchor="middle" font-family="Segoe UI, Arial" font-size="20" font-weight="700" fill="#111">
      ${label}
    </text>
    <rect x="25" y="350" width="110" height="20" rx="6" fill="#00000022"/>
  </g>
</svg>`.trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const C = {
  SODA: "Soda",
  JUICE: "Juice",
  ENERGY: "Energy",
  WATER: "Water",
};

export const DRINKS = [
  { id: "cola-classic", name: "Cola Classic", brand: "FizzCo", category: C.SODA, sugarFree: false, price: 1.49, volumeMl: 330, colors: ["#ef4444", "#991b1b"] },
  { id: "cola-zero", name: "Cola Zero", brand: "FizzCo", category: C.SODA, sugarFree: true, price: 1.59, volumeMl: 330, colors: ["#111827", "#374151"] },
  { id: "orange-spark", name: "Orange Spark", brand: "Sunny", category: C.SODA, sugarFree: false, price: 1.29, volumeMl: 330, colors: ["#f59e0b", "#b45309"] },
  { id: "lemon-fizz", name: "Lemon Fizz", brand: "Sunny", category: C.SODA, sugarFree: true, price: 1.29, volumeMl: 330, colors: ["#facc15", "#a16207"] },
  { id: "apple-press", name: "Apple Press", brand: "Orchard", category: C.JUICE, sugarFree: false, price: 1.99, volumeMl: 350, colors: ["#22c55e", "#15803d"] },
  { id: "mango-rush", name: "Mango Rush", brand: "Orchard", category: C.JUICE, sugarFree: false, price: 2.19, volumeMl: 350, colors: ["#f59e0b", "#b45309"] },
  { id: "berry-blast", name: "Berry Blast", brand: "PowerUp", category: C.ENERGY, sugarFree: false, price: 2.49, volumeMl: 250, colors: ["#a78bfa", "#6d28d9"] },
  { id: "power-zero", name: "Power Zero", brand: "PowerUp", category: C.ENERGY, sugarFree: true, price: 2.59, volumeMl: 250, colors: ["#0ea5e9", "#0369a1"] },
  { id: "spring-still", name: "Spring Still", brand: "Crystal", category: C.WATER, sugarFree: true, price: 0.99, volumeMl: 500, colors: ["#60a5fa", "#1d4ed8"] },
  { id: "spring-spark", name: "Spring Sparkling", brand: "Crystal", category: C.WATER, sugarFree: true, price: 1.19, volumeMl: 500, colors: ["#14b8a6", "#0f766e"] },
].map(d => ({ ...d, image: bottleSVG({ name: d.name, color1: d.colors[0], color2: d.colors[1] }) }));

export const CATEGORIES = Object.values(C);
export const BRANDS = Array.from(new Set(DRINKS.map(d => d.brand)));
