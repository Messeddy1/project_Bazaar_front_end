import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "/src/assets/images/logo.webp"
export default function SideBar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleMouseEnter = () => {
    setIsSidebarOpen(true);
  };

  const handleMouseLeave = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="fixed z-50">
      <aside
        className={`left-0 w-64 h-screen shadow-2xl transition-all duration-500 ease-in-out relative ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } bg-gradient-to-b from-primary to-secondary border-r-4 border-primary/80 rounded-tr-3xl rounded-br-3xl backdrop-blur-lg`}
        aria-label="Sidebar"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <button
          type="button"
          className={`absolute top-6 transition-all duration-300 ease-in-out z-50 flex items-center justify-center p-3 text-primary bg-white hover:bg-primary hover:text-white border-2 border-primary rounded-full shadow-lg ${isSidebarOpen ? "-right-1 ":"-right-12"}`}
        >
          <svg
            className="w-7 h-7"
            aria-hidden="true"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              clipRule="evenodd"
              fillRule="evenodd"
              d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
            ></path>
          </svg>
        </button>
        <div className="h-full px-6 py-10 overflow-y-auto flex flex-col gap-8">
          <div className="flex items-center gap-3 mb-6">
            <img
              src={logo}
              alt="Logo"
              className="w-12 h-12 rounded-full shadow-md border-2 border-white"
            />
            <span className="text-2xl font-extrabold text-white tracking-wide drop-shadow-lg">
              Bazaar Admin
            </span>
          </div>
          <ul className="space-y-4 font-semibold">
            <li>
              <NavLink
                to="/dashboard"
                end
                className={({ isActive }) =>
                  isActive
                    ? "flex items-center gap-3 py-3 px-5 bg-white/90 text-primary rounded-xl shadow-lg hover:bg-primary/90 hover:text-white transition-all text-lg border-l-4 border-primary"
                    : "flex items-center gap-3 py-3 px-5 bg-primary/10 text-white rounded-xl hover:bg-white/80 hover:text-primary border-l-4 border-transparent transition-all text-lg"
                }
              >
                <span className="ms-1">Dashboard</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/users"
                className={({ isActive }) =>
                  isActive
                    ? "flex items-center gap-3 py-3 px-5 bg-white/90 text-primary rounded-xl shadow-lg hover:bg-primary/90 hover:text-white transition-all text-lg border-l-4 border-primary"
                    : "flex items-center gap-3 py-3 px-5 bg-primary/10 text-white rounded-xl hover:bg-white/80 hover:text-primary border-l-4 border-transparent transition-all text-lg"
                }
              >
                <span className="ms-1">Users</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/category"
                className={({ isActive }) =>
                  isActive
                    ? "flex items-center gap-3 py-3 px-5 bg-white/90 text-primary rounded-xl shadow-lg hover:bg-primary/90 hover:text-white transition-all text-lg border-l-4 border-primary"
                    : "flex items-center gap-3 py-3 px-5 bg-primary/10 text-white rounded-xl hover:bg-white/80 hover:text-primary border-l-4 border-transparent transition-all text-lg"
                }
              >
                <span className="ms-1">Category</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard/product"
                className={({ isActive }) =>
                  isActive
                    ? "flex items-center gap-3 py-3 px-5 bg-white/90 text-primary rounded-xl shadow-lg hover:bg-primary/90 hover:text-white transition-all text-lg border-l-4 border-primary"
                    : "flex items-center gap-3 py-3 px-5 bg-primary/10 text-white rounded-xl hover:bg-white/80 hover:text-primary border-l-4 border-transparent transition-all text-lg"
                }
              >
                <span className="ms-1">Product</span>
              </NavLink>
              <NavLink
                to="/dashboard/orders"
                className={({ isActive }) =>
                  isActive
                    ? "flex items-center gap-3 py-3 px-5 bg-white/90 text-primary rounded-xl shadow-lg hover:bg-primary/90 hover:text-white transition-all text-lg border-l-4 border-primary mt-2"
                    : "flex items-center gap-3 py-3 px-5 bg-primary/10 text-white rounded-xl hover:bg-white/80 hover:text-primary border-l-4 border-transparent transition-all text-lg mt-2"
                }
              >
                <span className="ms-1">Orders</span>
              </NavLink>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
