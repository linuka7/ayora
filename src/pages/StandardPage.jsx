import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Check, MapPin, MessageCircle } from '../components/Icons';
import { pageContent } from '../data/content';
import useReveal from '../hooks/useReveal';

function toDateInputValue(date) {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().split('T')[0];
}

function ContactPage() {
  const [searchParams] = useSearchParams();
  const today = useMemo(() => toDateInputValue(new Date()), []);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    arrival: searchParams.get('arrival') || '',
    departure: searchParams.get('departure') || '',
    guests: searchParams.get('guests') || '2',
    residence: 'Open to recommendation',
    name: '',
    email: '',
    phone: '',
    details: '',
  });

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="contact-page">
      <div className="contact-page__intro" data-reveal>
        <p className="eyebrow">Private reservations</p>
        <h2>Tell us how you<br /><em>would like to feel.</em></h2>
        <p>Our reservations team will shape a stay around your dates, preferences and pace, then contact you personally within one business day.</p>

        <div className="contact-details">
          <a href="mailto:stay@ayora.example">stay@ayora.example</a>
          <a href="tel:+94000000000">+94 00 000 0000</a>
          <span><MapPin size={14} /> Southern Coast · Sri Lanka</span>
        </div>

        <div className="contact-assurance">
          <div><Check size={14} /><span>Personal reply</span></div>
          <div><Check size={14} /><span>No automated booking pressure</span></div>
          <div><Check size={14} /><span>Private airport transfers available</span></div>
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} data-reveal>
        <div className="form-kicker"><span>01</span><p>Your stay</p></div>
        <div className="form-row">
          <label>
            Arrival
            <input name="arrival" type="date" min={today} value={form.arrival} onChange={updateField} required />
          </label>
          <label>
            Departure
            <input name="departure" type="date" min={form.arrival || today} value={form.departure} onChange={updateField} required />
          </label>
        </div>
        <div className="form-row">
          <label>
            Guests
            <select name="guests" value={form.guests} onChange={updateField}>
              <option value="1">1 guest</option>
              <option value="2">2 guests</option>
              <option value="3">3 guests</option>
              <option value="4">4 guests</option>
              <option value="5+">5+ guests</option>
            </select>
          </label>
          <label>
            Residence
            <select name="residence" value={form.residence} onChange={updateField}>
              <option>Open to recommendation</option>
              <option>Ocean House</option>
              <option>Cliff Pavilion</option>
              <option>Garden Residence</option>
            </select>
          </label>
        </div>

        <div className="form-kicker"><span>02</span><p>About you</p></div>
        <div className="form-row">
          <label>
            Full name
            <input name="name" type="text" placeholder="Your name" value={form.name} onChange={updateField} required />
          </label>
          <label>
            Email address
            <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={updateField} required />
          </label>
        </div>
        <label>
          Phone number
          <input name="phone" type="tel" placeholder="Include country code" value={form.phone} onChange={updateField} />
        </label>

        <div className="form-kicker"><span>03</span><p>The details that matter</p></div>
        <label>
          What would make this stay meaningful?
          <textarea
            name="details"
            rows="5"
            placeholder="Tell us about your occasion, interests, dietary needs or anything you would like us to consider."
            value={form.details}
            onChange={updateField}
          />
        </label>

        <button className="button button--dark" type="submit">
          Send private request <ArrowUpRight size={16} strokeWidth={1.4} />
        </button>

        {submitted && (
          <div className="form-success" role="status">
            <Check size={18} />
            <div>
              <strong>Your request has been prepared.</strong>
              <span>This portfolio version confirms the complete booking flow. Connect Formspree or the resort booking system before launch to deliver requests by email.</span>
            </div>
          </div>
        )}

        <p className="form-note"><MessageCircle size={13} /> Prefer WhatsApp? Our reservations team can continue the conversation there.</p>
      </form>
    </section>
  );
}

function GalleryPage({ items }) {
  return (
    <section className="gallery-page">
      <div className="gallery-page__heading" data-reveal>
        <p className="eyebrow">The visual journal</p>
        <h2>Fragments of<br /><em>a quieter world.</em></h2>
      </div>
      <div className="gallery-grid">
        {items.map((item, index) => (
          <figure className={`gallery-item gallery-item--${(index % 5) + 1}`} key={`${item.caption}-${index}`} data-reveal>
            <img src={item.image} alt={item.caption} loading="lazy" decoding="async" />
            <figcaption><span>{String(index + 1).padStart(2, '0')}</span>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default function StandardPage({ type }) {
  useReveal();
  const page = pageContent[type] || pageContent.about;
  const isContact = type === 'contact';
  const isGallery = type === 'gallery';

  return (
    <>
      <section className="page-hero" style={{ '--page-image': `url(${page.hero})` }}>
        <div className="page-hero__overlay" />
        <div className="page-hero__grain" />
        <div className="page-hero__index"><span>AYORA</span><span>{page.eyebrow}</span></div>
        <div className="page-hero__content">
          <p className="eyebrow eyebrow--light">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
        </div>
      </section>

      {isContact ? (
        <ContactPage />
      ) : isGallery ? (
        <GalleryPage items={page.items} />
      ) : (
        <section className="editorial-page">
          <div className="editorial-page__statement" data-reveal>
            <p className="eyebrow">The AYORA approach</p>
            <h2>{page.statement}</h2>
          </div>

          <div className="editorial-grid">
            {page.items.map((item, index) => (
              <article className="editorial-card" key={item.name} data-reveal>
                <div className="editorial-card__image">
                  <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="editorial-card__copy">
                  <p className="eyebrow">{item.eyebrow}</p>
                  <h3>{item.name}</h3>
                  <p>{item.copy}</p>
                  {item.meta && <span className="editorial-card__meta">{item.meta}</span>}
                  <Link to="/contact">Enquire privately <ArrowUpRight size={14} strokeWidth={1.35} /></Link>
                </div>
              </article>
            ))}
          </div>

          <div className="editorial-page__closing" data-reveal>
            <p className="eyebrow">Your time, considered</p>
            <h2>There is no standard stay<br /><em>because there is no standard guest.</em></h2>
            <Link className="button button--dark" to="/contact">
              Request your stay <ArrowUpRight size={16} strokeWidth={1.4} />
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
