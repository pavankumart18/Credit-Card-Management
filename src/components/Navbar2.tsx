import React, { useState } from "react";
import { User, Bell, Settings, LogOut, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const Navbar2: React.FC = () => {
  const [active, setActive] = useState("Dashboard");
  const [showProfile, setShowProfile] = useState(false);

  const menuItems = ["Dashboard", "Cards", "Transactions", "Support"];

  return (
    <nav className="w-full bg-gray-900/60 backdrop-blur-xl border-b border-gray-700/40 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center relative">
        {/* Brand */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-extrabold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent cursor-pointer"
        >
          CredX
        </motion.div>

        {/* Center Nav Links */}
        <ul className="hidden md:flex items-center gap-8 text-gray-300 font-medium">
          {menuItems.map((item) => (
            <motion.li
              key={item}
              whileHover={{ scale: 1.1 }}
              onClick={() => setActive(item)}
              className={`relative cursor-pointer transition-all ${
                active === item ? "text-yellow-400" : "hover:text-white"
              }`}
            >
              {item}
              {active === item && (
                <motion.div
                  layoutId="underline"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"
                />
              )}
            </motion.li>
          ))}
        </ul>

        {/* Right Icons */}
        <div className="flex items-center gap-5">
          <motion.div
            whileHover={{ scale: 1.2 }}
            className="relative cursor-pointer"
          >
            <Bell
              size={22}
              className="text-gray-300 hover:text-yellow-400 transition-all"
            />
            {/* Notification dot */}
            <span className="absolute top-0 right-0 bg-yellow-400 w-2.5 h-2.5 rounded-full border border-gray-900 animate-pulse"></span>
          </motion.div>

          <motion.div whileHover={{ scale: 1.2 }}>
            <Settings
              size={22}
              className="text-gray-300 hover:text-yellow-400 cursor-pointer transition-all"
            />
          </motion.div>

          {/* Profile Dropdown */}
          <div className="relative">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setShowProfile(!showProfile)}
            >
              <div className="p-1.5 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400">
                <User size={22} className="text-black" />
              </div>
              <ChevronDown
                size={18}
                className={`text-gray-300 transition-transform ${
                  showProfile ? "rotate-180" : ""
                }`}
              />
            </motion.div>

            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-3 bg-gray-900/90 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-xl p-3 w-48"
              >
                <div className="px-3 py-2 border-b border-gray-700">
                  <p className="text-yellow-400 font-semibold">John Doe</p>
                  <p className="text-sm text-gray-400">john.doe@credx.com</p>
                </div>
                <ul className="mt-2 text-gray-300 text-sm">
                  <li className="p-2 hover:bg-gray-800 rounded-lg cursor-pointer transition">
                    My Profile
                  </li>
                  <li className="p-2 hover:bg-gray-800 rounded-lg cursor-pointer transition">
                    Account Settings
                  </li>
                  <li className="p-2 hover:bg-gray-800 rounded-lg cursor-pointer transition flex items-center gap-2 text-red-400">
                    <LogOut size={16} />
                    Logout
                  </li>
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar2;
