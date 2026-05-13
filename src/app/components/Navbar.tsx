import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/calculator", label: "Calculator" },
  { to: "/blog", label: "Journal" },
  { to: "/faq", label: "FAQ" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <motion.div
          layout
          className={`flex items-center justify-between rounded-full px-3 md:px-5 py-2.5 transition-all duration-500 ${
            scrolled ? "glass shadow-soft" : "glass/0 bg-white/40 backdrop-blur-md"
          }`}
        >
          <Link to="/" className="flex items-center gap-2 text-foreground pl-2">
            <Logo className="h-9 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5 relative">
            {links.map((l) => {
              const active = l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
              return (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  className="relative px-4 py-2 text-sm rounded-full transition-colors text-foreground/75 hover:text-foreground"
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-forest"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className={`relative z-10 ${active ? "text-white font-semibold" : ""}`}>
                    {l.label}
                  </span>
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="tel:8002745276"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-brass text-ink px-4 py-2 text-sm font-semibold shadow-brass hover:scale-[1.04] transition-transform"
            >
              <Phone className="h-4 w-4" /> (800) 274-5276
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden rounded-full p-2 hover:bg-secondary"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </motion.div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden mt-2 rounded-3xl glass shadow-soft p-3"
            >
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-2xl text-sm ${
                      isActive ? "bg-forest text-white font-semibold" : "text-foreground/80"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <a
                href="tel:8002745276"
                className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-brass text-ink px-4 py-3 text-sm font-semibold"
              >
                <Phone className="h-4 w-4" /> Call (800) 274-5276
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
