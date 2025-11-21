import { useState } from "react";
import { FiChevronDown, FiMenu, FiX, FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";
import Logo from "../img/listify-logo.png";
// **Import Listing правильно** — remove the semicolon inside string


export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-pink-50 to-yellow-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <img
          src={Logo}
          alt="Listify Logo"
          className="h-10 w-auto object-contain"
        />

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-black/70">
              Demo <FiChevronDown />
            </button>
            <div className="absolute left-0 hidden group-hover:block bg-white shadow-lg p-3 rounded-md w-40">
              <a className="block py-1 hover:text-black/70" href="#">
                Demo 1
              </a>
              <a className="block py-1 hover:text-black/70" href="#">
                Demo 2
              </a>
            </div>
          </div>

          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-black/70">
              Explore <FiChevronDown />
            </button>
            <div className="absolute left-0 hidden group-hover:block bg-white shadow-lg p-3 rounded-md w-40">
              <a className="block py-1 hover:text-black/70" href="#">
                Explore 1
              </a>
              <a className="block py-1 hover:text-black/70" href="#">
                Explore 2
              </a>
            </div>
          </div>

          <a href="#" className="hover:text-black/70">Our Addons</a>

          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-black/70">
              Pages <FiChevronDown />
            </button>
            <div className="absolute left-0 hidden group-hover:block bg-white shadow-lg p-3 rounded-md w-40">
              <a className="block py-1 hover:text-black/70" href="#">
                Page 1
              </a>
              <a className="block py-1 hover:text-black/70" href="#">
                Page 2
              </a>
            </div>
          </div>

          <a href="#" className="hover:text-black/70">Blog</a>
          <a href="#" className="hover:text-black/70">Log In</a>

          <FiSearch className="text-xl cursor-pointer hover:text-black/70" />

          {/* Link Wrapped Button */}
          <Link to="/listing">
            <button className="bg-black text-white px-5 py-2 rounded-xl hover:bg-black/80">
              Add Your Listings +
            </button>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white shadow-md px-5 py-4 space-y-3">
          <a href="#" className="block">Demo</a>
          <a href="#" className="block">Explore</a>
          <a href="#" className="block">Our Addons</a>
          <a href="#" className="block">Pages</a>
          <a href="#" className="block">Blog</a>
          <a href="#" className="block">Log In</a>

          <Link to="/listing">
            <button className="bg-black text-white px-4 py-2 rounded-xl w-full">
              Add Your Listings +
            </button>
          </Link>
        </div>
      )}
    </header>
  );
}
