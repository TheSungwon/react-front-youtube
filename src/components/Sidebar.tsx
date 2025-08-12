import React from "react";
import { NavLink } from "react-router-dom";

const menus = [
  { name: "홈", icon: "🏠", path: "/" },
  { name: "탐색", icon: "🔥", path: "/explore" },
  { name: "구독", icon: "📺", path: "/subscriptions" },
  { name: "보관함", icon: "📁", path: "/library" },
  { name: "회원가입", icon: "📝", path: "/signup" },
];

export default function Sidebard() {
  return (
    <aside className="w-48 bg-white border-r border-gray-200 h-[calc(100vh-56px)] sticky top-14 p-4">
      <nav className="flex flex-col space-y-4">
        {menus.map(({ name, icon, path }) => (
          <NavLink
            key={name}
            to={path}
            className={({ isActive }) =>
              `flex items-center space-x-3 text-sm font-medium ${
                isActive ? "text-red-600" : "text-gray-700 hover:text-red-600"
              }`
            }
          >
            <span>{icon}</span>
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
