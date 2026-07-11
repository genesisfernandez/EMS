import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext.jsx";
import { useTheme } from "../context/ThemeContext";
import {
  SunIcon,
  MoonIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import {
  HomeIcon,
  UsersIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { darkMode, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navigation =
    user?.role === "admin"
      ? [
          { name: "Dashboard", to: "/admin-dashboard", icon: HomeIcon },
          { name: "Employees", to: "/employees", icon: UsersIcon },
          { name: "Reports", to: "/reports", icon: ChartBarIcon },
        ]
      : [
          { name: "Dashboard", to: "/employee-dashboard", icon: HomeIcon },
          { name: "Profile", to: "/profile", icon: UsersIcon },
        ];

  const initials =
    user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ?? "U";

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="px-6 pt-7 pb-6 border-b border-primary/8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-primary text-[17px] font-medium tracking-tight">
              Acepresso
            </p>
            <p className="text-primary/30 text-[11px] uppercase tracking-widest mt-0.5">
              Workspace
            </p>
          </div>
          <a href="/admin-dashboard">
            <img
              alt="Acepresso"
              src={
                darkMode
                  ? "./Acepresso-logo-light.png"
                  : "./Acepresso-logo-dark.png"
              }
              className="h-18 w-auto"
            />
          </a>
        </div>
        <span className="inline-block mt-3 bg-primary/7 text-primary/45 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded">
          {user?.role ?? "User"}
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3.5 py-5 flex flex-col gap-0.5 overflow-y-auto">
        <p className="text-primary/20 text-[10px] uppercase tracking-widest px-2.5 pb-1.5 pt-3 first:pt-0">
          Main
        </p>

        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.to}
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              classNames(
                "group flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-normal transition-all duration-150 relative",
                isActive
                  ? "bg-primary/10 text-primary before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-[2.5px] before:h-[18px] before:bg-primary before:rounded-r"
                  : "text-primary/40 hover:bg-primary/6 hover:text-primary",
              )
            }
          >
            {({ isActive }) => (
              <>
                <item.icon
                  className={classNames(
                    "w-[18px] h-[18px] flex-shrink-0 transition-opacity",
                    isActive
                      ? "opacity-100"
                      : "opacity-60 group-hover:opacity-90",
                  )}
                />
                {item.name}
              </>
            )}
          </NavLink>
        ))}

        <p className="text-primary/20 text-[10px] uppercase tracking-widest px-2.5 pb-1.5 pt-5">
          Settings
        </p>

        <NavLink
          to="/settings"
          onClick={() => setIsOpen(false)}
          className={({ isActive }) =>
            classNames(
              "group flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] transition-all duration-150 relative",
              isActive
                ? "bg-primary/10 text-primary before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-[2.5px] before:h-[18px] before:bg-primary before:rounded-r"
                : "text-primary/40 hover:bg-primary/6 hover:text-primary",
            )
          }
        >
          <Cog6ToothIcon className="w-[18px] h-[18px] flex-shrink-0 opacity-60 group-hover:opacity-90" />
          Preferences
        </NavLink>
      </nav>

      {/* Footer */}
      <div className="px-3.5 py-4 border-t border-primary/8 flex flex-col gap-0.5">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-primary/35 hover:bg-primary/5 hover:text-primary/70 text-[13px] transition-all duration-150"
        >
          {darkMode ? (
            <SunIcon className="w-[18px] h-[18px] opacity-70" />
          ) : (
            <MoonIcon className="w-[18px] h-[18px] opacity-70" />
          )}
          {darkMode ? "Light mode" : "Dark mode"}
        </button>

        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-primary/5 cursor-default transition-all">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <span className="text-primary/65 text-xs font-medium">
              {initials}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-primary/85 text-[13px] font-medium truncate">
              {user?.name ?? "User"}
            </p>
            <p className="text-primary/30 text-[11px] truncate">
              {user?.email ?? ""}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-primary/35 hover:bg-primary/5 hover:text-primary/70 text-[13px] transition-all duration-150"
        >
          <ArrowRightOnRectangleIcon className="w-[18px] h-[18px] opacity-70" />
          Sign out
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Hamburger button — only visible on tablet/mobile */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-accent text-primary shadow-md"
      >
        <Bars3Icon className="w-5 h-5" />
      </button>

      {/* Overlay — mobile/tablet only */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile/tablet drawer */}
      <div
        className={classNames(
          "lg:hidden fixed top-0 left-0 z-50 h-full w-72 bg-accent flex flex-col transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Close button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-primary/40 hover:text-primary hover:bg-primary/8 transition"
        >
          <XMarkIcon className="w-5 h-5" />
        </button>

        <SidebarContent />
      </div>

      {/* Desktop sidebar — always visible on lg+ */}
      <aside className="hidden lg:flex flex-col h-screen w-72 bg-accent fixed top-0 left-0 z-40">
        <SidebarContent />
      </aside>
    </>
  );
}
