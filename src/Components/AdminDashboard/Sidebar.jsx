// components/Sidebar.jsx
import { Dashboard, Category, Inventory, People } from "@mui/icons-material";

const Sidebar = () => {
  return (
    <div className="w-64 h-screen fixed bg-white/5 backdrop-blur-xl border-r border-white/10 text-white p-5">
      <h1 className="text-2xl font-bold mb-10 flex items-center gap-2">
        ⚡ AdminPro
      </h1>

      <nav className="space-y-4">
        <NavItem icon={<Dashboard />} label="Dashboard" />
        <NavItem icon={<Category />} label="Categories" active />
        <NavItem icon={<Inventory />} label="Products" />
        <NavItem icon={<People />} label="Users" />
      </nav>

      <button className="absolute bottom-5 left-5 right-5 bg-red-500/20 hover:bg-red-500/30 text-red-300 py-2 rounded-xl backdrop-blur-lg border border-red-400/30">
        Logout
      </button>
    </div>
  );
};

const NavItem = ({ icon, label, active }) => (
  <div
    className={`flex items-center gap-3 px-4 py-2 rounded-xl cursor-pointer transition 
    ${
      active
        ? "bg-indigo-500/20 text-indigo-300 shadow-neon"
        : "hover:bg-white/10"
    }`}
  >
    {icon}
    <span>{label}</span>
  </div>
);

export default Sidebar;