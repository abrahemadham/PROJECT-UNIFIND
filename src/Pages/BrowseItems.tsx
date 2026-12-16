import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getItems } from "../services/itemService";
import { ITEM_CATEGORIES } from "../Data/itemCategories";
import type { Item } from "../Data/itemData";

function BrowseItems() {
  const [items, setItems] = useState<Item[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [type, setType] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getItems()
      .then((data) => { if (active) setItems(data); })
      .catch(() => { if (active) setError("Could not load items. Please try again."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const filteredItems = items.filter((item) => {
    const query = search.trim().toLowerCase();
    const matchesSearch = [item.title, item.description, item.location, item.category]
      .some((value) => value.toLowerCase().includes(query));
    return matchesSearch
      && (category === "All" || item.category === category)
      && (type === "All" || item.type === type);
  });

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-navy">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div><h1 className="text-3xl font-bold text-forest">Browse Items</h1><p className="mt-2 text-gray-600">Search lost and found belongings reported across university buildings.</p></div>
          <Link to="/report-lost" className="rounded bg-lime px-5 py-3 text-center font-semibold text-forest">+ Report an Item</Link>
        </div>

        <section className="mb-8 grid grid-cols-1 gap-4 rounded-lg border border-gray-200 bg-white p-5 md:grid-cols-3">
          <label className="font-semibold">Search items<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name, description, or location..." className="mt-2 w-full rounded border border-gray-300 px-3 py-3 font-normal" /></label>
          <label className="font-semibold">Category<select value={category} onChange={(event) => setCategory(event.target.value)} className="mt-2 w-full rounded border border-gray-300 bg-white px-3 py-3 font-normal"><option value="All">All Categories</option>{ITEM_CATEGORIES.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
          <label className="font-semibold">Lost / Found<select value={type} onChange={(event) => setType(event.target.value)} className="mt-2 w-full rounded border border-gray-300 bg-white px-3 py-3 font-normal"><option value="All">All Types</option><option value="Lost">Lost</option><option value="Found">Found</option></select></label>
        </section>

        <p className="mb-5">Showing {filteredItems.length} of {items.length} items</p>
        {loading ? <p className="py-10 text-center">Loading items...</p> : error ? <p role="alert" className="rounded bg-red-100 p-4 text-red-700">{error}</p> : filteredItems.length === 0 ? (
          <div className="rounded-lg border border-gray-200 bg-white p-10 text-center"><h2 className="mb-2 text-xl font-bold text-forest">No matching items found</h2><p className="text-gray-600">Try changing your search or filters.</p><button onClick={() => { setSearch(""); setCategory("All"); setType("All"); }} className="mt-5 rounded bg-lime px-5 py-2 font-semibold text-forest">Clear Filters</button></div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                <div className="h-52 bg-gray-100">
                  {item.imageUrl ? <img src={item.imageUrl} alt={item.title} className="h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = "none"; }} /> : <div className="flex h-full items-center justify-center text-sm text-gray-500">No image available</div>}
                </div>
                <div className="p-5">
                  <span className={`rounded-full px-3 py-1 text-sm font-semibold ${item.type === "Lost" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}`}>{item.type}</span>
                  <p className="mt-3 text-sm text-gray-500">{item.category}</p>
                  <h2 className="mt-1 text-xl font-bold text-forest">{item.title}</h2>
                  <p className="mt-3 text-sm">{item.description}</p>
                  <p className="mt-3 text-sm text-gray-500">Location: {item.location}</p>
                  <p className="mt-1 text-sm text-gray-500">Date: {item.date}</p>
                  <Link to={`/item-details/${item.id}`} className="mt-5 block rounded bg-forest px-4 py-3 text-center font-semibold text-white">View Details</Link>
                  <Link to={`/contact-owner/${item.id}`} className="mt-2 block rounded border border-forest px-4 py-3 text-center font-semibold text-forest">Contact Owner</Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default BrowseItems;
