import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function SideBar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleMouseEnter = () => {
    setIsSidebarOpen(true);
  };

  const handleMouseLeave = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="absolute z-50">
      <aside
        className={`left-0 w-50 h-screen transition-all duration-300 ease-in-out relative ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } bg-secondary`}
        aria-label="Sidebar"
        onMouseEnter={handleMouseEnter} 
        onMouseLeave={handleMouseLeave} 
      >
        <button
          type="button"
          className={`absolute top-0 transition-all duration-300 ease-in-out z-50 items-center p-2 text-sm text-primary rounded-lg bg-secondary hover:text-primary border-2 border-primary ${
            isSidebarOpen ? "right-0" : "-right-10"
          }`}
        >
          <svg
            className="w-6 h-6"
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
        <div className="h-full px-3 py-4 overflow-y-auto">
          <ul className="space-y-2 font-medium">
            <li>
              <NavLink
                to={"/dashboard"}
                end
                className={({ isActive }) =>
                  isActive
                    ? "block py-2 px-3 hover:bg-primary hover:text-secondary text-secondary bg-primary rounded-sm md:bg-primary md:text-secondary md:py-1 md:px-2"
                    : "block py-2 px-3 hover:bg-primary hover:text-secondary text-primary bg-transparent rounded-sm md:bg-transparent md:py-1 md:px-2"
                }
              >
                <span className="ms-3">Dashboard</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to={"/dashboard/users"}
                className={({ isActive }) =>
                  isActive
                    ? "block py-2 px-3 hover:bg-primary hover:text-secondary text-secondary bg-primary rounded-sm md:bg-primary md:text-secondary md:py-1 md:px-2"
                    : "block py-2 px-3 hover:bg-primary hover:text-secondary text-primary bg-transparent rounded-sm md:bg-transparent md:py-1 md:px-2"
                }
              >
                <span className="ms-3">Users</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to={"/dashboard/category"}
                className={({ isActive }) =>
                  isActive
                    ? "block py-2 px-3 hover:bg-primary hover:text-secondary text-secondary bg-primary rounded-sm md:bg-primary md:text-secondary md:py-1 md:px-2"
                    : "block py-2 px-3 hover:bg-primary hover:text-secondary text-primary bg-transparent rounded-sm md:bg-transparent md:py-1 md:px-2"
                }
              >
                <span className="ms-3">Category</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to={"/dashboard/product"}
                className={({ isActive }) =>
                  isActive
                    ? "block py-2 px-3 hover:bg-primary hover:text-secondary text-secondary bg-primary rounded-sm md:bg-primary md:text-secondary md:py-1 md:px-2"
                    : "block py-2 px-3 hover:bg-primary hover:text-secondary text-primary bg-transparent rounded-sm md:bg-transparent md:py-1 md:px-2"
                }
              >
                <span className="ms-3">Product</span>
              </NavLink>
              <NavLink
                to={"/dashboard/orders"}
                className={({ isActive }) =>
                  isActive
                    ? "block py-2 px-3 hover:bg-primary hover:text-secondary text-secondary bg-primary rounded-sm md:bg-primary md:text-secondary md:py-1 md:px-2"
                    : "block py-2 px-3 hover:bg-primary hover:text-secondary text-primary bg-transparent rounded-sm md:bg-transparent md:py-1 md:px-2"
                }
              >
                <span className="ms-3">Orders</span>
              </NavLink>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
