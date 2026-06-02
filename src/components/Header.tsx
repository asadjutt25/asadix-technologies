import { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/", icon: "🏠" },
  { name: "Products", path: "/products", icon: "🛍️" },
  { name: "About", path: "/about", icon: "💼" },
  { name: "Contact", path: "/contact", icon: "✉️" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (currentScrollY / docHeight) * 100 : 0;

    setScrollProgress(progress);
    setScrolled(currentScrollY > 30);

    // Auto-hide on scroll down, show on scroll up
    if (currentScrollY > lastScrollY && currentScrollY > 200) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setLastScrollY(currentScrollY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          hidden && !mobileOpen
            ? "-translate-y-full"
            : "translate-y-0"
        } ${
          scrolled
            ? "bg-white/85 backdrop-blur-2xl shadow-[0_8px_40px_rgba(95,75,139,0.08)] border-b border-primary/5"
            : "bg-white/60 backdrop-blur-xl border-b border-transparent"
        }`}
      >
        {/* Scroll progress bar */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-transparent z-50">
          <div
            className="h-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-[72px]">
            {/* ===== LOGO ===== */}
            <Link to="/" className="flex items-center gap-3 group relative">
              {/* Logo glow */}
              <div className="absolute -inset-3 bg-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

              <div className="relative">
                {/* Rotating border */}
                <div className="absolute -inset-[3px] rounded-[14px] bg-gradient-to-r from-primary via-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-spin-slow" />

                <div className="relative w-10 h-10 md:w-11 md:h-11 rounded-xl bg-gradient-to-br from-primary via-primary to-primary-dark flex items-center justify-center shadow-lg shadow-primary/25 group-hover:shadow-primary/40 transition-all duration-500 group-hover:scale-105 overflow-hidden">
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  </div>

                  <svg
                    viewBox="0 0 40 40"
                    className="relative w-6 h-6 text-white drop-shadow-sm"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polygon points="20,4 36,12 36,28 20,36 4,28 4,12" />
                    <line x1="20" y1="4" x2="20" y2="36" />
                    <line x1="4" y1="12" x2="36" y2="28" />
                    <line x1="36" y1="12" x2="4" y2="28" />
                    <circle cx="20" cy="20" r="3" fill="currentColor" />
                  </svg>
                </div>
              </div>

              <div className="relative flex flex-col">
                <span className="text-lg md:text-xl font-extrabold tracking-wider leading-none">
                  <span className="bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
                    ASAD
                  </span>
                  <span className="bg-gradient-to-r from-secondary-dark to-primary bg-clip-text text-transparent">
                    IX
                  </span>
                </span>
                <span className="text-[9px] md:text-[10px] text-text-light tracking-[0.25em] uppercase font-medium">
                  Technologies
                </span>
              </div>
            </Link>

            {/* ===== DESKTOP NAV ===== */}
            <nav className="hidden md:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="relative group px-4 py-2.5"
                  >
                    {/* Hover background */}
                    <div
                      className={`absolute inset-0 rounded-xl transition-all duration-300 ${
                        isActive
                          ? "bg-primary/8 scale-100"
                          : "bg-transparent group-hover:bg-primary/5 scale-95 group-hover:scale-100"
                      }`}
                    />

                    {/* Text */}
                    <span
                      className={`relative text-sm font-semibold transition-colors duration-300 ${
                        isActive
                          ? "text-primary"
                          : "text-text-dark group-hover:text-primary"
                      }`}
                    >
                      {link.name}
                    </span>

                    {/* Active indicator - animated dot + line */}
                    <div
                      className={`absolute -bottom-0.5 left-1/2 -translate-x-1/2 flex items-center gap-[2px] transition-all duration-500 ${
                        isActive
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-1"
                      }`}
                    >
                      <span className="w-1 h-1 rounded-full bg-secondary" />
                      <span className="w-4 h-[2px] rounded-full bg-gradient-to-r from-primary to-secondary" />
                      <span className="w-1 h-1 rounded-full bg-primary" />
                    </div>

                    {/* Hover tooltip with icon */}
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 pointer-events-none">
                      <div className="px-2 py-0.5 rounded-md bg-text-dark text-white text-[10px] font-medium whitespace-nowrap shadow-lg">
                        {link.icon} {link.name}
                      </div>
                      <div className="w-2 h-2 bg-text-dark rotate-45 mx-auto -mt-1" />
                    </div>
                  </Link>
                );
              })}

              {/* Divider */}
              <div className="w-px h-6 bg-gray-200 mx-2" />

              {/* CTA Button */}
              <Link
                to="/contact"
                className="group relative ml-1 px-6 py-2.5 rounded-xl overflow-hidden"
              >
                {/* Button gradient background */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark transition-all duration-500" />

                {/* Hover shimmer */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                </div>

                {/* Glow effect */}
                <div className="absolute inset-0 rounded-xl shadow-lg shadow-primary/0 group-hover:shadow-primary/30 transition-all duration-500" />

                <span className="relative flex items-center gap-2 text-white text-sm font-semibold">
                  Get Started
                  <svg
                    className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
            </nav>

            {/* ===== MOBILE TOGGLE ===== */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden relative w-11 h-11 flex items-center justify-center rounded-xl transition-all duration-300 ${
                mobileOpen
                  ? "bg-primary/10 text-primary rotate-0"
                  : "bg-primary/5 text-text-dark hover:bg-primary/10 hover:text-primary"
              }`}
              aria-label="Toggle menu"
            >
              <div className="w-[18px] h-[14px] flex flex-col justify-between relative">
                <span
                  className={`block h-[2px] rounded-full bg-current transform-gpu transition-all duration-300 origin-center ${
                    mobileOpen
                      ? "rotate-45 translate-y-[6px] w-full"
                      : "w-full"
                  }`}
                />
                <span
                  className={`block h-[2px] rounded-full bg-current transition-all duration-200 ${
                    mobileOpen
                      ? "opacity-0 scale-x-0 w-0"
                      : "opacity-100 scale-x-100 w-3/4"
                  }`}
                />
                <span
                  className={`block h-[2px] rounded-full bg-current transform-gpu transition-all duration-300 origin-center ${
                    mobileOpen
                      ? "-rotate-45 -translate-y-[6px] w-full"
                      : "w-1/2 ml-auto"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* ===== MOBILE MENU OVERLAY ===== */}
      <div
        className={`md:hidden fixed inset-0 z-40 transition-all duration-500 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-500 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl shadow-primary/10 transform transition-transform duration-500 ease-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Menu Header */}
          <div className="flex items-center justify-between p-5 border-b border-gray-100">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2"
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-md shadow-primary/20">
                <svg
                  viewBox="0 0 40 40"
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <polygon points="20,4 36,12 36,28 20,36 4,28 4,12" />
                  <circle cx="20" cy="20" r="3" fill="currentColor" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-extrabold text-primary tracking-wider leading-none">
                  ASADIX
                </span>
                <span className="text-[8px] text-text-light tracking-[0.2em] uppercase">
                  Technologies
                </span>
              </div>
            </Link>
            <button
              onClick={() => setMobileOpen(false)}
              className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-primary/10 flex items-center justify-center text-text-dark hover:text-primary transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Nav Links */}
          <div className="p-5 space-y-1">
            {navLinks.map((link, idx) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    mobileOpen
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 translate-x-8"
                  } ${
                    isActive
                      ? "bg-primary/8 text-primary"
                      : "text-text-dark hover:bg-primary/5 hover:text-primary"
                  }`}
                  style={{
                    transitionDelay: mobileOpen ? `${150 + idx * 60}ms` : "0ms",
                  }}
                >
                  {/* Icon circle */}
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center text-base transition-colors ${
                      isActive
                        ? "bg-primary/15"
                        : "bg-gray-100 group-hover:bg-primary/10"
                    }`}
                  >
                    {link.icon}
                  </div>

                  <div className="flex-1">
                    <span>{link.name}</span>
                  </div>

                  {/* Active dot */}
                  {isActive && (
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary" />
                  )}

                  {/* Arrow */}
                  <svg
                    className={`w-4 h-4 transition-all duration-300 ${
                      isActive ? "text-primary" : "text-gray-300"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </Link>
              );
            })}
          </div>

          {/* Divider */}
          <div className="mx-5 border-t border-gray-100" />

          {/* CTA */}
          <div className="p-5">
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className={`flex items-center justify-center gap-2 w-full px-6 py-4 bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-bold rounded-xl shadow-lg shadow-primary/25 transition-all duration-500 ${
                mobileOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: mobileOpen ? "400ms" : "0ms" }}
            >
              Get Started
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>

          {/* Bottom Info */}
          <div
            className={`absolute bottom-0 left-0 right-0 p-5 border-t border-gray-100 bg-gradient-to-t from-gray-50/50 to-transparent transition-all duration-500 ${
              mobileOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: mobileOpen ? "500ms" : "0ms" }}
          >
            {/* Social links */}
            <div className="flex items-center justify-center gap-2 mb-4">
              {[
                {
                  icon: (
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  ),
                  url: "https://facebook.com",
                },
                {
                  icon: (
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  ),
                  url: "https://linkedin.com",
                },
                {
                  icon: (
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  ),
                  url: "https://github.com",
                },
                {
                  icon: (
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  ),
                  url: "https://twitter.com",
                },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-primary/10 flex items-center justify-center text-text-muted hover:text-primary transition-all duration-300 hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-text-light">
              <span>©{new Date().getFullYear()} ASADIX</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                Made with <span className="text-accent text-xs">♥</span> in Pakistan
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}