import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../auth/Firebase";
import { useSelector } from "react-redux";
import { useState } from "react";

export default function Layout() {
  const user = useSelector(s => s.auth.user);
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    signOut(auth);
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `block p-2 rounded-md hover:bg-white/10 transition ${
      isActive ? "bg-white/20 font-semibold" : ""
    }`;

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white flex flex-col sm:flex-row">
      {/* Mobile toggle button */}
      <div className="sm:hidden flex justify-between items-center p-3 bg-[#111] border-b border-white/10">
        <div className="font-bold text-xl text-[#4ECDC4]">Inventory</div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-white text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`
          bg-[#111] border-b sm:border-b-0 sm:border-r border-white/10
          sm:flex flex-col flex-shrink-0
          ${sidebarOpen ? "flex" : "hidden"} sm:flex
          sm:w-56 w-full
        `}
      >
        <div className="p-5 font-bold text-xl tracking-wide text-[#4ECDC4]">
          Inventory
        </div>
        <nav className="flex-1 sm:flex-col flex flex-row sm:px-4 space-x-2 sm:space-x-0 sm:space-y-2 px-2 overflow-x-auto sm:overflow-visible">
          <NavLink to="dashboard" className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="products" className={linkClass}>
            All Products
          </NavLink>
          <NavLink to="add" className={linkClass}>
            Add Product
          </NavLink>
        </nav>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-14 border-b border-white/10 flex items-center justify-between px-5 bg-[#111]">
          <div className="font-semibold text-lg">Inventory System</div>
          {user && (
            <div className="flex gap-3 items-center">
              <button
                onClick={handleLogout}
                className="px-3 py-1 bg-white/10 rounded-md hover:bg-white/20 text-sm sm:text-base"
              >
                Logout
              </button>
            </div>
          )}
        </header>

        {/* Page content */}
        <main className="p-5 flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
