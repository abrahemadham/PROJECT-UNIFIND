import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const navClass = ({ isActive }: { isActive: boolean }) =>
  `py-1 transition-colors hover:text-lime ${isActive ? "border-b-2 border-lime text-lime" : "text-white"}`;

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const reportActive = pathname.startsWith("/report-");

  return (
    <header className="sticky top-0 z-30 border-b-2 border-gold bg-forest text-white shadow-sm">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <NavLink to="/" end className="flex shrink-0 items-center gap-2" onClick={() => setMenuOpen(false)}>
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white">
            <img src="/logo.png" alt="UNIFIND Logo" className="h-full w-full object-contain" />
          </span>
          <span className="text-xl font-bold tracking-tight">UNIFIND</span>
        </NavLink>

        <nav className="hidden items-center gap-5 md:flex lg:gap-8" aria-label="Main navigation">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/browse" className={navClass}>Browse Items</NavLink>
          <Link to="/report-lost" className={`py-1 transition-colors hover:text-lime ${reportActive ? "border-b-2 border-lime text-lime" : "text-white"}`}>Report Item</Link>
          <NavLink to="/profile" className={navClass}>My Profile</NavLink>
        </nav>

        <NavLink to="/login" className={({ isActive }) => `hidden rounded-md px-4 py-2 font-semibold transition hover:brightness-95 sm:inline-flex ${isActive ? "bg-white text-forest" : "bg-lime text-forest"}`}>Login / Sign Up</NavLink>

        <button type="button" aria-label="Toggle navigation menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="rounded-md border border-white/30 px-3 py-2 md:hidden">
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-4 border-t border-white/20 px-5 py-4 md:hidden" aria-label="Mobile navigation">
          <NavLink to="/" end className={navClass} onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/browse" className={navClass} onClick={() => setMenuOpen(false)}>Browse Items</NavLink>
          <Link to="/report-lost" className={`py-1 ${reportActive ? "border-b-2 border-lime text-lime" : "text-white"}`} onClick={() => setMenuOpen(false)}>Report Item</Link>
          <NavLink to="/profile" className={navClass} onClick={() => setMenuOpen(false)}>My Profile</NavLink>
          <NavLink to="/login" className="w-fit rounded-md bg-lime px-4 py-2 font-semibold text-forest" onClick={() => setMenuOpen(false)}>Login / Sign Up</NavLink>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
