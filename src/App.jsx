import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  Castle,
  Check,
  Crown,
  Facebook,
  Gem,
  Heart,
  Image,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Moon,
  Palette,
  Phone,
  PlayCircle,
  Plus,
  Quote,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Table2,
  Volume2,
  VolumeX,
  WandSparkles,
  X,
} from "lucide-react";

const phoneDisplay = "(210) 823-2117";
const phoneHref = "tel:+12108232117";

const assets = {
  hero: "/assets/palace-hero.png",
  wedding: "/assets/wedding-ballroom.png",
  quince: "/assets/quinceanera-stage.png",
  linens: "/assets/linen-catalog.png",
};

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Rentals", href: "/rental-catalog" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Booking", href: "/booking" },
  { label: "Contact", href: "/contact" },
];

const services = [
  {
    icon: "Crown",
    title: "Wedding Styling",
    copy: "Ceremony, reception, sweetheart table, aisle, and ballroom styling with a polished royal finish.",
  },
  {
    icon: "Sparkles",
    title: "Quinceanera Decor",
    copy: "Sweet 15 stages, grand entrances, throne moments, and color stories made for an unforgettable reveal.",
  },
  {
    icon: "Table2",
    title: "Linen Rentals",
    copy: "Tablecloths, runners, overlays, chair covers, sashes, napkins, and premium backdrop textiles.",
  },
  {
    icon: "Castle",
    title: "Venue Transformation",
    copy: "Blank rooms become palace-inspired celebrations through lighting, florals, draping, and layout design.",
  },
  {
    icon: "CalendarCheck",
    title: "Event Planning",
    copy: "A calm, thoughtful planning experience from the first consultation to the final candlelight detail.",
  },
  {
    icon: "Palette",
    title: "Custom Themes",
    copy: "Royal blue, pearl, silver, champagne, blush, crystal, and fully custom palettes for your story.",
  },
];

const milestones = [
  {
    year: "2002",
    title: "The first transformation",
    copy: "My Cinderella Creations begins with handcrafted event details and a family-first design spirit.",
  },
  {
    year: "2008",
    title: "Linen palace grows",
    copy: "The rental collection expands with chair covers, overlays, runners, sashes, and signature textures.",
  },
  {
    year: "2014",
    title: "Full ballroom styling",
    copy: "Complete wedding and Sweet 15 transformations become the heart of the brand experience.",
  },
  {
    year: "2020",
    title: "Custom stage magic",
    copy: "Quinceanera stages, grand entrances, and themed installations become larger, brighter, and more refined.",
  },
  {
    year: "2026",
    title: "24 years of trust",
    copy: "Families continue choosing Norma's eye, care, and royal design touch for milestone celebrations.",
  },
];

const galleryItems = [
  {
    title: "Royal Wedding Ballroom",
    tag: "Wedding",
    image: assets.wedding,
    detail: "Crystal chandeliers, pearl florals, royal blue uplighting.",
  },
  {
    title: "Sweet 15 Palace Stage",
    tag: "Quinceanera",
    image: assets.quince,
    detail: "A throne-style stage with midnight glow and silver accents.",
  },
  {
    title: "Linen Atelier",
    tag: "Rentals",
    image: assets.linens,
    detail: "Satin, velvet, pearl napkins, crystal rings, and color swatches.",
  },
  {
    title: "Moonlit Palace Entrance",
    tag: "Entrance",
    image: assets.hero,
    detail: "Castle arches, grand staircase energy, and candlelit drama.",
  },
  {
    title: "Crystal Tablescape",
    tag: "Wedding",
    image: assets.wedding,
    detail: "Layered linens, polished silver, and soft gold candlelight.",
  },
  {
    title: "Princess Reveal Moment",
    tag: "Quinceanera",
    image: assets.quince,
    detail: "A cinematic entrance scene for a once-in-a-lifetime celebration.",
  },
  {
    title: "Pearl White Reception",
    tag: "Wedding",
    image: assets.wedding,
    detail: "Romantic table design with a royal invitation mood.",
  },
  {
    title: "Royal Blue Texture Story",
    tag: "Rentals",
    image: assets.linens,
    detail: "Velvet, satin, sequins, organza, and refined silver finishes.",
  },
];

const rentalProducts = [
  {
    name: "Royal Blue Velvet Runner",
    color: "Royal Blue",
    texture: "Velvet",
    occasion: "Wedding",
    accent: "Deep, dramatic, and perfect for head tables.",
  },
  {
    name: "Pearl White Satin Tablecloth",
    color: "Pearl White",
    texture: "Satin",
    occasion: "Wedding",
    accent: "Clean palace polish with a soft reflective glow.",
  },
  {
    name: "Silver Sequin Overlay",
    color: "Silver",
    texture: "Sequin",
    occasion: "Quinceanera",
    accent: "A sparkling layer for cake, gift, or sweetheart tables.",
  },
  {
    name: "Champagne Gold Napkin",
    color: "Soft Gold",
    texture: "Satin",
    occasion: "Gala",
    accent: "Warm candlelight tone for a regal place setting.",
  },
  {
    name: "Crystal Chair Sash",
    color: "Silver",
    texture: "Organza",
    occasion: "Wedding",
    accent: "A luminous finish for ceremony rows and reception chairs.",
  },
  {
    name: "Blush Palace Backdrop",
    color: "Blush",
    texture: "Drape",
    occasion: "Quinceanera",
    accent: "Soft romance for stage, photo, and entrance moments.",
  },
  {
    name: "Pearl Napkin Ring Set",
    color: "Pearl White",
    texture: "Crystal",
    occasion: "Wedding",
    accent: "Tiny chandelier energy at every place setting.",
  },
  {
    name: "Midnight Blue Chair Cover",
    color: "Royal Blue",
    texture: "Stretch",
    occasion: "Gala",
    accent: "A clean, tailored base for silver or pearl accents.",
  },
];

const testimonials = [
  {
    quote:
      "Norma took our empty hall and made it feel like a royal ballroom. Every table, light, and floral detail felt intentional.",
    name: "Marisol R.",
    event: "Wedding reception",
  },
  {
    quote:
      "My daughter's Sweet 15 entrance looked magical. It was elegant, organized, and more beautiful than we imagined.",
    name: "Patricia G.",
    event: "Quinceanera",
  },
  {
    quote:
      "The linens changed the entire room. The colors matched perfectly and the setup team handled everything with care.",
    name: "Andrea L.",
    event: "Linen rental and setup",
  },
  {
    quote:
      "We trusted My Cinderella Creations because of their experience, and they delivered a celebration our family will never forget.",
    name: "Daniela M.",
    event: "Family celebration",
  },
];

const faqs = [
  {
    question: "How is pricing determined?",
    answer:
      "Pricing depends on event type, guest count, venue needs, rental inventory, setup complexity, and custom decor. The consultation creates a clear proposal around your priorities.",
  },
  {
    question: "Do you deliver and set up rentals?",
    answer:
      "Yes. Delivery, setup, and pickup can be planned for linens, chair covers, backdrops, stages, and decor installations based on the event scope.",
  },
  {
    question: "Can you create a custom Cinderella-inspired theme?",
    answer:
      "Yes. The look can be royal blue, silver, pearl white, crystal, champagne, blush, or a fully custom palette while staying elegant and mature.",
  },
  {
    question: "How early should we book?",
    answer:
      "Luxury weddings and quinceaneras should be reserved as early as possible, especially for peak seasons. A date can be discussed during the consultation.",
  },
  {
    question: "Can we rent only linens?",
    answer:
      "Yes. Linen-only rentals are available, and they can also be paired with delivery, setup, chair styling, backdrops, or complete event design.",
  },
];

const pageTitles = {
  "/": "My Cinderella Creations | Luxury Wedding & Quinceanera Decor",
  "/about": "About | My Cinderella Creations",
  "/services": "Services | My Cinderella Creations",
  "/gallery": "Gallery | My Cinderella Creations",
  "/rental-catalog": "Rental Catalog | My Cinderella Creations",
  "/testimonials": "Testimonials | My Cinderella Creations",
  "/booking": "Book Consultation | My Cinderella Creations",
  "/contact": "Contact | My Cinderella Creations",
};

const iconMap = {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  Castle,
  Check,
  Crown,
  Facebook,
  Gem,
  Heart,
  Image,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Moon,
  Palette,
  Phone,
  PlayCircle,
  Plus,
  Quote,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Table2,
  Volume2,
  VolumeX,
  WandSparkles,
  X,
};

function IconGlyph({ name, size = 22, className = "" }) {
  const Glyph = iconMap[name] || Sparkles;
  return (
    <Glyph
      size={size}
      strokeWidth={1.75}
      className={className}
      aria-hidden="true"
    />
  );
}

function normalizePath(path) {
  const clean = path.replace(/\/+$/, "");
  return clean || "/";
}

export default function App() {
  const [route, setRoute] = useState(() =>
    normalizePath(window.location.pathname),
  );
  const pendingSection = useRef(null);

  const routes = useMemo(
    () => ({
      "/": HomePage,
      "/about": AboutPage,
      "/services": ServicesPage,
      "/gallery": GalleryPage,
      "/rental-catalog": RentalCatalogPage,
      "/testimonials": TestimonialsPage,
      "/booking": BookingPage,
      "/contact": ContactPage,
    }),
    [],
  );

  const CurrentPage = routes[route] || HomePage;

  const navigate = (href, sectionId) => {
    const nextRoute = normalizePath(href);
    pendingSection.current = sectionId || null;
    if (nextRoute !== route) {
      window.history.pushState({}, "", nextRoute);
      setRoute(nextRoute);
    } else if (sectionId) {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handlePop = () => setRoute(normalizePath(window.location.pathname));
    window.addEventListener("popstate", handlePop);
    return () => window.removeEventListener("popstate", handlePop);
  }, []);

  useEffect(() => {
    document.title = pageTitles[route] || pageTitles["/"];
    const sectionId = pendingSection.current;
    pendingSection.current = null;
    requestAnimationFrame(() => {
      if (sectionId) {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }, [route]);

  useEffect(() => {
    const revealItems = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 },
    );
    revealItems.forEach((item, index) => {
      item.style.setProperty(
        "--reveal-delay",
        `${Math.min(index * 45, 360)}ms`,
      );
      observer.observe(item);
    });
    return () => observer.disconnect();
  }, [route]);

  useEffect(() => {
    const updateParallax = () => {
      document.documentElement.style.setProperty(
        "--parallax",
        `${window.scrollY * 0.12}px`,
      );
    };
    updateParallax();
    window.addEventListener("scroll", updateParallax, { passive: true });
    return () => window.removeEventListener("scroll", updateParallax);
  }, []);

  return (
    <>
      <LoadingScreen />
      <SparkleCursor />
      <AmbientMusic />
      <Header route={route} navigate={navigate} />
      <main>
        <CurrentPage navigate={navigate} />
      </main>
      <LuxuryFooter navigate={navigate} />
    </>
  );
}

function Header({ route, navigate }) {
  const [open, setOpen] = useState(false);

  const handleNavigate = (href) => {
    navigate(href);
    setOpen(false);
  };

  return (
    <header className="site-header">
      <button
        className="brand-mark"
        onClick={() => handleNavigate("/")}
        aria-label="My Cinderella Creations home"
      >
        <span className="crest">
          <IconGlyph name="Crown" size={22} />
        </span>
        <span>
          <strong>My Cinderella Creations</strong>
          <small>Luxury decor since 2002</small>
        </span>
      </button>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {navLinks.map((link) => (
          <a
            href={link.href}
            key={link.href}
            className={route === link.href ? "active" : ""}
            onClick={(event) => {
              event.preventDefault();
              handleNavigate(link.href);
            }}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <a className="header-phone" href={phoneHref}>
        <IconGlyph name="Phone" size={18} />
        <span>{phoneDisplay}</span>
      </a>

      <button
        className="icon-button menu-button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Open menu"
      >
        <IconGlyph name={open ? "X" : "Menu"} size={24} />
      </button>

      <div className={`mobile-panel ${open ? "open" : ""}`}>
        {navLinks.map((link) => (
          <a
            href={link.href}
            key={link.href}
            className={route === link.href ? "active" : ""}
            onClick={(event) => {
              event.preventDefault();
              handleNavigate(link.href);
            }}
          >
            {link.label}
          </a>
        ))}
        <a href={phoneHref} className="mobile-phone">
          <IconGlyph name="Phone" size={18} />
          {phoneDisplay}
        </a>
      </div>
    </header>
  );
}

function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [leave, setLeave] = useState(false);

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => setLeave(true), 1250);
    const removeTimer = window.setTimeout(() => setVisible(false), 1800);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`loading-screen ${leave ? "leaving" : ""}`}
      aria-label="Loading My Cinderella Creations"
    >
      <div className="loader-crest">
        <IconGlyph name="Crown" size={42} />
      </div>
      <div className="carriage-loader" aria-hidden="true">
        <span className="carriage-cabin" />
        <span className="carriage-wheel wheel-left" />
        <span className="carriage-wheel wheel-right" />
        <span className="carriage-lantern" />
      </div>
      <p>Preparing the ballroom</p>
    </div>
  );
}

function SparkleCursor() {
  const cursorRef = useRef(null);
  const lastSparkle = useRef(0);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    const handleMove = (event) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }
      const now = Date.now();
      if (now - lastSparkle.current < 42) return;
      lastSparkle.current = now;

      const sparkle = document.createElement("span");
      const size = Math.random() * 8 + 5;
      sparkle.className = "trail-sparkle";
      sparkle.style.left = `${event.clientX}px`;
      sparkle.style.top = `${event.clientY}px`;
      sparkle.style.width = `${size}px`;
      sparkle.style.height = `${size}px`;
      sparkle.style.setProperty("--drift-x", `${Math.random() * 42 - 21}px`);
      document.body.appendChild(sparkle);
      window.setTimeout(() => sparkle.remove(), 720);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div className="glass-cursor" ref={cursorRef} aria-hidden="true">
      <span />
    </div>
  );
}

function AmbientMusic() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);
  const timerRef = useRef(null);

  const playTone = (context, frequency, delay) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    oscillator.connect(gain);
    gain.connect(context.destination);
    const start = context.currentTime + delay;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.055, start + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.2);
    oscillator.start(start);
    oscillator.stop(start + 1.25);
  };

  const startMusic = async () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const context = new AudioContext();
    audioRef.current = context;
    const motif = () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) =>
        playTone(context, frequency, index * 0.18),
      );
      [392, 493.88].forEach((frequency, index) =>
        playTone(context, frequency, 1.1 + index * 0.34),
      );
    };
    motif();
    timerRef.current = window.setInterval(motif, 5200);
    setPlaying(true);
  };

  const stopMusic = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
    audioRef.current?.close();
    audioRef.current = null;
    setPlaying(false);
  };

  useEffect(() => () => stopMusic(), []);

  return (
    <button
      className="music-toggle"
      onClick={playing ? stopMusic : startMusic}
      aria-pressed={playing}
      aria-label="Toggle royal background music"
    >
      <IconGlyph name={playing ? "Volume2" : "VolumeX"} size={20} />
    </button>
  );
}

function HomePage({ navigate }) {
  return (
    <>
      <HeroSection navigate={navigate} />
      <LegacySection />
      <SignatureServicesSection />
      <BeforeAfterSection />
      <RoyalGallerySection navigate={navigate} />
      <RentalCatalogSection />
      <QuinceaneraDreamsSection navigate={navigate} />
      <WeddingDreamsSection navigate={navigate} />
      <TestimonialsHall navigate={navigate} />
      <HowItWorksSection />
      <MeetNormaSection navigate={navigate} />
      <BookingBallroomSection />
      <SocialProofSection navigate={navigate} />
      <FAQSection />
      <FinalCtaSection navigate={navigate} />
    </>
  );
}

function HeroSection({ navigate }) {
  return (
    <section className="hero-section" id="home">
      <img
        className="hero-image"
        src={assets.hero}
        alt="Moonlit palace entrance with luxury celebration decor"
      />
      <div className="hero-veil" />
      <div className="star-field" />
      <div className="floating-royal crown-one">
        <IconGlyph name="Crown" size={28} />
      </div>
      <div className="floating-royal crown-two">
        <IconGlyph name="Gem" size={24} />
      </div>

      <div className="hero-content">
        <div className="brand-eyebrow" data-reveal>
          <span className="tiny-crest">
            <IconGlyph name="Crown" size={18} />
          </span>
          My Cinderella Creations
        </div>
        <h1 data-reveal>Where Every Celebration Becomes a Fairytale</h1>
        <p data-reveal>
          Luxury weddings, quinceaneras, linen rentals, event styling, and
          complete venue transformations designed with royal blue drama, pearl
          elegance, silver shimmer, and soft gold candlelight.
        </p>
        <div className="hero-actions" data-reveal>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/booking")}
          >
            Book Consultation
            <IconGlyph name="ArrowRight" size={18} />
          </button>
          <button
            className="btn btn-glass"
            onClick={() => navigate("/", "transformations")}
          >
            Explore Transformations
            <IconGlyph name="Sparkles" size={18} />
          </button>
        </div>
        <div className="hero-stats" data-reveal>
          <span>
            <strong>24+</strong>
            years since 2002
          </span>
          <span>
            <strong>6</strong>
            signature services
          </span>
          <span>
            <strong>100%</strong>
            custom event mood
          </span>
        </div>
      </div>
    </section>
  );
}

function SectionIntro({ eyebrow, title, copy, align = "center" }) {
  return (
    <div className={`section-intro ${align}`} data-reveal>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function LegacySection() {
  return (
    <section className="section legacy-section">
      <div className="section-shell">
        <SectionIntro
          eyebrow="24 years of magic"
          title="A legacy built on trust, transformation, and family celebrations"
          copy="Since 2002, Norma and My Cinderella Creations have helped families turn milestone days into rooms that feel emotional, intentional, and unforgettable."
        />

        <div className="legacy-grid">
          <div className="legacy-copy" data-reveal>
            <div className="royal-badge">
              <IconGlyph name="ShieldCheck" size={28} />
              <span>Trusted by families for 24+ years</span>
            </div>
            <h3>
              From first idea to final sparkle, every detail is guided with
              care.
            </h3>
            <p>
              The brand blends experienced planning with a palace-inspired eye:
              grand entrances, glowing tablescapes, linen texture, floral
              balance, and the kind of reveal guests remember long after
              midnight.
            </p>
            <div className="crest-row" aria-label="Brand strengths">
              {["Experience", "Rentals", "Styling", "Setup"].map((item) => (
                <span key={item}>
                  <IconGlyph name="Crown" size={16} />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="timeline">
            {milestones.map((item) => (
              <article className="timeline-item" key={item.year} data-reveal>
                <strong>{item.year}</strong>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SignatureServicesSection() {
  return (
    <section className="section palace-band">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Signature services"
          title="Everything needed for a royal transformation"
          copy="Choose one focused service or build a complete Cinderella-inspired design experience for your event."
        />
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title} data-reveal>
              <div className="service-icon">
                <IconGlyph name={service.icon} size={28} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <span className="card-line" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfterSection() {
  const [reveal, setReveal] = useState(58);

  return (
    <section className="section transformation-section" id="transformations">
      <div className="section-shell">
        <div className="split-heading">
          <SectionIntro
            align="left"
            eyebrow="Before and after"
            title="From ordinary to royal"
            copy="Slide across the ballroom to feel how lighting, linens, staging, and polished styling change the entire emotional temperature of a venue."
          />
          <div className="transformation-notes" data-reveal>
            <span>
              <IconGlyph name="WandSparkles" size={18} />
              Interactive reveal comparison
            </span>
            <span>
              <IconGlyph name="Moon" size={18} />
              Midnight magic atmosphere
            </span>
          </div>
        </div>

        <div className="comparison-frame" data-reveal>
          <div className="comparison-before">
            <div className="empty-room-lines" />
            <span className="comparison-label before-label">Before</span>
          </div>
          <div
            className="comparison-after"
            style={{ clipPath: `inset(0 ${100 - reveal}% 0 0)` }}
          >
            <img
              src={assets.wedding}
              alt="Luxury wedding ballroom transformation"
            />
            <span className="comparison-label after-label">After</span>
          </div>
          <div className="comparison-handle" style={{ left: `${reveal}%` }}>
            <IconGlyph name="Sparkles" size={18} />
          </div>
          <input
            aria-label="Reveal venue transformation"
            type="range"
            min="12"
            max="88"
            value={reveal}
            onChange={(event) => setReveal(Number(event.target.value))}
          />
        </div>
      </div>
    </section>
  );
}

function RoyalGallerySection({ navigate }) {
  return (
    <section className="section">
      <div className="section-shell">
        <div className="split-heading">
          <SectionIntro
            align="left"
            eyebrow="Royal gallery"
            title="Portfolio moments with palace-level presence"
            copy="A glimpse into ballroom layouts, floral tablescapes, stage decor, entrance arches, and refined event textures."
          />
          <button
            className="btn btn-outline"
            onClick={() => navigate("/gallery")}
            data-reveal
          >
            View Full Gallery
            <IconGlyph name="Image" size={18} />
          </button>
        </div>
        <div className="gallery-grid">
          {galleryItems.slice(0, 6).map((item, index) => (
            <article
              className={`gallery-card gallery-card-${index + 1}`}
              key={item.title}
              data-reveal
            >
              <img src={item.image} alt={item.title} />
              <div>
                <span>{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RentalCatalogSection({ full = false }) {
  const [filter, setFilter] = useState({
    color: "All",
    texture: "All",
    occasion: "All",
  });

  const filterGroups = {
    color: ["All", "Royal Blue", "Pearl White", "Silver", "Soft Gold", "Blush"],
    texture: [
      "All",
      "Satin",
      "Velvet",
      "Sequin",
      "Organza",
      "Drape",
      "Crystal",
      "Stretch",
    ],
    occasion: ["All", "Wedding", "Quinceanera", "Gala"],
  };

  const filteredProducts = rentalProducts.filter((product) =>
    Object.entries(filter).every(
      ([key, value]) => value === "All" || product[key] === value,
    ),
  );

  return (
    <section className="section catalog-section">
      <div className="section-shell">
        <div className="catalog-layout">
          <div className="catalog-visual" data-reveal>
            <img src={assets.linens} alt="Luxury linen rental textures" />
            <div className="catalog-visual-copy">
              <IconGlyph name="Gem" size={24} />
              <span>Palace linen catalog</span>
            </div>
          </div>

          <div>
            <SectionIntro
              align="left"
              eyebrow="Linen rental palace catalog"
              title={
                full
                  ? "Full inventory showcase"
                  : "Textures, colors, and finishing details for every table"
              }
              copy="Filter by color, texture, and occasion to explore the pieces that shape the room before florals and lighting even begin."
            />

            <div className="filter-panel" data-reveal>
              {Object.entries(filterGroups).map(([key, values]) => (
                <div className="filter-group" key={key}>
                  <span>{key}</span>
                  <div>
                    {values.map((value) => (
                      <button
                        className={filter[key] === value ? "active" : ""}
                        key={value}
                        onClick={() =>
                          setFilter((current) => ({ ...current, [key]: value }))
                        }
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="product-grid">
              {filteredProducts.map((product) => (
                <article
                  className="product-card"
                  key={product.name}
                  data-reveal
                >
                  <div
                    className={`swatch swatch-${product.color.replace(/\s+/g, "-").toLowerCase()}`}
                  />
                  <h3>{product.name}</h3>
                  <p>{product.accent}</p>
                  <div className="product-tags">
                    <span>{product.color}</span>
                    <span>{product.texture}</span>
                    <span>{product.occasion}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuinceaneraDreamsSection({ navigate }) {
  const packages = [
    "Princess stage design with palace arch backdrop",
    "Grand entrance styling with sparkle lighting",
    "Royal color themes for Sweet 15 portraits",
    "Cake, gift, and family table focal points",
  ];

  return (
    <section className="section dream-section quince-section">
      <div className="section-shell dream-layout">
        <div className="dream-image arch-image" data-reveal>
          <img src={assets.quince} alt="Royal quinceanera palace stage" />
        </div>
        <div className="dream-copy" data-reveal>
          <span className="kicker">Quinceanera dreams</span>
          <h2>Sweet 15 celebrations with a graceful royal reveal</h2>
          <p>
            From stage design to entrance concepts, each quinceanera is shaped
            around the guest of honor's personality, color palette, and
            once-in-a-lifetime family moment.
          </p>
          <ul>
            {packages.map((item) => (
              <li key={item}>
                <IconGlyph name="Check" size={18} />
                {item}
              </li>
            ))}
          </ul>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/booking")}
          >
            Plan a Sweet 15
            <IconGlyph name="ArrowRight" size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

function WeddingDreamsSection({ navigate }) {
  const packages = [
    "Ceremony aisle, arch, and floral direction",
    "Reception floor plan and tablescape styling",
    "Sweetheart table and cake table focal points",
    "Premium linens, lighting, and finishing details",
  ];

  return (
    <section className="section dream-section wedding-section">
      <div className="section-shell dream-layout reverse">
        <div className="dream-copy" data-reveal>
          <span className="kicker">Wedding dreams</span>
          <h2>Romantic wedding styling with polished palace restraint</h2>
          <p>
            A wedding should feel elevated without feeling overdone. My
            Cinderella Creations layers ceremony beauty, reception flow, linen
            texture, candlelight, and floral balance into one cohesive story.
          </p>
          <ul>
            {packages.map((item) => (
              <li key={item}>
                <IconGlyph name="Check" size={18} />
                {item}
              </li>
            ))}
          </ul>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/services")}
          >
            Explore Packages
            <IconGlyph name="ArrowRight" size={18} />
          </button>
        </div>
        <div className="dream-image arch-image" data-reveal>
          <img src={assets.wedding} alt="Luxury wedding reception styling" />
        </div>
      </div>
    </section>
  );
}

function TestimonialsHall({ navigate, full = false }) {
  return (
    <section className="section testimonials-section">
      <div className="section-shell">
        <div className="split-heading">
          <SectionIntro
            align="left"
            eyebrow="Testimonials hall"
            title="Trusted by families for 24+ years"
            copy="Real celebrations are emotional. The design process should feel equally thoughtful, calm, and cared for."
          />
          {!full && (
            <button
              className="btn btn-outline"
              onClick={() => navigate("/testimonials")}
              data-reveal
            >
              All Reviews
              <IconGlyph name="Quote" size={18} />
            </button>
          )}
        </div>

        <div className="testimonial-grid">
          {(full
            ? testimonials.concat(testimonials.slice(0, 2))
            : testimonials
          ).map((testimonial, index) => (
            <article
              className="testimonial-card"
              key={`${testimonial.name}-${index}`}
              data-reveal
            >
              <IconGlyph name="Quote" size={28} />
              <p>"{testimonial.quote}"</p>
              <footer>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.event}</span>
              </footer>
            </article>
          ))}
        </div>

        <div className="video-testimonial" data-reveal>
          <button
            className="play-button"
            aria-label="Video testimonial placeholder"
          >
            <IconGlyph name="PlayCircle" size={36} />
          </button>
          <div>
            <span>Video testimonial option</span>
            <p>
              Ready for client highlight reels, venue walkthroughs, and reveal
              moments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      icon: "MessageCircle",
      title: "Consultation",
      copy: "Share the event date, venue, vision, guest count, and must-have moments.",
    },
    {
      icon: "Palette",
      title: "Theme Selection",
      copy: "Choose color, texture, mood, decor priorities, and the Cinderella-inspired level of drama.",
    },
    {
      icon: "CalendarDays",
      title: "Planning",
      copy: "Build the rental list, styling direction, setup schedule, and room transformation plan.",
    },
    {
      icon: "Sparkles",
      title: "Magical Execution",
      copy: "The team installs, styles, polishes, and prepares the room for your reveal.",
    },
  ];

  return (
    <section className="section process-section">
      <div className="section-shell">
        <SectionIntro
          eyebrow="How it works"
          title="A calm four-step journey to the ballroom moment"
          copy="The process is designed to feel organized, personal, and exciting from the first call to the last candle."
        />
        <div className="process-grid">
          {steps.map((step, index) => (
            <article className="process-card" key={step.title} data-reveal>
              <span className="step-number">0{index + 1}</span>
              <div className="service-icon">
                <IconGlyph name={step.icon} size={26} />
              </div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MeetNormaSection({ navigate }) {
  return (
    <section className="section founder-section">
      <div className="section-shell founder-layout">
        <div className="founder-portrait" data-reveal>
          <div className="portrait-arch">
            <span>N</span>
            <IconGlyph name="Crown" size={42} />
          </div>
          <div className="portrait-caption">
            <strong>Norma</strong>
            <span>Founder and creative heart</span>
          </div>
        </div>
        <div className="founder-copy" data-reveal>
          <span className="kicker">Meet Norma</span>
          <h2>
            A founder's eye for beauty, trust, and once-in-a-lifetime memories
          </h2>
          <p>
            Norma brings more than two decades of experience to every family
            celebration. Her work is rooted in listening first, then
            transforming the room with balance, elegance, and details that feel
            personal.
          </p>
          <p>
            My Cinderella Creations is for clients who want the event to feel
            emotional, premium, and beautifully coordinated without losing the
            warmth of a family milestone.
          </p>
          <button
            className="btn btn-outline"
            onClick={() => navigate("/about")}
          >
            Read the Story
            <IconGlyph name="Heart" size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

function BookingBallroomSection({ full = false }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    window.alert(
      "Thank you. Please call " +
        phoneDisplay +
        " to complete your consultation request.",
    );
  };

  return (
    <section
      className={`section booking-section ${full ? "booking-page-section" : ""}`}
      id="booking"
    >
      <div className="section-shell booking-layout">
        <div className="booking-copy" data-reveal>
          <span className="kicker">Booking ballroom</span>
          <h2>
            {full
              ? "Reserve your consultation"
              : "Tell us what kind of fairytale you are planning"}
          </h2>
          <p>
            Share the practical details and the dream details. The team can
            shape a clear styling, rental, and setup plan around your
            celebration.
          </p>
          <a className="phone-panel" href={phoneHref}>
            <IconGlyph name="Phone" size={26} />
            <span>
              <strong>{phoneDisplay}</strong>
              Call for consultation details
            </span>
          </a>
        </div>

        <form className="booking-form" onSubmit={handleSubmit} data-reveal>
          <label>
            Event type
            <select required defaultValue="">
              <option value="" disabled>
                Select event
              </option>
              <option>Wedding</option>
              <option>Quinceanera</option>
              <option>Linen rental</option>
              <option>Venue transformation</option>
              <option>Custom celebration</option>
            </select>
          </label>
          <label>
            Event date
            <input type="date" required />
          </label>
          <label>
            Guest count
            <input type="number" min="1" placeholder="150" required />
          </label>
          <label>
            Budget range
            <select required defaultValue="">
              <option value="" disabled>
                Select range
              </option>
              <option>Under $2,500</option>
              <option>$2,500 - $5,000</option>
              <option>$5,000 - $10,000</option>
              <option>$10,000+</option>
            </select>
          </label>
          <label className="form-wide">
            Theme preference
            <input
              type="text"
              placeholder="Royal blue, silver, pearl white, crystal glow..."
            />
          </label>
          <label className="form-wide">
            Message
            <textarea
              rows="4"
              placeholder="Venue, city, rental needs, inspiration, and must-have moments."
            />
          </label>
          <button className="btn btn-primary form-wide" type="submit">
            Send Inquiry
            <IconGlyph name="Send" size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}

function SocialProofSection({ navigate }) {
  return (
    <section className="section social-section">
      <div className="section-shell">
        <div className="split-heading">
          <SectionIntro
            align="left"
            eyebrow="Social proof"
            title="Recent celebrations, ready for the spotlight"
            copy="An Instagram-style glimpse of the brand's most shareable details: arches, linens, candlelight, stages, and sparkle."
          />
          <div className="social-links" data-reveal>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <IconGlyph name="Instagram" size={20} />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <IconGlyph name="Facebook" size={20} />
            </a>
          </div>
        </div>
        <div className="social-grid">
          {galleryItems.slice(0, 6).map((item) => (
            <button
              className="social-tile"
              key={item.title}
              onClick={() => navigate("/gallery")}
              data-reveal
            >
              <img src={item.image} alt={item.title} />
              <span>
                <IconGlyph name="Sparkles" size={16} />
                {item.tag}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="section faq-section">
      <div className="section-shell faq-layout">
        <SectionIntro
          align="left"
          eyebrow="FAQ"
          title="Questions before the carriage arrives"
          copy="Clear answers around pricing, delivery, setup, custom requests, and the rental process."
        />
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <article
              className={`faq-item ${active === index ? "open" : ""}`}
              key={faq.question}
              data-reveal
            >
              <button onClick={() => setActive(active === index ? -1 : index)}>
                <span>{faq.question}</span>
                <IconGlyph
                  name={active === index ? "Minus" : "Plus"}
                  size={20}
                />
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCtaSection({ navigate }) {
  return (
    <section className="section final-cta-section">
      <div className="section-shell">
        <div className="midnight-invitation" data-reveal>
          <span className="kicker">Midnight invitation</span>
          <h2>Your Fairytale Starts Here</h2>
          <p>
            Let My Cinderella Creations transform your wedding, Sweet 15, or
            milestone celebration into a room that feels timeless, glamorous,
            and deeply personal.
          </p>
          <div className="cta-actions">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/booking")}
            >
              Book Now
              <IconGlyph name="CalendarCheck" size={18} />
            </button>
            <a className="btn btn-glass" href={phoneHref}>
              Call {phoneDisplay}
              <IconGlyph name="Phone" size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function PageHero({ eyebrow, title, copy, image = assets.hero }) {
  return (
    <section className="page-hero">
      <img src={image} alt="" aria-hidden="true" />
      <div className="hero-veil" />
      <div className="section-shell page-hero-content">
        <span className="kicker" data-reveal>
          {eyebrow}
        </span>
        <h1 data-reveal>{title}</h1>
        <p data-reveal>{copy}</p>
      </div>
    </section>
  );
}

function AboutPage({ navigate }) {
  return (
    <>
      <PageHero
        eyebrow="About the brand"
        title="A modern Cinderella story shaped by experience"
        copy="My Cinderella Creations blends trusted family service, luxury decor, and emotional room transformations."
      />
      <section className="section">
        <div className="section-shell editorial-layout">
          <div data-reveal>
            <span className="kicker">Mission</span>
            <h2>To make every client feel calm, seen, and celebrated.</h2>
          </div>
          <div data-reveal>
            <p>
              Since 2002, the brand has focused on the moments families remember
              most: the first look at the room, the walk through the entrance,
              the tables glowing under candlelight, and the feeling that the
              celebration was made just for them.
            </p>
            <p>
              Norma's approach is personal and polished. She listens for the
              emotional center of the event, then builds a design plan through
              linens, florals, lighting, stage details, rental inventory, and
              installation flow.
            </p>
          </div>
        </div>
      </section>
      <MeetNormaSection navigate={navigate} />
      <LegacySection />
      <section className="section palace-band">
        <div className="section-shell">
          <SectionIntro
            eyebrow="Values"
            title="Luxury with warmth at the center"
          />
          <div className="values-grid">
            {[
              ["Trust", "Clear guidance and dependable event-day care."],
              [
                "Beauty",
                "A refined eye for balance, color, texture, and glow.",
              ],
              [
                "Family",
                "Celebrations that honor the people behind the milestone.",
              ],
              [
                "Transformation",
                "Rooms designed to feel unforgettable at first sight.",
              ],
            ].map(([title, copy]) => (
              <article className="value-card" key={title} data-reveal>
                <IconGlyph name="Star" size={24} />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FinalCtaSection navigate={navigate} />
    </>
  );
}

function ServicesPage({ navigate }) {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Premium decor, styling, planning, and rentals"
        copy="Detailed packages for weddings, quinceaneras, venue transformations, and linen rental clients."
        image={assets.wedding}
      />
      <SignatureServicesSection />
      <section className="section">
        <div className="section-shell package-grid">
          {[
            {
              title: "The Royal Styling Package",
              copy: "Complete event design for ceremony, reception, stage, tablescapes, linens, and installation.",
              points: [
                "Design consultation",
                "Mood board",
                "Rental plan",
                "Setup coordination",
              ],
            },
            {
              title: "The Linen Palace Package",
              copy: "Premium linen rental direction for color, texture, chair styling, and table layers.",
              points: [
                "Tablecloths",
                "Runners",
                "Napkins",
                "Chair covers and sashes",
              ],
            },
            {
              title: "The Grand Reveal Package",
              copy: "Stage, entrance, photo moment, and focal area design for high-impact celebrations.",
              points: [
                "Backdrop styling",
                "Lighting mood",
                "Floral accents",
                "Statement details",
              ],
            },
          ].map((item) => (
            <article className="package-card" key={item.title} data-reveal>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>
                    <IconGlyph name="Check" size={17} />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <QuinceaneraDreamsSection navigate={navigate} />
      <WeddingDreamsSection navigate={navigate} />
      <HowItWorksSection />
      <FinalCtaSection navigate={navigate} />
    </>
  );
}

function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const tags = ["All", "Wedding", "Quinceanera", "Rentals", "Entrance"];
  const visible =
    filter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.tag === filter);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Expanded image portfolio"
        copy="Explore royal room transformations, ballroom layouts, floral tablescapes, stage decor, entrance arches, and linen textures."
        image={assets.quince}
      />
      <section className="section gallery-page-section">
        <div className="section-shell">
          <div className="gallery-filters" data-reveal>
            {tags.map((tag) => (
              <button
                key={tag}
                className={filter === tag ? "active" : ""}
                onClick={() => setFilter(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
          <div className="expanded-gallery">
            {visible.map((item) => (
              <article className="gallery-card" key={item.title} data-reveal>
                <img src={item.image} alt={item.title} />
                <div>
                  <span>{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function RentalCatalogPage({ navigate }) {
  return (
    <>
      <PageHero
        eyebrow="Rental catalog"
        title="Full inventory showcase for palace-level tables"
        copy="Chair covers, runners, tablecloths, napkins, backdrops, overlays, sashes, and finishing textures."
        image={assets.linens}
      />
      <RentalCatalogSection full />
      <FinalCtaSection navigate={navigate} />
    </>
  );
}

function TestimonialsPage({ navigate }) {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Success stories from milestone celebrations"
        copy="Client notes from weddings, Sweet 15 celebrations, linen rentals, and full venue transformations."
        image={assets.wedding}
      />
      <TestimonialsHall navigate={navigate} full />
      <FinalCtaSection navigate={navigate} />
    </>
  );
}

function BookingPage() {
  return (
    <>
      <PageHero
        eyebrow="Booking"
        title="Your consultation begins in the ballroom"
        copy="Share the date, guest count, budget, and theme direction so your celebration can be shaped with clarity."
      />
      <BookingBallroomSection full />
      <FAQSection />
    </>
  );
}

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Call, inquire, and start the transformation"
        copy="Reach My Cinderella Creations for wedding styling, quinceanera decor, linen rentals, and event consultations."
        image={assets.hero}
      />
      <section className="section contact-section">
        <div className="section-shell contact-layout">
          <div className="contact-panel" data-reveal>
            <span className="kicker">Contact info</span>
            <h2>Let's talk about your celebration.</h2>
            <a href={phoneHref}>
              <IconGlyph name="Phone" size={22} />
              {phoneDisplay}
            </a>
            <p>
              <IconGlyph name="Mail" size={22} />
              Inquiry form preferred for event details
            </p>
            <p>
              <IconGlyph name="MapPin" size={22} />
              USA event consultations and service-area bookings
            </p>
          </div>
          <div
            className="service-map"
            data-reveal
            aria-label="Service area map visual"
          >
            <div className="map-grid" />
            <span className="map-pin">
              <IconGlyph name="MapPin" size={32} />
            </span>
            <div className="map-copy">
              <strong>Service Area</strong>
              <span>Luxury events by consultation</span>
            </div>
          </div>
        </div>
      </section>
      <BookingBallroomSection full />
    </>
  );
}

function LuxuryFooter({ navigate }) {
  const quickLinks = navLinks.slice(1, 6);

  return (
    <footer className="luxury-footer">
      <div className="section-shell footer-grid">
        <div>
          <button className="footer-brand" onClick={() => navigate("/")}>
            <span className="crest">
              <IconGlyph name="Crown" size={22} />
            </span>
            <span>My Cinderella Creations</span>
          </button>
          <p>
            Luxury wedding and quinceanera decor, linen rentals, event styling,
            planning, and palace-inspired venue transformations since 2002.
          </p>
          <a className="footer-phone" href={phoneHref}>
            <IconGlyph name="Phone" size={18} />
            {phoneDisplay}
          </a>
        </div>

        <div>
          <h3>Quick links</h3>
          {quickLinks.map((link) => (
            <a
              href={link.href}
              key={link.href}
              onClick={(event) => {
                event.preventDefault();
                navigate(link.href);
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div>
          <h3>Services</h3>
          {[
            "Wedding Styling",
            "Quinceanera Decor",
            "Linen Rentals",
            "Venue Transformation",
            "Custom Themes",
          ].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div>
          <h3>Service areas</h3>
          <p>
            USA event consultations, weddings, quinceaneras, linen rentals, and
            destination requests by appointment.
          </p>
          <div className="footer-socials">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <IconGlyph name="Instagram" size={18} />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <IconGlyph name="Facebook" size={18} />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 My Cinderella Creations. All rights reserved.</span>
        <span style={{ whiteSpace: "nowrap" }}>
          Design by{" "}
          <a
            href="https://www.codecanvax.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline",
              fontWeight: "700",
              color: "#d4af37",
              textDecoration: "none",
              letterSpacing: "0.5px",
            }}
            onMouseEnter={(e) => {
              e.target.style.color = "#ffffff";
              e.target.style.textShadow = "0 0 10px rgba(212,175,55,0.8)";
            }}
            onMouseLeave={(e) => {
              e.target.style.color = "#d4af37";
              e.target.style.textShadow = "none";
            }}
          >
            CodeCanvaX
          </a>
        </span>
      </div>
    </footer>
  );
}
