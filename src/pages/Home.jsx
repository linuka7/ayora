import { ArrowDown, ArrowUpRight } from '../components/Icons';
import { Link } from 'react-router-dom';
import BookingBar from '../components/BookingBar';
import { experiences, images, villas } from '../data/content';
import useReveal from '../hooks/useReveal';

export default function Home() {
  useReveal();

  return (
    <>
      <section className="hero" style={{ '--hero-image': `url(${images.hero})` }}>
        <div className="hero__shade" />
        <div className="hero__vignette" />
        <div className="hero__grain" />

        <div className="hero__coordinates">
          <span>05° 57′ N</span>
          <span>80° 26′ E</span>
        </div>

        <div className="hero__location">
          <span>Southern Coast</span>
          <span>Sri Lanka</span>
        </div>

        <div className="hero__content">
          <p className="eyebrow eyebrow--light hero__eyebrow">A private world between jungle and sea</p>
          <h1>
            <span>Some places</span>
            <em>are not found.</em>
          </h1>
          <p className="hero__feeling">They are felt.</p>
          <div className="hero__actions">
            <Link className="button button--light" to="/villas">
              Enter AYORA <ArrowUpRight size={16} strokeWidth={1.4} />
            </Link>
            <Link className="hero__secondary" to="/about">
              Our philosophy <ArrowUpRight size={14} strokeWidth={1.3} />
            </Link>
          </div>
        </div>

        <a className="hero__scroll" href="#intro">
          <span>Scroll to arrive</span>
          <ArrowDown size={15} strokeWidth={1.3} />
        </a>

        <BookingBar />
      </section>

      <section className="intro" id="intro">
        <div className="intro__statement" data-reveal>
          <p className="eyebrow">Where the island meets stillness</p>
          <h2>
            Between the last line of jungle<br />
            and the first breath of ocean,<br />
            <em>AYORA begins.</em>
          </h2>
        </div>

        <div className="intro__lower" data-reveal>
          <div className="intro__body">
            <p>Only fourteen private sanctuaries, composed around open sky, tropical silence and an unbroken horizon.</p>
            <Link className="text-link" to="/about">
              Our philosophy <ArrowUpRight size={14} strokeWidth={1.35} />
            </Link>
          </div>
          <div className="intro__facts" aria-label="AYORA details">
            <div><strong>14</strong><span>Private residences</span></div>
            <div><strong>01</strong><span>Secluded coastline</span></div>
            <div><strong>24h</strong><span>Personal host</span></div>
          </div>
        </div>
      </section>

      <section className="image-manifesto">
        <div className="image-manifesto__image" style={{ '--manifesto-image': `url(${images.architecture})` }}>
          <span className="image-caption">Architecture · AYORA</span>
        </div>
        <div className="image-manifesto__copy" data-reveal>
          <span className="chapter-number">01</span>
          <p className="eyebrow eyebrow--light">A slower architecture</p>
          <h2>Architecture that<br /><em>yields to the wild.</em></h2>
          <p>Stone, shade and water follow the natural line of the land. Existing trees remain the centre of the composition. Nothing asks for attention. Everything rewards it.</p>
          <Link className="text-link text-link--light" to="/about">
            Discover the story <ArrowUpRight size={14} strokeWidth={1.35} />
          </Link>
        </div>
      </section>

      <section className="villas-section">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow">Fourteen private sanctuaries</p>
            <h2>A room is somewhere you stay.<br /><em>This is somewhere you disappear.</em></h2>
          </div>
          <Link className="text-link" to="/villas">
            Explore all residences <ArrowUpRight size={14} strokeWidth={1.35} />
          </Link>
        </div>

        <div className="villa-list">
          {villas.map((villa, index) => (
            <article className={`villa-feature villa-feature--${index + 1}`} key={villa.name} data-reveal>
              <div className="villa-feature__image">
                <img src={villa.image} alt={`${villa.name} at AYORA`} loading="lazy" decoding="async" />
                <span>{villa.number}</span>
              </div>
              <div className="villa-feature__copy">
                <p className="eyebrow">{villa.eyebrow}</p>
                <h3>{villa.name}</h3>
                <p>{villa.copy}</p>
                <ul>
                  {villa.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <span className="villa-feature__meta">{villa.meta}</span>
                <Link className="circle-link" to="/villas" aria-label={`Explore ${villa.name}`}>
                  <ArrowUpRight size={18} strokeWidth={1.25} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-section">
        <div className="experience-section__intro" data-reveal>
          <p className="eyebrow eyebrow--light">The island, privately</p>
          <h2>Not itineraries.<br /><em>Encounters.</em></h2>
          <p>Some moments can be arranged. The unforgettable ones must be given enough space to unfold.</p>
          <Link className="text-link text-link--light" to="/experiences">
            Discover the island <ArrowUpRight size={14} strokeWidth={1.35} />
          </Link>
        </div>

        <div className="experience-stack">
          {experiences.map((item) => (
            <article className="experience-card" key={item.number} data-reveal>
              <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
              <div className="experience-card__overlay" />
              <span className="experience-card__number">{item.number}</span>
              <div className="experience-card__copy">
                <p>{item.label}</p>
                <h3>{item.title}</h3>
                <span>{item.text}</span>
                <Link to="/experiences">Discover <ArrowUpRight size={13} strokeWidth={1.35} /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sense-of-place">
        <div className="sense-of-place__image" style={{ '--place-image': `url(${images.aerialSriLanka})` }}>
          <span className="image-caption">Southern Province · Sri Lanka</span>
        </div>
        <div className="sense-of-place__copy" data-reveal>
          <p className="eyebrow">Made of this island</p>
          <h2>Not tropical by styling.<br /><em>Sri Lankan by nature.</em></h2>
          <p>Clay cooled by monsoon rain. Cinnamon smoke after dusk. Coconut timber, hand-cut stone, southern recipes and the instinctive generosity of the island.</p>
          <div className="sense-of-place__notes">
            <span>01 · Coastal craft</span>
            <span>02 · Garden-led cuisine</span>
            <span>03 · Ayurvedic wisdom</span>
          </div>
        </div>
      </section>

      <section className="rituals">
        <div className="rituals__image" style={{ '--ritual-image': `url(${images.sunsetPool})` }}>
          <span>Sunrise · 06:08</span>
        </div>
        <div className="rituals__copy" data-reveal>
          <p className="eyebrow">Rituals of AYORA</p>
          <h2>Days without schedules.<br /><em>Moments with meaning.</em></h2>
          <div className="rituals__items">
            <div><span>01</span><h3>Wake with the ocean</h3><p>Ceylon tea arrives before words are needed.</p></div>
            <div><span>02</span><h3>Eat from the island</h3><p>Menus follow the garden, market and tide.</p></div>
            <div><span>03</span><h3>Return restored</h3><p>Wellbeing shaped intuitively around you.</p></div>
          </div>
          <Link className="text-link" to="/wellness">
            Explore the rituals <ArrowUpRight size={14} strokeWidth={1.35} />
          </Link>
        </div>
      </section>

      <section className="quote-section" data-reveal>
        <p className="eyebrow">A guest reflection</p>
        <blockquote>
          “AYORA does not ask you to escape your life.<br />
          <em>It quietly returns you to it.”</em>
        </blockquote>
        <span>— Clara M. · Copenhagen</span>
      </section>
    </>
  );
}
