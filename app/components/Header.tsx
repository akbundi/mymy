"use client";

import { motion } from "framer-motion";

interface HeaderProps {
  isAuthenticated: boolean;
  user: any;
  onLogout: () => void;
  onViewDashboard: () => void;
  currentView: string;
}

export default function Header({
  isAuthenticated,
  user,
  onLogout,
  onViewDashboard,
  currentView,
}: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <motion.div
          className="text-2xl font-display tracking-wider text-gold-gradient"
          whileHover={{ scale: 1.05 }}
        >
          PULSE
        </motion.div>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink href="#" active={currentView === "hero"}>
            DISCOVER
          </NavLink>
          <NavLink href="#" active={currentView === "discovery"}>
            SCANNER
          </NavLink>
          <NavLink
            href="#"
            active={currentView === "dashboard" || currentView === "result"}
          >
            PULSE DNA
          </NavLink>
        </nav>

        <div className="flex items-center gap-4">
          {isAuthenticated && user ? (
            <div className="flex items-center gap-4">
              <button
                onClick={onViewDashboard}
                className="hidden md:flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <span className="text-xs uppercase tracking-wider">MEMBER</span>
                <span className="font-medium">{user.name}</span>
              </button>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center text-sm font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
            </div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              MEMBER LOGIN
            </motion.button>
          )}
        </div>
      </div>
    </motion.header>
  );
}

function NavLink({
  href,
  children,
  active,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <a
      href={href}
      className={`text-sm tracking-wider transition-colors ${
        active ? "text-white" : "text-gray-400 hover:text-white"
      }`}
    >
      {children}
    </a>
  );
}
