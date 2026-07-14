import { useState } from "react";
import {
  Menu,
  X,
  LayoutDashboard,
  CalendarDays,
  Users,
  Settings,
  Bell,
  CircleUserRound,
  LogOut,
} from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { logout } from "../../api/common";

const sidebarItems = [
  { name: "Dashboard", link: "/dashboard", icon: LayoutDashboard },
  { name: "Appointments", link: "/appointments", icon: CalendarDays },
  { name: "Patients", link: "/patients", icon: Users },
  { name: "Settings", link: "/settings", icon: Settings },
];

const navbarItems = [
  { name: "Dashboard", link: "/dashboard" },
  { name: "Appointments", link: "/appointments" },
  { name: "Patients", link: "/patients" },
];

export default function Dashboard() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    // ONE owner of viewport height + overflow-hidden
    <div className="h-screen bg-blue-50 flex overflow-hidden">
      {/* Overlay (mobile sidebar backdrop) */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 h-screen
          w-64 sm:w-72
          bg-white shadow-xl z-40
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex items-center justify-between p-6 border-b">
          <h1 className="text-2xl font-bold text-blue-600">Doctor App</h1>
          <button onClick={() => setOpen(false)} className="lg:hidden">
            <X />
          </button>
        </div>

        <nav className="mt-4 px-4">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.link}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3 rounded-xl mb-2 transition-all
                  ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-700 hover:bg-blue-100"
                  }`
                }
                onClick={() => setOpen(false)}
              >
                <Icon size={22} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Right Content */}
      <div className="flex flex-1 flex-col h-screen overflow-hidden bg-blue-50">
        {/* Navbar */}
        <header className="flex justify-center py-5 px-4 shrink-0">
          <nav className="w-full max-w-3xl bg-white rounded-full shadow-lg px-4 sm:px-8 py-3 flex items-center gap-4 sm:gap-8">
            {/* Mobile Menu toggle */}
            <button
              className="lg:hidden shrink-0"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu />
            </button>

            {/* Nav links — hidden on mobile, sidebar covers them there */}
            <div className="hidden lg:flex items-center gap-8 flex-1">
              {navbarItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.link}
                  className={({ isActive }) =>
                    `font-medium transition ${
                      isActive
                        ? "text-blue-600"
                        : "text-gray-600 hover:text-blue-600"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>

            {/* Spacer so icons push right on mobile too */}
            <div className="flex-1 lg:hidden" />

            <div className="flex items-center gap-4 sm:gap-5 shrink-0">
              <button className="relative" aria-label="Notifications">
                <Bell className="text-gray-600" />
              </button>
              <CircleUserRound  size={34} onClick={()=>{navigate('/profile')}} className="text-blue-600 cursor-pointer" />
              <LogOut onClick={()=>{logout();navigate("/")}}/>
            </div>
          </nav>
        </header>

        {/* Main Content — only this element scrolls */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}