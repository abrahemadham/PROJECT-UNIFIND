import { useState, useEffect } from "react";
import type { Item } from "../Data/itemData";
import { getItems } from "../services/itemService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HomeItemCard from "../components/HomeItemCard";

function Home() {
const [items, setItems] = useState<Item[]>([]);
const [error, setError] = useState("");

useEffect(() => {

    async function loadItems() {

        try {
            const data = await getItems();
            setItems(data);
        } catch {
            setError("Failed to load items");
        }

    }

    loadItems();

}, []);
    return (
        <div className="min-h-screen flex flex-col bg-ivory text-navy">

            <Navbar />

            <main className="flex-1">

                {/* Hero Section */}

                <section className="bg-[#FDFCF6] border-b border-gray-200">

                    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

                        <div className="flex flex-col gap-4">

                            <span className="self-start bg-green-100 text-forest px-3 py-1 rounded-full text-xs font-semibold">

                                Official Campus Lost & Found Hub

                            </span>

                            <h1 className="text-3xl md:text-[44px] font-bold leading-tight text-forest">

                                Lost Something? 
                                <br />
                                Find It Here.

                            </h1>

                            <p className="text-base leading-6 text-navy">

                                UNIFIND replaces scattered social media posts
                                with one organized campus platform. Report
                                missing belongings, list items you found, and
                                reconnect with fellow students quickly.

                            </p>

                            <div className="flex flex-wrap gap-4">

                                <a
                                    href="/browse"
                                    className="bg-lime text-forest px-6 py-3 rounded-lg font-semibold hover:bg-green-400"
                                >
                                    Browse Items
                                </a>

                                <a
                                    href="/report-lost"
                                    className="bg-forest text-white px-6 py-3 rounded-lg font-semibold"
                                >
                                    Report an Item
                                </a>

                            </div>

                        </div>

                        <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

                            <img
                               src="/images/campus.webp"
                                alt="University campus"
                                className="w-full aspect-16/10 object-cover"
                            />

                        </div>

                    </div>

                </section>

                {/* Recently Reported Items */}

                <section className="max-w-7xl mx-auto px-6 py-12">

                    <div className="flex flex-wrap items-end justify-between gap-4 mb-8">

                        <div>

                            <h2 className="text-2xl md:text-[32px] font-bold text-forest">

                                Recently Reported Items

                            </h2>

                            <p className="text-sm text-gray-600 mt-1">

                                Latest lost and found belongings posted
                                by students across campus.

                            </p>

                        </div>

                        <a
                            href="/browse"
                            className="text-forest text-sm font-semibold"
                        >
                            View all listings →
                        </a>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

{error && <p>{error}</p>}

{items.map((item) => (
    <HomeItemCard key={item.id} item={item} />
))}

                    </div>

                </section>

                {/* How UNIFIND Works */}

                <section className="bg-[#FDFCF6] border-t border-gray-200 py-12">

                    <div className="max-w-7xl mx-auto px-6">









                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">

                              <div className="w-11 h-11 bg-green-100 rounded-lg flex items-center justify-center mb-3">
<img src="/images/report.png" alt="Report" className="w-7 h-7" />
</div>
                                <h3 className="text-lg font-semibold text-forest">

                                    1. Report Lost or Found

                                </h3>

                                <p className="text-sm text-navy mt-2">

                                    Submit a quick form with the item name,
                                    category, campus location, date, and photo.

                                </p>

                            </div>

                            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">

                               <div className="w-11 h-11 bg-[#D1FFA0] rounded-lg flex items-center justify-center mb-3">

    <img
       src="/images/searchfind.png"
        alt="Search"
     className="w-full h-full object-contain scale-250"
    />

</div>

                                <h3 className="text-lg font-semibold text-forest">

                                    2. Browse & Filter

                                </h3>

                                <p className="text-sm text-navy mt-2">

                                    Search by keyword or filter between
                                    Lost and Found items.

                                </p>

                            </div>

                            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">

                               <div className="w-11 h-11 bg-gold rounded-lg flex items-center justify-center mb-3">

    <img
        src="/images/mail.webp"
        alt="Contact"
        className="w-7 h-7 object-contain"
    />

</div>

                                <h3 className="text-lg font-semibold text-forest">

                                    3. Contact & Reunite

                                </h3>

                                <p className="text-sm text-navy mt-2">

                                    Contact the student who reported the item
                                    and arrange to return it.

                                </p>

                            </div>

                        </div>

                    </div>

                </section>

            </main>

            <Footer />

        </div>
    );
}

export default Home;
