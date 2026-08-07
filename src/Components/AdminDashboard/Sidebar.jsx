
import {
  Dashboard,
  Category,
  People,
  Chat,
  Menu,
  Close,
} from "@mui/icons-material";

import StrokeText from "./Text/strokeText";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Hamburger */}
      <button
        onClick={() => setIsOpen(true)}
        className="
          fixed top-4 right-4 
          lg:hidden
          flex items-center justify-center
          w-11 h-11
          rounded-xl
          bg-[#272B63]
          text-[#A78BFA]
          border border-[#4C4B91]
          shadow-lg shadow-purple-900/30
          hover:bg-[#34357A]
          transition-all duration-300
        "
      >
        <Menu />
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="
            fixed inset-0
            z-40
            bg-black/60
            backdrop-blur-sm
            lg:hidden
          "
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static
          top-0 left-0
          z-50
          h-screen
          w-[230px]
          shrink-0
          bg-[#111827]
          border-r border-[#27324A]
          flex flex-col
          px-5 py-6

          transform
          transition-transform duration-300 ease-in-out

          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* Mobile Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="
            absolute
            top-4 right-4
            lg:hidden
            text-slate-400
            hover:text-white
            transition-colors
          "
        >
          <Close />
        </button>

        {/* Logo */}
        <div className="flex justify-center mb-12">
          <StrokeText
            text="Admin"
            strokeColor="#A78BFA"
            fillColor="#E879F9"
            strokeWidth={1.2}
            drawDuration={1.6}
            fillDelay={0.2}
            stagger={0.05}
            ease="power2.out"
            trigger="mount"
            fillMode="wipe"
            fontSize={52}
            fontWeight={800}
            letterSpacing={-2}
          />
        </div>

        {/* Navigation */}
        <nav className="space-y-3">

          <NavItem
            icon={<Dashboard />}
            label="Dashboard"
            path="/admin/dashboard"
            navigate={handleNavigate}
            active={location.pathname === "/admin/dashboard"}
          />

          <NavItem
            icon={<Category />}
            label="Categories"
            path="/admin/categories"
            navigate={handleNavigate}
            active={location.pathname === "/admin/categories"}
          />

          <NavItem
            icon={<Chat />}
            label="Chat"
            path="/admin/chat"
            navigate={handleNavigate}
            active={location.pathname === "/admin/chat"}
          />

          <NavItem
            icon={<People />}
            label="Users"
            path="/admin/users"
            navigate={handleNavigate}
            active={location.pathname === "/admin/users"}
          />

        </nav>

        {/* Logout */}
        <button
          className="
            absolute
            bottom-5
            left-5
            right-5
            py-2
            rounded-xl
            bg-[#54283D]
            hover:bg-[#673148]
            text-[#F9A8D4]
            border border-[#A64D68]
            transition-all duration-300
          "
        >
          Logout
        </button>
      </aside>
    </>
  );
};

const NavItem = ({
  icon,
  label,
  path,
  navigate,
  active,
}) => {
  return (
    <button
      onClick={() => navigate(path)}
      className={`
        w-full
        flex items-center gap-3
        px-4 py-2.5
        rounded-xl
        text-left
        cursor-pointer
        transition-all duration-300
        ${
          active
            ? "bg-[#272B63] text-[#A78BFA]"
            : "text-slate-200 hover:bg-[#1E2545] hover:text-[#C4B5FD]"
        }
      `}
    >
      <span
        className={
          active
            ? "text-[#A78BFA]"
            : "text-slate-200"
        }
      >
        {icon}
      </span>

      <span className="text-sm font-medium">
        {label}
      </span>
    </button>
  );
};

export default Sidebar;