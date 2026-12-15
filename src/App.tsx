
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ReportFoundItem from "./Pages/ReportFoundItem";
import ReportLostItem from "./Pages/ReportLostItem";

import Home from "./Pages/Home";
import MyProfile from "./Pages/MyProfile";
import ItemDetails from "./Pages/ItemDetails";

import { useState, useEffect } from "react";
import type { Item } from "./Data/itemData";
import { getItems } from "./services/itemService";

function App() {
const [items, setItems] = useState<Item[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {

    async function loadItems() {

        try {
            const data = await getItems();
            setItems(data);
        } catch {
            setError("Failed to load items");
        }

        setLoading(false);

    }

    loadItems();

}, []);
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/profile" element={<MyProfile />} />

              {items.map((item) => (

    <Route
        key={item.id}
        path={"/item-details/" + item.id}
        element={<ItemDetails item={item} />}
    />

))}

<Route
    path="/item-details/*"
    element={
        <p>
            {error || (loading ? "Loading..." : "Item not found")}
        </p>
    }
/>

                <Route
                    path="/report-lost"
                    element={<ReportLostItem />}
                />

                <Route
                    path="/report-found"
                    element={<ReportFoundItem />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
