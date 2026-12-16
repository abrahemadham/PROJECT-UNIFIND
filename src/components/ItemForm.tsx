import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import type { Item } from "../Data/itemData";
import { ITEM_CATEGORIES } from "../Data/itemCategories";
import { createItem } from "../services/itemService";

type ItemFormProps = { type: Item["type"] };

function ItemForm({ type }: ItemFormProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const isLost = type === "Lost";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => {
      const result = data.get(name);
      return typeof result === "string" ? result.trim() : "";
    };

    try {
      setLoading(true);
      setError("");
      setSuccess(false);
      await createItem({
        title: value("title"),
        description: value("description"),
        category: value("category"),
        type,
        location: value("location"),
        date: value("date"),
        imageUrl: imageUrl.trim(),
        contactName: value("contactName"),
        contactEmail: value("contactEmail"),
      });
      setSuccess(true);
      form.reset();
      setImageUrl("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit your report.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-forest">{isLost ? "Report Lost Item" : "Report Found Item"}</h1>
        <p className="mt-2 text-sm text-navy">{isLost ? "Provide details about your missing belonging so other students can help return it." : "Provide details about the item you found so its owner can identify and reclaim it."}</p>
      </header>

      <div className="mb-6 flex w-fit items-center gap-1 rounded-lg bg-gray-200 p-1.5">
        <Link to="/report-lost" className={`rounded-md px-4 py-2 ${isLost ? "bg-forest text-white" : "text-navy hover:bg-gray-300"}`}>Lost Item</Link>
        <Link to="/report-found" className={`rounded-md px-4 py-2 ${!isLost ? "bg-forest text-white" : "text-navy hover:bg-gray-300"}`}>Found Item</Link>
      </div>

      {success && <div role="status" className="mb-4 rounded-lg bg-green-100 p-4 text-green-800">Report submitted successfully. <Link className="font-semibold underline" to="/browse">Browse items</Link></div>}
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-100 p-4 text-red-700">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-lg border border-gray-200 bg-white p-5 shadow-md sm:p-8">
        <label className="flex flex-col gap-2"><span className="text-sm font-semibold text-navy">Item title *</span><input name="title" required maxLength={100} placeholder="e.g. Black wireless headphones" className="w-full rounded-md border border-gray-300 px-3 py-2.5 outline-none focus:border-forest" /></label>
        <label className="flex flex-col gap-2"><span className="text-sm font-semibold text-navy">Item description *</span><textarea name="description" rows={4} required maxLength={1000} placeholder="Describe the color, brand, size, or other identifying details..." className="w-full resize-y rounded-md border border-gray-300 px-3 py-2.5 outline-none focus:border-forest" /></label>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-2"><span className="text-sm font-semibold text-navy">Category *</span><select name="category" required defaultValue="" className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5"><option value="" disabled>Select a category</option>{ITEM_CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}</select></label>
          <label className="flex flex-col gap-2"><span className="text-sm font-semibold text-navy">Date {isLost ? "lost" : "found"} *</span><input type="date" name="date" required max={new Date().toISOString().slice(0, 10)} className="w-full rounded-md border border-gray-300 px-3 py-2.5" /></label>
        </div>

        <label className="flex flex-col gap-2"><span className="text-sm font-semibold text-navy">Location where the item was {isLost ? "lost" : "found"} *</span><input name="location" required maxLength={150} placeholder="e.g. Main Library, second floor" className="w-full rounded-md border border-gray-300 px-3 py-2.5 outline-none focus:border-forest" /></label>

        <div className="flex flex-col gap-2">
          <label htmlFor="item-image-url" className="text-sm font-semibold text-navy">Item image URL (optional)</label>
          <input id="item-image-url" type="url" value={imageUrl} onChange={(event) => setImageUrl(event.target.value)} placeholder="Paste the Cloudinary Secure URL here" className="w-full rounded-md border border-gray-300 px-3 py-2.5 outline-none focus:border-forest" />
          <p className="text-xs text-gray-500">Upload the image to Cloudinary first, then paste its Secure URL. MockAPI stores the URL with the item details.</p>
          {imageUrl && <img src={imageUrl} alt="Selected item preview" className="mt-2 h-44 w-full rounded-md border border-gray-200 bg-gray-50 object-contain" />}
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-gray-200 pt-5 md:grid-cols-2">
          <label className="flex flex-col gap-2"><span className="text-sm font-semibold text-navy">Your name *</span><input name="contactName" required maxLength={100} placeholder="Your full name" className="w-full rounded-md border border-gray-300 px-3 py-2.5" /></label>
          <label className="flex flex-col gap-2"><span className="text-sm font-semibold text-navy">Contact email *</span><input name="contactEmail" type="email" required placeholder="student@university.edu" className="w-full rounded-md border border-gray-300 px-3 py-2.5" /></label>
        </div>

        <div className="flex flex-col-reverse justify-end gap-3 pt-2 sm:flex-row">
          <button type="reset" disabled={loading} onClick={() => { setError(""); setSuccess(false); setImageUrl(""); }} className="rounded-md border border-gray-300 px-5 py-2.5 text-navy hover:bg-gray-100">Clear Form</button>
          <button type="submit" disabled={loading} className="rounded-md bg-lime px-6 py-2.5 font-semibold text-forest hover:brightness-95 disabled:opacity-50">{loading ? "Submitting..." : `Submit ${type} Report`}</button>
        </div>
      </form>
    </main>
  );
}

export default ItemForm;
