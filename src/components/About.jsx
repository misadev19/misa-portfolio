import icon from "../assets/images/icon.png";
import { useLanguage } from "../context/useLanguage";
import { translations } from "../i18n";
import SectionTransition from "./SectionTransition";

export default function About() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="about" className="about">
      <div className="about-heading">
        <p className="about-eyebrow">{t.about.labels.heading}</p>
        <h2 className="logo">About</h2>
      </div>

      <div className="about-intro">
        <div className="about-image-wrap">
          <img src={icon} alt="Misa" />
        </div>

        <div className="about-intro-text">
          <span className="about-label">{t.about.labels.profile}</span>

          <h2>{t.about.name}</h2>

          <p className="about-role">Indie App Developer</p>

          <p className="about-profile-description">{t.about.intro}</p>
        </div>
      </div>

      <div className="about-section">
        <div className="about-section-heading">
          <span className="about-label">{t.about.labels.expertise}</span>
          <h2 className="about-section-title">{t.about.whatIDo.title}</h2>
        </div>

        <div className="about-grid">
          {t.about.whatIDo.items.map((item, index) => (
            <div className="about-item" key={index}>
              <span className="about-item-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="about-item-tech">{item.tech}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="about-bottom-grid">
        <div className="about-section about-approach">
          <span className="about-label">{t.about.labels.approach}</span>

          <h2 className="about-section-title">{t.about.approach.title}</h2>

          <p>{t.about.approach.text}</p>
        </div>

        <div className="about-section about-more">
          <span className="about-label">
            {t.about.labels.beyondDevelopment}
          </span>

          <h2 className="about-section-title">{t.about.moreAboutMe.title}</h2>

          <p>{t.about.moreAboutMe.text}</p>
        </div>
      </div>

      <SectionTransition />
    </section>
  );
}
