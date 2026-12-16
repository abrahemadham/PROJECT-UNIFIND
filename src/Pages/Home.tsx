import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Item } from "../Data/itemData";
import { getItems } from "../services/itemService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HomeItemCard from "../components/HomeItemCard";

function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getItems()
      .then((data) => { if (active) setItems(data.slice(0, 6)); })
      .catch(() => { if (active) setError("Failed to load recently reported items."); });
    return () => { active = false; };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-navy">
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-gray-200 bg-[#FDFCF6]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <span className="self-start rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-forest">Official Campus Lost & Found Hub</span>
              <h1 className="text-3xl font-bold leading-tight text-forest md:text-[44px]">Lost Something?<br />Find It Here.</h1>
              <p className="text-base leading-6 text-navy">UNIFIND replaces scattered social media posts with one organized campus platform. Report missing belongings, list items you found, and reconnect with fellow students quickly.</p>
              <div className="flex flex-wrap gap-4">
                <LinkButton href="/browse" className="bg-lime text-forest">Browse Items</LinkButton>
                <LinkButton href="/report-lost" className="bg-forest text-white">Report an Item</LinkButton>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
              <img src="https://res.cloudinary.com/kfywd4bj/image/upload/v1797438761/campus.png" alt="University campus" className="aspect-[16/10] w-full object-cover" />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div><h2 className="text-2xl font-bold text-forest md:text-[32px]">Recently Reported Items</h2><p className="mt-1 text-sm text-gray-600">Latest lost and found belongings posted by students across campus.</p></div>
            <a href="/browse" className="text-sm font-semibold text-forest">View all listings →</a>
          </div>
          {error && <p role="alert" className="mb-4 text-red-700">{error}</p>}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => <HomeItemCard key={item.id} item={item} />)}
          </div>
          {!error && items.length === 0 && <p className="py-8 text-center text-gray-600">No items have been reported yet.</p>}
        </section>

        <section className="border-t border-gray-200 bg-[#FDFCF6] py-12">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3">
            <FeatureCard image="/img/report.png" title="1. Report Lost or Found">Submit a quick form with the item name, category, campus location, date, and photo.</FeatureCard>
            <FeatureCard image="/img/searchfind.png" title="2. Browse & Filter">Search by keyword or filter between Lost and Found items.</FeatureCard>
            <FeatureCard image="/img/mail.webp" title="3. Contact & Reunite">Contact the student who reported the item and arrange to return it.</FeatureCard>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function LinkButton({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return <a href={href} className={`rounded-lg px-6 py-3 font-semibold hover:brightness-95 ${className}`}>{children}</a>;
}

function FeatureCard({ image, title, children }: { image: string; title: string; children: ReactNode }) {
  return <article className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-green-100"><img src={image} alt="" className="h-7 w-7 object-contain" /></div>
    <h3 className="text-lg font-semibold text-forest">{title}</h3>
    <p className="mt-2 text-sm text-navy">{children}</p>
  </article>;
}

export default Home;
