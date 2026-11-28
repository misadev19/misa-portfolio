import { translations } from "../i18n";
import { useLanguage } from "../context/useLanguage";
import SectionTransition from "./SectionTransition";

export default function Contact() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <p className="contact-eyebrow">{t.contact.eyebrow}</p>

        <h2 className="contact-title">{t.contact.title}</h2>

        <div className="contact-content">
          <p>{t.contact.description}</p>
        </div>

        <div className="contact-email-area">
          <a
            href="mailto:hello.misa.dev@gmail.com"
            className="contact-email-link"
          >
            hello.misa.dev@gmail.com
          </a>
        </div>
      </div>

      <p className="contact-copyright">© 2026 Misa. All rights reserved.</p>

      <SectionTransition />
    </section>
  );
}
