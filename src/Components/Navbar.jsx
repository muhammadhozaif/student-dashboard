import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-4 py-3 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-lg font-bold">Student App</h1>
        <div className="space-x-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-white underline" : "text-white hover:underline"
            }
          >
            Form
          </NavLink>
          <NavLink
            to="/students"
            className={({ isActive }) =>
              isActive ? "text-white underline" : "text-white hover:underline"
            }
          >
            View Students
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
