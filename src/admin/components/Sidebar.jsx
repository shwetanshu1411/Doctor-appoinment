import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-white shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>
      <ul className="space-y-4">
        <li>
          <NavLink
            to="/admin/doctors"
            className={({ isActive }) =>
              `block w-full text-left p-2 rounded ${
                isActive ? "bg-blue-500 text-white" : "hover:bg-gray-200"
              }`
            }
          >
            Manage Doctors
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/admin/slots"
            className={({ isActive }) =>
              `block w-full text-left p-2 rounded ${
                isActive ? "bg-blue-500 text-white" : "hover:bg-gray-200"
              }`
            }
          >
            Manage Slots
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
