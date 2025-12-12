import { Link, useLocation } from "react-router-dom";
import { menuList } from "../data/menuList";

export default function Header() {
  const location = useLocation();
  const menuActive = menuList.find((item) => item.to === location.pathname);

  return (
    <header className="w-full bg-transparent sticky top-0 z-10 py-1">
      <div className="flex items-center justify-between w-full h-16">

        {/* Title kiri */}
        <h1 className="text-2xl font-bold text-blue-800 ml-6">
          {menuActive?.label || "Dashboard"}
        </h1>

        {/* Right container */}
        <div className="flex items-center gap-4 w-1/8 h-full bg-linear-to-r from-blue-800 to-gray-700 rounded-l-full px-4">

          {/* Notif Icon */}
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white">
            🔔
          </div>

          {/* Settings Icon */}
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white">
            ⚙️
          </div>

          {/* User Avatar */}
          <Link to="/profile">
          <img
            src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png"
            className="w-10 h-10 rounded-full border border-white"
            alt="user"
          />
          </Link>

        </div>

      </div>
    </header>
  );
}
