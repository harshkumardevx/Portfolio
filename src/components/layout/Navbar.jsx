import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn, FaBars, FaTimes } from "react-icons/fa";
import { navigation } from "../../data/navigation";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll while the mobile menu is open, and let Escape close it.
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  // Close the menu automatically if the viewport grows past the mobile
  // breakpoint (e.g. rotating a tablet to landscape).
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");
    const handler = (e) => {
      if (e.matches) setMenuOpen(false);
    };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-t border-[#242424] bg-[#0a0a0b]">
      <nav className="mx-auto flex h-21.5 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a
          href="/"
          className="text-2xl font-semibold text-gray-300"
          onClick={() => setMenuOpen(false)}
        >
          Harsh Kumar<span className="text-yellow-500">.</span>
        </a>

        {/* Right Side */}
        <div className="flex items-center gap-5 sm:gap-8">
          {/* Navigation — desktop */}
          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-gray-300 transition-colors duration-300 hover:text-gray-100 hover:underline underline-offset-5"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 border-l border-[#3a3a3a] pl-5 sm:pl-6">
            <a
              href="https://linkedin.com/in/harsh-kumar-devx"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-300 transition-colors duration-300 hover:text-gray-100"
            >
              <FaLinkedinIn size={18} />
            </a>

            <a
              href="https://github.com/harshkumardevx"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray-300 transition-colors duration-300 hover:text-gray-100"
            >
              <FaGithub size={20} />
            </a>
          </div>

          {/* Menu toggle — mobile only */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            className="flex h-9 w-9 items-center justify-center text-gray-300 transition-colors duration-300 hover:text-gray-100 md:hidden"
          >
            {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      <div
        id="mobile-nav-panel"
        className="overflow-hidden border-t border-[#242424] bg-[#0a0a0b] transition-[grid-template-rows] duration-300 ease-out md:hidden"
        style={{
          display: "grid",
          gridTemplateRows: menuOpen ? "1fr" : "0fr",
        }}
      >
        <div className="min-h-0">
          <div className="flex flex-col px-6 py-4">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#242424] py-4 text-base font-medium text-gray-300 transition-colors duration-300 last:border-b-0 hover:text-gray-100"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
