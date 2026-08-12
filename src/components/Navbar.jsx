import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home", type: "route", to: "/" },
  { label: "Features", type: "route", to: "/features" },
  { label: "Solutions", type: "route", to: "/solutions" },
  { label: "Pricing", type: "route", to: "/products" },
  { label: "Resources", type: "route", to: "/resources" },
];

function NavigationLink({ link, onClick, className }) {
  if (link.type === "route") {
    return <Link to={link.to} onClick={onClick} className={className}>{link.label}</Link>;
  }

  return <a href={link.href} onClick={onClick} className={className}>{link.label}</a>;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl" aria-label="Main navigation">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" onClick={closeMenu} className="group flex items-center gap-2.5" aria-label="Nova home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-lg font-black text-white shadow-lg shadow-violet-500/25 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">N</span>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">Nova<span className="text-violet-600">.</span></span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => <NavigationLink key={link.label} link={link} className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-violet-50 hover:text-violet-700" />)}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="/#login" className="px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-violet-700">Log in</a>
          <a href="/#get-started" className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-violet-600 hover:shadow-violet-500/25">Get started <span aria-hidden="true">&rarr;</span></a>
        </div>

        <button type="button" onClick={() => setIsOpen((open) => !open)} className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-slate-800 transition hover:bg-violet-50 hover:text-violet-700 lg:hidden" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls="mobile-navigation">
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <div id="mobile-navigation" className="border-t border-slate-200 bg-white lg:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-5 py-5 sm:px-8">
            {NAV_LINKS.map((link) => <NavigationLink key={link.label} link={link} onClick={closeMenu} className="block rounded-xl px-4 py-3 text-base font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-700" />)}
            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5">
              <a href="/#login" onClick={closeMenu} className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-slate-800">Log in</a>
              <a href="/#get-started" onClick={closeMenu} className="rounded-xl bg-violet-600 px-4 py-3 text-center text-sm font-bold text-white shadow-lg shadow-violet-500/25">Get started</a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
