import {
  LayoutDashboard,
  Users,
  Package,
  Settings
} from "lucide-react";
import { useContext } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../Firebase/AuthProvider";

const Aside = () => {
  const { role } = useContext(AuthContext);

  const baseClass =
    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium justify-center lg:justify-start";

  return (
    <aside className="w-16 lg:w-64 h-screen bg-white border-r shadow-sm">

      {/* Header */}
      <div className="p-6 border-b hidden lg:block">
        <h1 className="text-2xl font-bold text-blue-600">
          {role === "admin" ? "Admin Panel" : "Donor Panel"}
        </h1>
      </div>

      <nav className="p-2 lg:p-4 space-y-2">

        {/* Dashboard */}
        <NavLink
          to="/dashbord"
          className={({ isActive }) =>
            `${baseClass} ${isActive
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          <LayoutDashboard size={20} />
          <span className="hidden lg:inline">Dashboard</span>
        </NavLink>

        {/* Admin Only */}
        {role === "admin" && (
          <NavLink
            to="/dashbord/allUser"
            className={({ isActive }) =>
              `${baseClass} ${isActive
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <Users size={20} />
            <span className="hidden lg:inline">All Users</span>
          </NavLink>
        )}

        {/* Add Request */}
        <NavLink
          to="requst"
          className={({ isActive }) =>
            `${baseClass} ${isActive
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          <Package size={20} />
          <span className="hidden lg:inline">Add Request</span>
        </NavLink>

        {/* My Request */}
        <NavLink
          to="/dashbord/myRequest"
          className={({ isActive }) =>
            `${baseClass} ${isActive
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          <Settings size={20} />
          <span className="hidden lg:inline">My Request</span>
        </NavLink>

      </nav>
    </aside>
  );
};

export default Aside;
