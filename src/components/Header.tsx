import { FaBell, FaUserCircle } from "react-icons/fa";

export default function Header() {
  return (
    <header className="flex items-center justify-between bg-white shadow px-6 h-14 sticky top-0 z-10">
      <div className="text-xl font-bold text-red-600 cursor-pointer">
        MyTube
      </div>

      <div className="flex-grow max-w-lg mx-6">
        <input
          type="text"
          placeholder="검색"
          className="w-full border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-red-600"
        />
      </div>

      <div className="flex items-center space-x-4 text-gray-600">
        <button className="hover:text-gray-900">
          <FaBell size={20} />
        </button>
        <button className="hover:text-gray-900">
          <FaUserCircle size={24} />
        </button>
      </div>
    </header>
  );
}
