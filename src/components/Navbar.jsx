import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX, FiSun, FiMoon, FiDownload } from "react-icons/fi";
import { useEffect, useState } from "react";
import { navLinks, personal } from "@/data/portfolioData";
import useTheme from "@/hooks/useTheme";
import Button from "@/components/ui/Button";

/** Sticky, responsive navigation with theme toggle and mobile drawer. */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3">
      <div className="section-shell">
        <nav
          className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled ? "glass-strong" : "border border-transparent"
          }`}
        >
          <a href="#home" className="font-display text-base font-semibold tracking-tight">
            <span className="text-gradient">Kshitiz</span>
            <span className="text-muted-foreground">.dev</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-glass hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-label="Toggle theme"
              className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
            >
              {theme === "dark" ? <FiSun size={16} /> : <FiMoon size={16} />}
            </button>
            <Button
              href={personal.resumeUrl}
              download
              size="sm"
              className="hidden sm:inline-flex"
              aria-label="Download resume"
            >
              <FiDownload size={14} /> Resume
            </Button>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="grid size-9 place-items-center rounded-full border border-border text-foreground lg:hidden"
            >
              {open ? <FiX size={17} /> : <FiMenu size={17} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass-strong mt-2 grid gap-1 rounded-3xl p-3 lg:hidden"
            >
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-glass hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}