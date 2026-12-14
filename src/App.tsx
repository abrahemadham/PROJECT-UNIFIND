
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ReportFoundItem from "./Pages/ReportFoundItem";
import ReportLostItem from "./Pages/ReportLostItem";

import Home from "./Pages/Home";
import MyProfile from "./Pages/MyProfile";
import ItemDetails from "./Pages/ItemDetails";

import { backpack, laptop, keys } from "./Data/homePreviewItems";

function App() {

    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/profile" element={<MyProfile />} />

                <Route
                    path="/item-details/1"
                    element={<ItemDetails item={backpack} />}
                />

                <Route
                    path="/item-details/2"
                    element={<ItemDetails item={laptop} />}
                />

                <Route
                    path="/item-details/3"
                    element={<ItemDetails item={keys} />}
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
