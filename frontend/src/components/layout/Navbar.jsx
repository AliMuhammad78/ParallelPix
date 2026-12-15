import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  Cpu,
  Menu,
  X,
  ArrowUpRight,
  Zap,
} from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Processing Lab", path: "/processing" },
  { name: "Batch", path: "/batch" },
  { name: "Benchmarks", path: "/benchmarks" },
  { name: "Visualization", path: "/visualization" },
  { name: "System", path: "/system" },
  { name: "Architecture", path: "/architecture" },
  { name: "About", path: "/about" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">

      <div className="container-custom">

        <div className="flex h-20 items-center justify-between gap-6">

          {/* Logo */}

          <Link
            to="/"
            className="flex shrink-0 items-center gap-3"
            onClick={() => setMenuOpen(false)}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/10">

              <Cpu size={25} className="text-primary" />

            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                Parallel<span className="text-primary">Pix</span>
              </h1>

              <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-muted">
                GPU Computing
              </p>
            </div>

          </Link>


          {/* Desktop Navigation */}

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 xl:flex"
          >

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `relative whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-primary-light"
                      : "text-muted hover:bg-white/5 hover:text-white"
                  }`
                }
              >

                {link.name}

                {pathname === link.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-primary"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

              </NavLink>
            ))}

          </nav>


          {/* Launch Lab Button */}

          <Link
            to="/processing"
            className="btn-primary hidden shrink-0 px-4 py-2.5 text-sm xl:inline-flex"
          >
            <Zap size={16} />

            Launch Lab

            <ArrowUpRight size={15} />
          </Link>


          {/* Mobile Menu Button */}

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-border bg-surface p-2.5 text-white transition-colors hover:border-primary xl:hidden"
          >

            {menuOpen ? (
              <X size={23} />
            ) : (
              <Menu size={23} />
            )}

          </button>

        </div>


        {/* Mobile Navigation */}

        <AnimatePresence>

          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden xl:hidden"
            >

              <div className="space-y-1 border-t border-border pb-6 pt-4">

                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === "/"}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-primary/10 text-primary-light"
                          : "text-muted hover:bg-surface hover:text-white"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}

                <Link
                  to="/processing"
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary mt-4 w-full"
                >
                  <Zap size={18} />

                  Launch Processing Lab

                  <ArrowUpRight size={17} />
                </Link>

              </div>

            </motion.nav>
          )}

        </AnimatePresence>

      </div>

    </header>
  );
}

export default Navbar;