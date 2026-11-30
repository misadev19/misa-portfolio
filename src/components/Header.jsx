import { useEffect, useState } from "react";
import { useLanguage } from "../context/useLanguage";

import { FiGlobe } from "react-icons/fi";
import { FaGithub, FaXTwitter } from "react-icons/fa6";
import WebClap from "./WebClap";

const navItems = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const { language, changeLanguage } = useLanguage();
  const [languageOpen, setLanguageOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const closeMenu = () => {
    setMenuOpen(false);
    setLanguageOpen(false);
  };

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.4;

      let currentSection = "hero";

      navItems.forEach((item) => {
        const section = document.getElementById(item.id);

        if (section && section.offsetTop <= scrollPosition) {
          currentSection = item.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, []);

  return (
    <>
      <aside className={`sidebar ${menuOpen ? "menu-open" : ""}`}>
        <div className="sidebar-top">
          <a href="#hero" className="sidebar-brand" onClick={closeMenu}>
            Misa
          </a>
          <p className="sidebar-subtitle">Indie App Developer</p>
        </div>

        <button
          className="menu-button"
          onClick={() => {
            if (menuOpen) {
              setLanguageOpen(false);
            }
            setMenuOpen(!menuOpen);
          }}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
        </button>

        <nav className={`sidebar-nav ${menuOpen ? "open" : ""}`}>
          {navItems.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={closeMenu}
              className={`sidebar-nav-link ${
                activeSection === item.id ? "active" : ""
              }`}
              aria-current={activeSection === item.id ? "location" : undefined}
            >
              <span className="nav-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="sidebar-clap">
          <WebClap />
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-icons">
            <div className="language-menu">
              <button
                className="language-toggle"
                onClick={() => setLanguageOpen(!languageOpen)}
                aria-label="Change language"
                aria-expanded={languageOpen}
              >
                <FiGlobe size={30} />
              </button>

              {languageOpen && (
                <div className="language-dropdown">
                  <button
                    className={language === "en" ? "active" : ""}
                    onClick={() => {
                      changeLanguage("en");
                    }}
                  >
                    EN
                  </button>

                  <button
                    className={language === "jp" ? "active" : ""}
                    onClick={() => {
                      changeLanguage("jp");
                    }}
                  >
                    JP
                  </button>
                </div>
              )}
            </div>

            <a
              href="https://github.com/misadev19"
              target="_blank"
              rel="noopener noreferrer"
              className="sidebar-github"
              aria-label="GitHub"
            >
              <FaGithub size={30} />
            </a>
            <a
              href="https://x.com/misadev19"
              target="_blank"
              rel="noopener noreferrer"
              className="sidebar-x"
              aria-label="X"
            >
              <FaXTwitter size={27} />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
