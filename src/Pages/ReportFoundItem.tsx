import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ItemForm from "../components/ItemForm";

function ReportFoundItem() {
  return <div className="flex min-h-screen flex-col bg-ivory"><Navbar /><ItemForm type="Found" /><Footer /></div>;
}

export default ReportFoundItem;
