
import { useState, type FormEvent } from "react";
import type { Item } from "../Data/itemData";
import { createItem } from "../services/itemService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ReportLostItem = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [imageName, setImageName] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  function handleImageChange(file?: File) {
    if (!file) { setImageName(""); setImageUrl(""); return; }
    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setError("Please choose a JPG or PNG image.");
      return;
    }
    if (file.size > 350000) {
      setError("Image must be smaller than 350 KB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageUrl(reader.result);
        setImageName(file.name);
        setError("");
      }
    };
    reader.onerror = () => setError("Could not read the selected image.");
    reader.readAsDataURL(file);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const newItem: Omit<Item, "id"> = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      category: formData.get("category") as string,
      type: "Lost",
      location: formData.get("location") as string,
      date: formData.get("date") as string,
      imageUrl,
      contactName: formData.get("contactName") as string,
      contactEmail: formData.get("contactEmail") as string,
    };

    try {
      setLoading(true);
      setError("");
      setSuccess(false);

      await createItem(newItem);

      setSuccess(true);
      form.reset();
      setImageName("");
      setImageUrl("");

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-ivory min-h-screen flex flex-col">

      { <Navbar /> }

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-8">

        {/* Page Heading */}
        <div className="flex flex-col items-start gap-2 mb-6">

          <h1 className="text-3xl text-forest font-bold">
            Report Lost Item
          </h1>

          <p className="text-navy text-sm">
            Provide details about your missing belonging so other
            students can help return it.
          </p>

        </div>

        {/* Lost and Found Buttons */}
  <div className="flex flex-row items-center bg-gray-200 rounded-lg p-1.5 gap-1 w-fit mb-6">

   <a
  href="/report-lost"
  className="bg-forest text-white py-2 px-4 rounded-md"
>
  Lost Item
</a>

<a
  href="/report-found"
  className="bg-transparent text-navy py-2 px-4 rounded-md hover:bg-gray-300"
>
  Found Item
</a>

  </div>

        {/* Success Message */}
        {success && (
          <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-4">
            Report submitted successfully!
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">
            {error}
          </div>
        )}

        {/* Report Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-lg shadow-md border border-gray-200 p-6 md:p-8 flex flex-col gap-5"
        >

          {/* Item Title */}
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-navy">
              Item title *
            </span>

            <input
              type="text"
              name="title"
              required
              placeholder="e.g., Navy Canvas Backpack"
              className="w-full border border-gray-300 rounded-md px-3 py-2.5 outline-none focus:border-forest"
            />
          </label>

          {/* Description */}
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-navy">
              Item description *
            </span>

            <textarea
              name="description"
              rows={4}
              required
              placeholder="Describe color, brand, size, or distinguishing details..."
              className="w-full border border-gray-300 rounded-md px-3 py-2.5 outline-none resize-y focus:border-forest"
            />
          </label>

          {/* Category and Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-navy">
                Category *
              </span>

              <select
                name="category"
                required
                defaultValue=""
                className="w-full border border-gray-300 rounded-md px-3 py-2.5 bg-white outline-none focus:border-forest"
              >
                <option value="" disabled>
                  Select a category
                </option>
                <option value="Bags & Backpacks">Bags & Backpacks</option>
                <option value="Electronics">Electronics</option>
                <option value="Keys & ID Cards">Keys & ID Cards</option>
                <option value="Wallets & Accessories">Wallets & Accessories</option>
                <option value="Books & Notes">Books & Notes</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-navy">
                Date the item was lost *
              </span>

              <input
                type="date"
                name="date"
                required
                className="w-full border border-gray-300 rounded-md px-3 py-2.5 outline-none focus:border-forest"
              />
            </label>

          </div>

          {/* Location */}
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-navy">
              Location where the item was lost *
            </span>

            <input
              type="text"
              name="location"
              required
              placeholder="e.g., Main Science Library, 2nd Floor"
              className="w-full border border-gray-300 rounded-md px-3 py-2.5 outline-none focus:border-forest"
            />
          </label>

          {/* Image Upload */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-navy">
              Item image (optional)
            </span>

            <label className="flex flex-col items-center justify-center gap-3 p-8 border border-dashed border-gray-300 rounded-md bg-gray-50 cursor-pointer hover:border-forest">

              <span className="text-3xl text-forest">
                ↑
              </span>

              <span className="text-sm text-navy">
                {imageName || "Click to upload a photo (JPG or PNG)"}
              </span>

              <input
                type="file"
                accept="image/png,image/jpeg"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  handleImageChange(file);
                }}
              />

            </label>
          </div>

          {/* Contact Information */}
          <div className="border-t border-gray-200 pt-5 grid grid-cols-1 md:grid-cols-2 gap-4">

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-navy">
                Your name *
              </span>

              <input
                type="text"
                name="contactName"
                required
                placeholder="e.g., Layla Al-Mansoor"
                className="w-full border border-gray-300 rounded-md px-3 py-2.5 outline-none focus:border-forest"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-navy">
                University email *
              </span>

              <input
                type="email"
                name="contactEmail"
                required
                placeholder="student@university.edu"
                className="w-full border border-gray-300 rounded-md px-3 py-2.5 outline-none focus:border-forest"
              />
            </label>

          </div>

          {/* Buttons */}
          <div className="flex justify-end items-center gap-3 pt-2">

            <button
              type="reset"
              disabled={loading}
              onClick={() => {
                setError("");
                setSuccess(false);
                setImageName("");
                setImageUrl("");
              }}
              className="border border-gray-300 text-navy px-5 py-2.5 rounded-md hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-lime text-forest font-semibold px-6 py-2.5 rounded-md hover:brightness-95 disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit Lost Report"}
            </button>

          </div>

        </form>

      </main>

      {<Footer /> }

    </div>
  );
};

export default ReportLostItem;
