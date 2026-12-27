import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { activeSocials, site } from "@/lib/site";

/** « Travaillons ensemble » : mail, CV, ville, téléphone et réseaux. En bas de l'accueil et de la page Moi. */
export function ContactSection({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const cv = site.cv?.[lang];

  return (
    <section id="contact" className="section section-encre">
      <div className="container contact">
        <div>
          <h2 className="contact-title">
            {dict.contact.title}
            <span className="dot">.</span>
          </h2>
          <p className="lead">{dict.contact.intro}</p>
          <div className="hero-actions">
            <a href={`mailto:${site.email}`} className="button button-primary">
              <FontAwesomeIcon icon={faEnvelope} /> {site.email}
            </a>
            {cv && (
              <a href={cv} className="button button-ghost" download>
                <FontAwesomeIcon icon={faDownload} /> {dict.contact.downloadCv}
              </a>
            )}
          </div>
        </div>
        <dl className="contact-details">
          <div>
            <dt>{dict.contact.location}</dt>
            <dd>
              <FontAwesomeIcon icon={faLocationDot} /> {site.location[lang]}
            </dd>
          </div>
          {site.phone && (
            <div>
              <dt>{dict.contact.phone}</dt>
              <dd>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`}>
                  <FontAwesomeIcon icon={faPhone} /> {site.phone}
                </a>
              </dd>
            </div>
          )}
          {activeSocials.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon icon={s.icon} /> {s.url.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
