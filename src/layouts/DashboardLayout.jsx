import { Outlet } from "react-router-dom";
import Sidebar  from "../components/Sidebar";
import Header from "../components/Header";

export default function DashboardLayout() {

  return (
      <div className="flex h-screen bg-gray-100">
        {/* Sidebar — fixed height, no scroll */}
        <Sidebar />
        {/* Area kanan: header + content */}
        <div className="flex flex-col flex-1 h-full">
          {/* Header tidak menutupi sidebar karena berada di dalam area kanan */}
          <Header />
          {/* Konten yang dapat discroll */}
          <main className="flex-1 overflow-y-auto px-6">
            <Outlet />
          </main>
        </div>
      </div>

  );
}
