
import type { Item } from "../Data/itemData";

function HomeItemCard({ item }: { item: Item }) {

    return (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm flex flex-col h-full">

            <div className="relative aspect-4/3 bg-gray-100">

                {item.imageUrl ? (

                    <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover"
                    />

                ) : (

                    <div className="w-full h-full flex items-center justify-center">

                        No photo available

                    </div>

                )}

                <span className={
                    item.type === "Lost"
                    ? "absolute top-2 left-2 px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-semibold"
                    : "absolute top-2 left-2 px-3 py-1 rounded-full bg-green-100 text-forest text-xs font-semibold"
                }>

                    {item.type}

                </span>

            </div>

            <div className="p-4 flex flex-col gap-2 flex-1">

                <p className="text-xs uppercase font-semibold text-gray-500">

                    {item.category}

                </p>

                <h3 className="text-lg font-semibold text-forest">

                    {item.title}

                </h3>

                <p className="text-sm text-navy">

                    {item.location}

                </p>

                <p className="text-xs text-gray-500">

                    {item.date}

                </p>

                <a
                    href={"/item-details/" + item.id}
                    className="block bg-forest text-white text-center py-2.5 rounded-lg font-semibold mt-auto"
                >

                    View Details

                </a>

            </div>

        </div>
    );
}

export default HomeItemCard;
