import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="pt-14 pb-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
