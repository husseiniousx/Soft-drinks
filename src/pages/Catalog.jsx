import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DRINKS, CATEGORIES, BRANDS } from "../data/drinks";
import useCart from "../hooks/useCart";

export default function Catalog() {
  const { add } = useCart();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [sugarFree, setSugarFree] = useState("Any"); // Any | Yes | No
  const [sort, setSort] = useState("pop"); // pop | price-asc | price-desc | name

  const shown = useMemo(() => {
    let list = DRINKS.slice();
    const q = query.trim().toLowerCase();
    if (q) list = list.filter(d => d.name.toLowerCase().includes(q) || d.brand.toLowerCase().includes(q));
    if (category !== "All") list = list.filter(d => d.category === category);
    if (brand !== "All") list = list.filter(d => d.brand === brand);
    if (sugarFree !== "Any") list = list.filter(d => d.sugarFree === (sugarFree === "Yes"));
    if (sort === "price-asc") list.sort((a,b)=>a.price-b.price);
    if (sort === "price-desc") list.sort((a,b)=>b.price-a.price);
    if (sort === "name") list.sort((a,b)=>a.name.localeCompare(b.name));
    return list;
  }, [query, category, brand, sugarFree, sort]);

  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-bold">Shop Soft Drinks</h2>

      {/* controls */}
      <div className="grid gap-3 md:grid-cols-5">
        <input
          value={query} onChange={e=>setQuery(e.target.value)}
          placeholder="Search drink or brand…" className="border rounded px-3 py-2 md:col-span-2"
        />
        <select value={category} onChange={e=>setCategory(e.target.value)} className="border rounded px-3 py-2">
          <option>All</option>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={brand} onChange={e=>setBrand(e.target.value)} className="border rounded px-3 py-2">
          <option>All</option>
          {BRANDS.map(b => <option key={b}>{b}</option>)}
        </select>
        <select value={sugarFree} onChange={e=>setSugarFree(e.target.value)} className="border rounded px-3 py-2">
          <option>Any</option><option>Yes</option><option>No</option>
        </select>
        <select value={sort} onChange={e=>setSort(e.target.value)} className="border rounded px-3 py-2">
          <option value="pop">Featured</option>
          <option value="price-asc">Price ↑</option>
          <option value="price-desc">Price ↓</option>
          <option value="name">Name A→Z</option>
        </select>
      </div>

      {/* grid */}
      {shown.length === 0 ? (
        <div className="border rounded-xl p-8 bg-white text-center">No drinks found.</div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {shown.map(d => (
            <article key={d.id} className="bg-white border rounded-2xl overflow-hidden shadow">
              <Link to={`/product/${d.id}`}>
                <img src={d.image} alt={d.name} className="w-full aspect-square object-cover" loading="lazy"/>
              </Link>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{d.name}</h3>
                  <span className="font-bold">${d.price.toFixed(2)}</span>
                </div>
                <p className="text-sm text-slate-600">{d.brand} • {d.volumeMl}ml {d.sugarFree ? "• Sugar-free" : ""}</p>

                <div className="mt-3 flex gap-2">
                  <Link to={`/product/${d.id}`} className="border rounded px-3 py-1.5 hover:bg-slate-50">Details</Link>
                  <button onClick={()=>add(d.id,1)} className="bg-slate-900 text-white rounded px-3 py-1.5 hover:bg-slate-800">
                    Add to Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
