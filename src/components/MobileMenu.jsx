import { useEffect } from "react";

export const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  useEffect(() => {
    // Lock body scroll when menu is open
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = ""; // Cleanup on unmount
    };
  }, [menuOpen]);

  const linkClass = `text-2xl font-semibold text-white my-4 transform transition-transform duration-300
    ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`;

  return (
    <>
      {/* Enlarged Close button */}
      <button
        onClick={() => setMenuOpen(false)}
        className={`fixed top-6 right-6 w-12 h-12 rounded-full bg-[rgba(0,0,0,0.5)] flex items-center justify-center text-white text-4xl focus:outline-none cursor-pointer transition-opacity duration-300 ${
          menuOpen ? "opacity-100 z-50" : "opacity-0 z-10 pointer-events-none"
        }`}
        aria-label="Close Menu"
      >
        &times;
      </button>

      {/* Menu content with slide animation */}
      <div
        className={`fixed top-0 right-0 w-[70%] h-screen bg-[rgba(10,10,10,0.8)] backdrop-blur-lg z-40 flex flex-col items-center justify-start pt-20 transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <a
          href="#home"
          className={linkClass}
          onClick={() => setMenuOpen(false)}
        >
          Home
        </a>
        <a
          href="#about"
          className={linkClass}
          onClick={() => setMenuOpen(false)}
        >
          About
        </a>
        <a
          href="#projects"
          className={linkClass}
          onClick={() => setMenuOpen(false)}
        >
          Projects
        </a>
        <a
          href="#contact"
          className={linkClass}
          onClick={() => setMenuOpen(false)}
        >
          Contact
        </a>
      </div>
    </>
  );
};
