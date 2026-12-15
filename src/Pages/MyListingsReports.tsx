import { useEffect, useState } from "react";
import { getItems, deleteItem } from "../services/itemService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import type { Item } from "../Data/itemData";

function MyListingsReports() {
  const [items, setItems] = useState<Item[]>([]);
  const [activeTab, setActiveTab] = useState<"listings" | "reports">(
    "listings"
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await getItems();
        setItems(data);
      } catch (error) {
        setError("Could not load items.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await deleteItem(id);

      setItems((currentItems) =>
        currentItems.filter((item) => item.id !== id)
      );
    } catch (error) {
      setError("Could not delete this item.");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-navy">
    <Navbar />
    <main className="mx-auto min-h-screen w-full max-w-5xl flex-1 px-6 py-8">
      {/* Page Heading */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold text-forest-green">
            My Listings & Reports
          </h1>
          <p className="mt-2 text-light-on-surface-variant">
            Manage items you have posted and check the status of your reports.
          </p>
        </div>

        <a
          href="/report-lost"
          className="rounded bg-lime-green px-5 py-3 text-center font-semibold text-on-lime-green hover:bg-light-secondary-container"
        >
          + New Listing
        </a>
      </div>

      {/* Tabs */}
      <div className="mb-6 inline-grid grid-cols-2 gap-2 rounded border border-light-outline-variant bg-light-surface-container-high p-1">
        <button
          type="button"
          onClick={() => setActiveTab("listings")}
          className={`rounded px-5 py-2 font-semibold ${
            activeTab === "listings"
              ? "bg-forest-green text-white"
              : "text-navy-blue hover:bg-light-surface-container"
          }`}
        >
          My Listings
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("reports")}
          className={`rounded px-5 py-2 font-semibold ${
            activeTab === "reports"
              ? "bg-forest-green text-white"
              : "text-navy-blue hover:bg-light-surface-container"
          }`}
        >
          My Reports
        </button>
      </div>

      {error && (
        <p className="mb-5 rounded bg-lost-bg p-3 text-on-lost-bg">
          {error}
        </p>
      )}

      {/* My Listings */}
      {activeTab === "listings" && (
        <section className="flex flex-col gap-4">
          {loading ? (
            <p className="py-8 text-center text-navy-blue">
              Loading items...
            </p>
          ) : items.length === 0 ? (
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container p-8 text-center">
              <h2 className="text-xl font-bold text-forest-green">
                No listings yet
              </h2>
              <p className="mt-2 text-light-on-surface-variant">
                You have not posted any items.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-lg border border-light-outline-variant bg-light-surface-container p-4 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-20 w-24 rounded object-cover"
                    />
                  ) : (
                    <div className="flex h-20 w-24 items-center justify-center rounded bg-light-surface-container-high text-sm text-navy-blue">
                      No image
                    </div>
                  )}

                  <div>
                    <div className="mb-2 flex flex-wrap gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          item.type === "Lost"
                            ? "bg-lost-bg text-on-lost-bg"
                            : "bg-found-bg text-on-found-bg"
                        }`}
                      >
                        {item.type}
                      </span>

                      <span className="rounded-full bg-light-primary-container px-3 py-1 text-xs font-semibold text-light-on-primary-container">
                        Active
                      </span>
                    </div>

                    <h2 className="font-bold text-forest-green">
                      {item.title}
                    </h2>

                    <p className="mt-1 text-sm text-light-on-surface-variant">
                      {item.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="rounded border border-light-outline px-4 py-2 text-sm font-semibold text-light-error hover:bg-light-error-container"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      )}

      {/* My Reports */}
      {activeTab === "reports" && (
        <section className="overflow-x-auto rounded-lg border border-light-outline-variant bg-light-surface-container">
          <table className="w-full text-left">
            <thead className="border-b border-light-outline-variant bg-light-surface-container-low">
              <tr>
                <th className="px-4 py-3 text-navy-blue">Report Title</th>
                <th className="px-4 py-3 text-navy-blue">Related Item</th>
                <th className="px-4 py-3 text-navy-blue">Date</th>
                <th className="px-4 py-3 text-navy-blue">Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-light-on-surface-variant">
                  No reports are saved yet.
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      )}
    </main>
    <Footer />
    </div>
  );
}

export default MyListingsReports;