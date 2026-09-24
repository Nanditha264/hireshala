import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar/Navbar";
import Footer from "../components/layout/Footer/Footer";

export default function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="grow pt-0 bg-[#F5F9FD]">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}