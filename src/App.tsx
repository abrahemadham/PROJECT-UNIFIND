import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Item } from "./Data/itemData";
import { getItemById } from "./services/itemService";
import Home from "./Pages/Home";
import MyProfile from "./Pages/MyProfile";
import ItemDetails from "./Pages/ItemDetails";
import ReportLostItem from "./Pages/ReportLostItem";
import ReportFoundItem from "./Pages/ReportFoundItem";
import ContactOwner from "./Pages/ContactOwner";
import BrowseItems from "./Pages/BrowseItems";
import MyListingsReports from "./Pages/MyListingsReports";
import LoginSignUp from "./Pages/LoginSignUp";

function ItemDetailsRoute() {
  const { id = "" } = useParams();
  const [item, setItem] = useState<Item | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getItemById(id)
      .then((data) => { if (active) setItem(data); })
      .catch(() => { if (active) setError("Could not load this item."); });
    return () => { active = false; };
  }, [id]);

  if (error) return <p className="p-8 text-red-700">{error}</p>;
  if (!item) return <p className="p-8">Loading item...</p>;
  return <ItemDetails item={item} />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/browse" element={<BrowseItems />} />
      <Route path="/profile" element={<MyProfile />} />
      <Route path="/my-listings" element={<MyListingsReports />} />
      <Route path="/login" element={<LoginSignUp />} />
      <Route path="/report-lost" element={<ReportLostItem />} />
      <Route path="/report-found" element={<ReportFoundItem />} />
      <Route path="/item-details/:id" element={<ItemDetailsRoute />} />
      <Route path="/contact-owner/:id" element={<ContactOwner />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
