import { useEffect, useState, type ReactNode } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HomeItemCard from "../components/HomeItemCard";
import { useItems } from "../hooks/useItems";
import { getSiteAssets, type SiteAsset } from "../services/itemService";

function Home() {
  const { items, error } = useItems();
  const [siteAssets, setSiteAssets] = useState<SiteAsset[]>([]);
  const [assetsError, setAssetsError] = useState("");
  const recentItems = items.slice(0, 6);

  useEffect(() => {
    let active = true;
    getSiteAssets()
      .then((assets) => {
        if (active) setSiteAssets(assets);
      })
      .catch(() => {
        if (active) setAssetsError("Could not load homepage images.");
      });
    return () => {
      active = false;
    };
  }, []);

  const assetUrl = (title: string) =>
    siteAssets.find((asset) => asset.title === title)?.imageUrl ?? "";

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
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-sm">
              {assetUrl("Campus Hero") && (
                <img src={assetUrl("Campus Hero")} alt="University campus" className="aspect-[16/10] w-full object-cover" />
              )}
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
            {recentItems.map((item) => <HomeItemCard key={item.id} item={item} />)}
          </div>
          {!error && recentItems.length === 0 && <p className="py-8 text-center text-gray-600">No items have been reported yet.</p>}
        </section>

        <section className="border-t border-gray-200 bg-[#FDFCF6] py-12">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
            <header className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-forest md:text-[32px]">How UNIFIND Works</h2>
              <p className="mt-2 text-sm text-gray-600">Three simple steps to reunite students with their belongings.</p>
            </header>
            {assetsError && <p role="alert" className="mb-4 text-sm text-red-700">{assetsError}</p>}
            <div className="grid w-full min-w-0 grid-cols-1 items-stretch gap-5 sm:grid-cols-3">
              <FeatureCard image={assetUrl("Report")} iconBackground="bg-[#DDF0E1]" title="1. Report Lost or Found">
                Submit a quick form with the item name, category, campus location, date, and an optional photo.
              </FeatureCard>
              <FeatureCard image={assetUrl("Search")} iconBackground="bg-[#E5F3D8]" title="2. Browse & Filter">
                Search by keyword, filter by item category, or switch between Lost and Found listings in seconds.
              </FeatureCard>
              <FeatureCard image={assetUrl("Contact")} iconBackground="bg-[#F5E5C9]" title="3. Contact & Reunite">
                Reach out directly to the student who reported the item via email or the simple contact form.
              </FeatureCard>
            </div>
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

function FeatureCard({ image, iconBackground, title, children }: { image: string; iconBackground: string; title: string; children: ReactNode }) {
  return (
    <article className="w-full min-w-0 min-h-[190px] rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className={`mb-4 flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg ${iconBackground}`}>
        {image && <img src={image} alt="" className="h-full w-full scale-[1.45] object-cover" />}
      </div>
      <h3 className="break-words text-lg font-semibold leading-6 text-forest">{title}</h3>
      <p className="mt-2 break-words text-sm leading-5 text-gray-600">{children}</p>
    </article>
  );
}

export default Home;
