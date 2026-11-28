import { FaGithub } from "react-icons/fa";
import { useLanguage } from "../context/useLanguage";
import { translations } from "../i18n";

export default function Hero() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <p className="hero-eyebrow">PORTFOLIO</p>

        <h1 className="hero-title">
          <span className="hero-title-intro">Hi, I'm</span>
          <span className="hero-title-name">Misa.</span>
        </h1>

        <p className="hero-role">
          Indie App Developer
          <span className="hero-location">Based in Tokyo, Japan.</span>
        </p>

        <p className="hero-description">{t.hero.description}</p>

        <div className="hero-actions">
          <a
            href="https://github.com/misadev19"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-link-primary"
          >
            <FaGithub size={24} />
            View Github
          </a>
        </div>
      </div>

      <div className="hero-side-label">TOKYO · JAPAN · INDIE APP DEVELOPER</div>

      <div className="hero-bottom">
        <span className="hero-bottom-label">BOLD. MINIMAL. TIMELESS.</span>

        <div className="hero-bottom-line">
          <span />
        </div>
      </div>
    </section>
  );
}
