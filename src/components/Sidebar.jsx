import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { menuList } from "../data/menuList";

export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState(null);
  const location = useLocation();

  // Cek apakah salah satu submenu aktif
  const isSubmenuActive = (submenuItems) => {
    return submenuItems?.some((sub) => location.pathname === sub.to);
  };

  return (
    <aside className="w-16 bg-linear-to-b from-blue-900 to-gray-800 border-r h-screen p-4 flex flex-col items-center space-y-3 relative">
      
      {/* Logo */}
      <div className="mb-6">
        <div className="w-10 h-10 bg-white rounded-lg" >
          <img src="https://www.pngmart.com/files/23/One-PNG-Image.png" alt="" />
        </div>
      </div>

      {/* Menu */}
      <nav className="flex flex-col items-center space-y-2 w-full">
        {menuList.map((item, index) => {
          const Icon = item.icon;
          const hasSub = item.submenuItems && item.submenuItems.length > 0;
          const activeSub = hasSub ? isSubmenuActive(item.submenuItems) : false;

          return (
            <div key={index} className="relative">

              {/* ================================
                    MENU TANPA SUBMENU → NAVLINK
              ================================= */}
              {!hasSub && (
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `
                      group flex items-center  bg-blue-100 justify-center p-3 rounded-lg transition
                      ${isActive ? "bg-blue-600 text-white" : "hover:bg-gray-200"}
                    `
                  }
                >
                  <Icon size={14} />

                  {/* Tooltip */}
                  <span
                    className="
                      absolute left-16 top-1/2 -translate-y-1/2
                      px-2 py-1 rounded bg-gray-800 text-white text-sm
                      opacity-0 pointer-events-none
                      group-hover:opacity-100 transition
                      whitespace-nowrap
                    "
                  >
                    {item.label}
                  </span>
                </NavLink>
              )}

              {/* ================================
                    MENU DENGAN SUBMENU → BUTTON
              ================================= */}
              {hasSub && (
                <>
                  <button
                    onClick={() =>
                      setOpenMenu(openMenu === index ? null : index)
                    }
                    className={`
                      group flex items-center bg-blue-100 justify-center p-3 mt-2 rounded-lg transition
                      ${activeSub ? "bg-blue-400 text-white" : "hover:bg-gray-200"}
                    `}
                  >
                    <Icon size={14} />

                    {/* Tooltip */}
                    <span
                      className="
                        absolute left-16 top-1/2 -translate-y-1/2
                        px-2 py-1 rounded bg-gray-800 text-white text-sm
                        opacity-0 pointer-events-none
                        group-hover:opacity-100 transition
                        whitespace-nowrap
                      "
                    >
                      {item.label}
                    </span>
                  </button>

                  {/* Submenu Popup */}
                  {openMenu === index && (
                    <div
                      className="
                        absolute left-16 top-1/2 -translate-y-1/2
                        bg-black shadow-lg border rounded-lg p-2
                        w-44 z-50 space-y-1
                      "
                    > <p className="text-center uppercase text-white font-semibold text-sm p-2">{item.label}</p>
                      {item.submenuItems.map((sub, i) => (
                        <NavLink
                          key={i}
                          to={sub.to}
                          className={({ isActive }) =>
                            `
                              block px-3 py-2 rounded text-sm bg-blue-100
                              ${
                                isActive
                                  ? "bg-blue-600 text-white"
                                  : "hover:bg-gray-100"
                              }
                            `
                          }
                          onClick={() => setOpenMenu(null)}
                        >
                          {sub.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
