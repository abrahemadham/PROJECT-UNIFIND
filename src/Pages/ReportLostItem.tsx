import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ItemForm from "../components/ItemForm";

function ReportLostItem() {
  return <div className="flex min-h-screen flex-col bg-ivory"><Navbar /><ItemForm type="Lost" /><Footer /></div>;
}

export default ReportLostItem;
