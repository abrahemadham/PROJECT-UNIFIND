import type { Item } from "../Data/itemData";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function ItemDetails({ item }: { item: Item }) {

    return (
        <div className="min-h-screen flex flex-col bg-ivory text-navy">

            <Navbar />

            <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8">

                <a
                    href="/browse"
                    className="text-sm font-semibold text-forest"
                >
                    ← Back to Browse Items
                </a>

                {/* Item Details Card */}

                <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-2 mt-6">

                    {/* Item Image */}

                    <div className="bg-gray-100">

                        {item.imageUrl ? (

                            <img
                                src={item.imageUrl}
                                alt={item.title}
                                className="w-full h-full min-h-72 max-h-96 object-cover"
                            />

                        ) : (

                            <div className="h-full min-h-72 flex items-center justify-center">

                                No photo available

                            </div>

                        )}

                    </div>

                    {/* Item Information */}

                    <div className="p-6 md:p-8 flex flex-col gap-6">

                        <div>

                            <div className="flex flex-wrap items-center gap-2">

                                <span className={
                                    item.type === "Lost"
                                    ? "bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-semibold"
                                    : "bg-green-100 text-forest px-3 py-1 rounded-full text-xs font-semibold"
                                }>

                                    {item.type}

                                </span>

                                <span className="text-xs font-semibold text-gray-600 uppercase">

                                    {item.category}

                                </span>

                            </div>

                            <h1 className="text-3xl font-bold text-forest mt-3">

                                {item.title}

                            </h1>

                        </div>

                        <p className="text-base leading-6">

                            {item.description}

                        </p>

                        {/* Location and Date */}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FDFCF6] border border-gray-200 rounded-lg p-4">

                            <div>

                                <p className="text-xs text-gray-600 font-semibold uppercase">

                                    Location

                                </p>

                                <p className="text-sm mt-1">

                                    {item.location}

                                </p>

                            </div>

                            <div>

                                <p className="text-xs text-gray-600 font-semibold uppercase">

                                    Date Reported

                                </p>

                                <p className="text-sm mt-1">

                                    {item.date}

                                </p>

                            </div>

                        </div>

                        {/* Reporter Information */}

                        <div className="border-t border-gray-200 pt-4">

                            <h2 className="text-xs font-semibold uppercase text-gray-600 mb-2">

                                Reported By

                            </h2>

                            <div className="flex items-center gap-3">

                                <div className="w-10 h-10 rounded-full bg-forest text-white flex items-center justify-center font-semibold">

                                    {item.contactName[0]}

                                </div>

                                <div>

                                    <p className="font-semibold text-forest">

                                        {item.contactName}

                                    </p>

                                    <p className="text-xs text-gray-600">

                                        {item.contactEmail}

                                    </p>

                                </div>

                            </div>

                        </div>

                        <a
                            href={"/contact-owner/" + item.id}
                            className="block bg-lime text-forest text-center font-semibold rounded-lg px-6 py-3 mt-auto"
                        >

                            Contact Owner

                        </a>

                    </div>

                </div>

            </main>

            <Footer />

        </div>
    );
}

export default ItemDetails;