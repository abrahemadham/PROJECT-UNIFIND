import { useEffect, useState, type FormEvent } from "react";
import { useParams, Link } from "react-router-dom";
import type { Item } from "../Data/itemData";
import { getItemById } from "../services/itemService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ContactOwner = () => {
  const { id = "" } = useParams();
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    let active = true;
    getItemById(id).then((data) => { if (active) setItem(data); })
      .catch(() => { if (active) setError("Could not load the item or its owner details."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!item) return;
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`UNIFIND: Regarding ${item.title}`);
    const body = encodeURIComponent(`From: ${String(data.get("name"))} (${String(data.get("email"))})\n\n${String(data.get("message"))}`);
    window.location.href = `mailto:${item.contactEmail}?subject=${subject}&body=${body}`;
    setSuccess(true);
  }

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-navy"><Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-8">
        <Link to={`/item-details/${id}`} className="mb-6 inline-flex font-semibold text-forest">← Back to Item Details</Link>
        <h1 className="mt-5 text-3xl font-bold text-forest">Contact Owner</h1>
        <p className="mt-2 text-sm text-gray-600">Contact the student who reported this item.</p>
        {loading ? <p className="mt-8">Loading item details...</p> : error ? <p className="mt-8 rounded bg-red-100 p-4 text-red-700">{error}</p> : item && (
          <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <aside className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm lg:col-span-5">
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md bg-gray-100">{item.imageUrl ? <img src={item.imageUrl} alt={item.title} className="h-full w-full object-contain" /> : <span>No image available</span>}</div>
              <span className={`self-start rounded-full px-3 py-1 text-xs font-semibold ${item.type === "Lost" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}`}>{item.type}</span>
              <h2 className="text-lg font-bold text-forest">{item.title}</h2><p className="text-sm text-gray-600">Item ID: {item.id}</p>
              <div className="border-t border-gray-200 pt-4"><p className="text-xs font-semibold uppercase text-gray-500">Reporter</p><p className="font-semibold">{item.contactName}</p><p className="mt-3 text-xs font-semibold uppercase text-gray-500">Email</p><a className="break-all text-sm text-forest underline" href={`mailto:${item.contactEmail}`}>{item.contactEmail}</a><a href={`mailto:${item.contactEmail}`} className="mt-4 block rounded bg-forest px-4 py-2.5 text-center font-semibold text-white">Open Email App</a></div>
            </aside>
            <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm md:p-8 lg:col-span-7">
              {success && <p className="mb-5 rounded bg-green-100 p-4 text-green-800">Your email app should open with the message details. UNIFIND does not send the email directly.</p>}
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <label className="flex flex-col gap-2 text-sm font-semibold">Your name *<input name="name" required className="rounded-md border border-gray-300 px-3.5 py-2.5 font-normal" /></label>
                <label className="flex flex-col gap-2 text-sm font-semibold">Your university email *<input name="email" type="email" required className="rounded-md border border-gray-300 px-3.5 py-2.5 font-normal" /></label>
                <label className="flex flex-col gap-2 text-sm font-semibold">Message *<textarea name="message" rows={5} required className="resize-y rounded-md border border-gray-300 px-3.5 py-2.5 font-normal" /></label>
                <button type="submit" className="rounded-md bg-lime px-6 py-3 font-semibold text-forest">Compose Email</button>
              </form>
            </section>
          </div>
        )}
      </main><Footer />
    </div>
  );
};
export default ContactOwner;