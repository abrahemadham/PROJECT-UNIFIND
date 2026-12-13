
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ReportFoundItem from "./Pages/ReportFoundItem";
import ReportLostItem from "./Pages/ReportLostItem";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/report-lost" />} />
        <Route path="/report-lost" element={<ReportLostItem />} />
        <Route path="/report-found" element={<ReportFoundItem />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
