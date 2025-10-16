import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";
import { HiMenuAlt3, HiX } from "react-icons/hi"; // For hamburger icons

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const base =
    "px-4 py-2 rounded-lg transition-all duration-200 font-medium block";
  const active = ({ isActive }) =>
    isActive
      ? `${base} bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg`
      : `${base} text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 hover:text-gray-900 dark:hover:text-white`;

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-neutral-950/80 border-b border-gray-200 dark:border-neutral-800 shadow-sm w-full overflow-x-hidden">
      <nav className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="font-bold text-lg sm:text-xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 whitespace-nowrap"
        >
          Ranjan Kumar
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-3">
          <NavLink to="/" className={active} end>
            Home
          </NavLink>
          {/* <NavLink to="/about" className={active}>
            About
          </NavLink> */}
          <NavLink to="/projects" className={active}>
            Projects
          </NavLink>
          
          <NavLink to="/contact" className={active}>
            Contact
          </NavLink>
          <ThemeToggle />
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-800 transition"
        >
          {menuOpen ? (
            <HiX className="w-6 h-6 text-gray-800 dark:text-gray-200" />
          ) : (
            <HiMenuAlt3 className="w-6 h-6 text-gray-800 dark:text-gray-200" />
          )}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-2 bg-white dark:bg-neutral-900 border-t border-gray-200 dark:border-neutral-800 px-4 py-4">
          <NavLink
            to="/"
            className={active}
            end
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/projects"
            className={active}
            onClick={() => setMenuOpen(false)}
          >
            Projects
          </NavLink>
          {/* <NavLink
            to="/about"
            className={active}
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink> */}
          <NavLink
            to="/contact"
            className={active}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>
          <div className="pt-2 border-t border-gray-200 dark:border-neutral-800">
            <ThemeToggle />
          </div>
        </div>
      )}
    </header>
  );
}
