import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { NAV_ITEMS } from '../constants/data.js';
import { useSmoothScroll } from '../hooks/useSmoothScroll.js';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: -100 },
      { y: 0, duration: 0.6, ease: 'power3.out', delay: 0.3 }
    );
  }, []);

  const navItems = NAV_ITEMS.filter((item) => item.id !== 'hero');

  const handleNavClick = (id) => {
    scrollTo(id);
    setMenuOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-[#222] h-16"
    >
      <div className="flex items-center justify-between h-full px-6">
        <span className="font-mono text-sm text-white">alex.mercer</span>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-sm text-[#a1a1a1] hover:text-white transition-colors cursor-pointer bg-transparent border-none"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-1"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-0.5 bg-white transition-transform ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-white transition-opacity ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-white transition-transform ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <nav className="md:hidden flex flex-col gap-4 px-6 py-4 bg-black/90 backdrop-blur-md border-b border-[#222]">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-sm text-[#a1a1a1] hover:text-white transition-colors cursor-pointer bg-transparent border-none text-left"
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
