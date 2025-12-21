// import { NavLink } from "react-router-dom";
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
  const { role } = useContext(AuthContext)
  const baseClass =
    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium";

  return (
    <aside className="w-64 h-screen bg-white border-r shadow-sm">
      {/* Logo */}
      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-blue-600">
          Admin Panel
        </h1>
      </div>

      {/* Menu */}
      <nav className="p-4 space-y-2">
        <NavLink
          to="/dashbord/main"
          className={({ isActive }) =>
            `${baseClass} ${isActive
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        {
          role == "admin" && (<NavLink
            to="/dashbord/allUser"
            className={({ isActive }) =>
              `${baseClass} ${isActive
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <Users size={20} />
            All Users
          </NavLink>)
        }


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
          Add Requst
        </NavLink>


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
          my request
        </NavLink>
      </nav>
    </aside>
  );
};

export default Aside;
