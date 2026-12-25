import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Layers,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  Phone,
  Ruler,
  Store,
  TreePine,
  Wrench,
  X,
} from "lucide-react";

import storefront from "@/assets/mehul-storefront.png";
import plywoodDisplay from "@/assets/plywood-display.png";
import timberWarehouse from "@/assets/timber-warehouse.png";
import showroomOffice from "@/assets/showroom-office.png";
import showroomExterior from "@/assets/showroom-exterior.png";
import hardwareShelving from "@/assets/hardware-shelving.png";
import hardwareDisplay from "@/assets/hardware-display.png";
import storefrontEvening from "@/assets/storefront-evening.png";
import stockStorage from "@/assets/stock-storage.png";

const phoneNumber = "+919816077794";
const whatsappNumber = "919816077794";
const address = "The Mall, near Sainik Rest House and DC Office, Solan, Himachal Pradesh 173212, India";

function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const directionsLink =
  "https://www.google.com/maps/dir/?api=1&destination=Mehul+Enterprises%2C+The+Mall%2C+Solan%2C+Himachal+Pradesh+173212";
const reviewsLink =
  "https://www.google.com/search?q=Mehul+Enterprises+Solan+Google+reviews";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mehul Enterprises | Timber, Plywood & Laminates Store in Solan" },
      {
        name: "description",
        content:
          "Explore timber, plywood, laminates, wooden doors, flooring, and furniture fittings at Mehul Enterprises, established in 1994 on The Mall, Solan, Himachal Pradesh.",
      },
      {
        property: "og:title",
        content: "Mehul Enterprises | Timber, Plywood & Laminates Store in Solan",
      },
      {
        property: "og:description",
        content:
          "An established timber and building-materials store on The Mall, Solan, serving the area since 1994.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Mehul Enterprises",
  alternateName: "मेहुल उद्यम",
  telephone: "+91 98160 77794",
  foundingDate: "1994",
  address: {
    "@type": "PostalAddress",
    streetAddress: "The Mall, near Sainik Rest House and DC Office",
    addressLocality: "Solan",
    addressRegion: "Himachal Pradesh",
    postalCode: "173212",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
};

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    document.documentElement.classList.add("motion-ready");
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    return () => {
      window.removeEventListener("scroll", updateHeader);
      revealObserver.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(businessSchema)}</script>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="header-inner">
          <a className="brand-lockup" href="#home" onClick={closeMenu} aria-label="Mehul Enterprises home">
            <span className="brand-mark" aria-hidden="true">M</span>
            <span className="brand-copy">
              <span className="brand-name">Mehul Enterprises</span>
              <span className="brand-subtitle">Timber · Plywood · Interiors</span>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <nav id="primary-navigation" className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About Us</a>
            <a href="#products" onClick={closeMenu}>Products</a>
            <a href="#showroom" onClick={closeMenu}>Our Showroom</a>
            <a href="#why-us" onClick={closeMenu}>Why Choose Us</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <div className="mobile-nav-actions">
              <a className="button button-primary" href={`tel:${phoneNumber}`}><Phone size={16} /> Call the store</a>
              <a className="button button-outline" href={whatsappLink("Hello Mehul Enterprises, I have a product enquiry.")} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a>
            </div>
          </nav>

          <div className="header-actions">
            <a className="header-phone" href={`tel:${phoneNumber}`}><Phone size={15} /> <span>+91 98160 77794</span></a>
            <a className="header-whatsapp" href={whatsappLink("Hello Mehul Enterprises, I have a product enquiry.")} target="_blank" rel="noreferrer" aria-label="Message Mehul Enterprises on WhatsApp"><MessageCircle size={19} /></a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src={storefront}
            alt="Mehul Enterprises storefront on The Mall in Solan"
            width={1360}
            height={1020}
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-content page-width">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> Established in Solan · 1994</p>
              <h1 id="hero-title">Building better spaces with <em>quality materials.</em></h1>
              <p className="hero-lede">Your trusted destination for timber, plywood, laminates and interior materials in Solan.</p>
              <p className="hero-detail">Explore wood, boards, doors and furniture fittings at an established local showroom on The Mall.</p>
              <div className="hero-buttons">
                <a className="button button-light" href="#products">Explore our products <ArrowRight size={17} /></a>
                <a className="button button-glass" href={`tel:${phoneNumber}`}><Phone size={16} /> Call our store</a>
              </div>
              <ul className="hero-trust-points">
                <li>Established 1994</li>
                <li>Wide product selection</li>
                <li>Local Solan showroom</li>
              </ul>
            </div>
            <div className="hero-footnote">
              <span>01 — 03</span>
              <span>Serving Solan since 1994</span>
              <a href="#about" aria-label="Scroll to learn about Mehul Enterprises"><ArrowDown size={18} /></a>
            </div>
          </div>
          <div className="hero-side-note" aria-hidden="true">MATERIALS FOR THE WAY YOU LIVE</div>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="page-width intro-grid">
            <div className="intro-photo-wrap reveal">
              <img src={showroomExterior} alt="Mehul Enterprises building on The Mall in Solan" width={1360} height={765} loading="lazy" />
              <div className="year-stamp"><span>Since</span><strong>1994</strong><span>Solan, H.P.</span></div>
              <span className="photo-caption">A local materials destination on The Mall</span>
            </div>
            <div className="intro-copy reveal">
              <p className="eyebrow"><span className="eyebrow-rule" /> A little about us</p>
              <h2>A trusted name in timber &amp; building materials <em>since 1994.</em></h2>
              <p className="body-lede">Mehul Enterprises is an established timber, plywood and building-materials store located on The Mall in Solan, Himachal Pradesh.</p>
              <p>For more than three decades, the store has offered customers a place to explore timber, plywood, laminates, doors, wooden flooring and furniture hardware. Whether you are renovating a home, planning furniture or sourcing materials for a project, our team can help you enquire about the available options.</p>
              <div className="intro-points">
                <span><Check size={16} /> Established in 1994</span>
                <span><Check size={16} /> In the heart of Solan</span>
                <span><Check size={16} /> Multiple material categories</span>
                <span><Check size={16} /> Product enquiry support</span>
              </div>
              <a className="text-link" href="#showroom">Get to know the showroom <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="products-section section-pad" id="products">
          <div className="page-width">
            <div className="section-heading section-heading-split reveal">
              <div>
                <p className="eyebrow"><span className="eyebrow-rule" /> Explore the collection</p>
                <h2>Materials for every<br /><em>part of the project.</em></h2>
              </div>
              <div className="section-heading-note">
                <p>From the structure to the finishing touches, explore a wide range of materials and enquire about what's currently available.</p>
                <a className="text-link" href="#contact">Ask about availability <ArrowRight size={16} /></a>
              </div>
            </div>

            <div className="product-grid">
              <article className="product-card product-card-tall reveal">
                <div className="product-image"><img src={timberWarehouse} alt="Timber planks and board stock inside the Mehul Enterprises warehouse" width={1360} height={1018} loading="lazy" /><span className="product-number">01</span></div>
                <div className="product-card-copy"><div><p className="product-kicker">The natural foundation</p><h3>Natural timber &amp; wood</h3></div><p className="product-description">Explore different timber varieties for furniture, interior applications and construction requirements.</p><p className="product-list">Pine · Teak · Meranti · Sheesham · Rubber wood</p><a className="product-enquire" href={whatsappLink("Hello Mehul Enterprises, I am interested in your timber and wood products. Please share available options and prices.")} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={16} /></a></div>
              </article>

              <article className="product-card reveal">
                <div className="product-image"><img src={plywoodDisplay} alt="Upright plywood and laminate sheets in a materials display" width={764} height={1020} loading="lazy" /><span className="product-number">02</span></div>
                <div className="product-card-copy"><div><p className="product-kicker">Boards &amp; panels</p><h3>Plywood &amp; boards</h3></div><p className="product-description">Board options for furniture, cabinetry and a range of project needs.</p><p className="product-list">Commercial · Marine · BWP / BWR · Hardwood · Bamboo · MDF · Block boards</p><a className="product-enquire" href={whatsappLink("Hello Mehul Enterprises, I am interested in your plywood and board products. Please share the available types, sizes and prices.")} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={16} /></a></div>
              </article>

              <article className="product-card reveal">
                <div className="product-image"><img src={stockStorage} alt="Shelves and stored material inside the Mehul Enterprises warehouse" width={1360} height={1018} loading="lazy" /><span className="product-number">03</span></div>
                <div className="product-card-copy"><div><p className="product-kicker">Colour, texture &amp; grain</p><h3>Premium laminates &amp; veneers</h3></div><p className="product-description">Explore decorative surfaces and natural finishes for interiors and furniture.</p><p className="product-list">Decorative laminates · Sunmica · Natural veneers · Interior finish sheets</p><a className="product-enquire" href={whatsappLink("Hello Mehul Enterprises, I am interested in laminates and veneers. Please share available designs and prices.")} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={16} /></a></div>
              </article>

              <article className="product-card reveal">
                <div className="product-image"><img src={hardwareShelving} alt="A Jolly door display with handles, hardware and paint at the showroom" width={764} height={1020} loading="lazy" /><span className="product-number">04</span></div>
                <div className="product-card-copy"><div><p className="product-kicker">A considered entry</p><h3>Doors &amp; door solutions</h3></div><p className="product-description">Door options for different spaces, styles and everyday requirements.</p><p className="product-list">Flush doors · Wooden wire-mesh doors · Fibre doors</p><a className="product-enquire" href={whatsappLink("Hello Mehul Enterprises, I am interested in your doors. Please share the available door types, sizes and prices.")} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={16} /></a></div>
              </article>

              <article className="product-card reveal">
                <div className="product-image"><img src={showroomOffice} alt="Interior of the Mehul Enterprises showroom and office" width={764} height={1020} loading="lazy" /><span className="product-number">05</span></div>
                <div className="product-card-copy"><div><p className="product-kicker">Warmth underfoot</p><h3>Wooden flooring</h3></div><p className="product-description">Ask the showroom about flooring options, available finishes and suitability for your space.</p><p className="product-list">Wooden flooring solutions · Finishes · Project enquiries</p><a className="product-enquire" href={whatsappLink("Hello Mehul Enterprises, I am interested in wooden flooring. Please share available finishes and prices.")} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={16} /></a></div>
              </article>

              <article className="product-card reveal">
                <div className="product-image"><img src={hardwareDisplay} alt="Rows of door and cabinet handles with hardware stock at the showroom" width={764} height={1020} loading="lazy" /><span className="product-number">06</span></div>
                <div className="product-card-copy"><div><p className="product-kicker">The finishing details</p><h3>Hardware &amp; fittings</h3></div><p className="product-description">Find the small details that bring cabinetry, doors and furniture together.</p><p className="product-list">Handles · Hinges · Locks · Furniture hardware · Door fittings</p><a className="product-enquire" href={whatsappLink("Hello Mehul Enterprises, I am interested in hardware and furniture fittings. Please share available options and prices.")} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={16} /></a></div>
              </article>
            </div>
            <p className="availability-note"><span className="availability-dot" /> Product names reflect available business information. Please contact the store to confirm current availability.</p>
          </div>
        </section>

        <section className="brands-section" aria-labelledby="brands-title">
          <div className="page-width brands-inner reveal">
            <div className="brands-intro"><p className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> Brands in the mix</p><h2 id="brands-title">Names you may<br /><em>recognise.</em></h2></div>
            <div className="brands-content"><div className="brand-names"><span>CENTURYPly</span><span className="brand-merino">merino</span><span className="brand-mayur">MAYUR</span></div><p>These names are included in the available product information. Please ask the showroom about current availability. No dealership or partnership is implied.</p></div>
          </div>
        </section>

        <section className="why-section section-pad" id="why-us">
          <div className="page-width">
            <div className="section-heading centered-heading reveal">
              <p className="eyebrow"><span className="eyebrow-rule" /> Rooted in Solan</p>
              <h2 id="why-heading">Why customers explore<br /><em>Mehul Enterprises.</em></h2>
              <p>Practical reasons to visit a long-standing local materials store.</p>
            </div>
            <div className="reason-grid">
              <article className="reason-card reveal"><span className="reason-icon"><TreePine size={24} /></span><span className="reason-number">01</span><h3>Experience since 1994</h3><p>An established local business with a long presence in Solan.</p></article>
              <article className="reason-card reveal"><span className="reason-icon"><Layers size={24} /></span><span className="reason-number">02</span><h3>Multiple product categories</h3><p>Timber, plywood, laminates, doors, flooring and fittings to explore.</p></article>
              <article className="reason-card reveal"><span className="reason-icon"><Ruler size={24} /></span><span className="reason-number">03</span><h3>Material guidance</h3><p>Connect with the store to discuss materials for your project needs.</p></article>
              <article className="reason-card reveal"><span className="reason-icon"><MapPin size={24} /></span><span className="reason-number">04</span><h3>Convenient location</h3><p>Find the main showroom on The Mall in the heart of Solan.</p></article>
              <article className="reason-card reveal"><span className="reason-icon"><Package size={24} /></span><span className="reason-number">05</span><h3>Delivery enquiries</h3><p>Ask the team whether delivery is available for your requirements.</p></article>
              <article className="reason-card reveal"><span className="reason-icon"><MessageCircle size={24} /></span><span className="reason-number">06</span><h3>Easy to get in touch</h3><p>Call or send a WhatsApp message before you make the trip.</p></article>
            </div>
          </div>
        </section>

        <section className="inspiration-section section-pad">
          <div className="page-width inspiration-grid">
            <div className="inspiration-copy reveal">
              <p className="eyebrow"><span className="eyebrow-rule" /> Possibilities at home</p>
              <h2>Materials that help bring your <em>ideas to life.</em></h2>
              <p>Explore materials for the spaces and details that make a place feel like yours. The images here show the store and its stock; the applications are ideas to consider, not completed customer projects.</p>
              <ul className="application-list">
                <li><span>01</span> Modern home interiors</li><li><span>02</span> Custom furniture</li><li><span>03</span> Modular kitchens</li><li><span>04</span> Bedroom wardrobes</li><li><span>05</span> Office interiors</li><li><span>06</span> Wooden doors &amp; flooring</li>
              </ul>
              <a className="text-link" href="#products">Explore materials <ArrowRight size={16} /></a>
            </div>
            <div className="inspiration-collage reveal" aria-label="Mehul Enterprises showroom and materials">
              <figure className="collage-large"><img src={timberWarehouse} alt="Timber and board stock in the warehouse" width={1360} height={1018} loading="lazy" /><figcaption>Timber &amp; boards</figcaption></figure>
              <figure className="collage-top"><img src={hardwareDisplay} alt="Door and cabinet hardware display" width={764} height={1020} loading="lazy" /><figcaption>Fittings &amp; details</figcaption></figure>
              <figure className="collage-bottom"><img src={plywoodDisplay} alt="Plywood and decorative sheet samples" width={764} height={1020} loading="lazy" /><figcaption>Surfaces to explore</figcaption></figure>
              <span className="collage-index">SOLAN · MATERIALS · 2026</span>
            </div>
          </div>
        </section>

        <section className="showroom-section" id="showroom">
          <div className="showroom-photo">
            <img src={storefrontEvening} alt="Mehul Enterprises sign illuminated in the evening" width={764} height={1020} loading="lazy" />
            <div className="showroom-photo-overlay"><span>On The Mall, Solan</span><span>Find your way in</span></div>
          </div>
          <div className="showroom-copy section-pad">
            <div className="showroom-content reveal">
              <p className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> A closer look</p>
              <h2>Visit our showroom <em>in Solan.</em></h2>
              <p>Explore timber, plywood, laminates, doors and building-material options at Mehul Enterprises, located on The Mall.</p>
              <div className="showroom-info-block"><MapPin size={19} /><div><strong>Main showroom</strong><span>The Mall, near Sainik Rest House and DC Office, Solan, Himachal Pradesh 173212</span></div></div>
              <div className="showroom-info-block"><Store size={19} /><div><strong>Tiles &amp; sanitary showroom</strong><span>Near PNB Bank, Bypass Chowk (NH-5 / Kathed), Solan</span></div></div>
              <div className="showroom-info-block"><Clock3 size={19} /><div><strong>Store hours</strong><span>Mon–Sat, 9:00 AM–8:00 PM · Sun, 9:00 AM–2:00 PM</span></div></div>
              <a className="button button-light showroom-visit" href="#contact">Plan your visit <ArrowRight size={17} /></a>
            </div>
          </div>
          <div className="showroom-gallery page-width">
            <figure><img src={showroomOffice} alt="Showroom office and sample display" width={764} height={1020} loading="lazy" /><figcaption>Showroom office</figcaption></figure>
            <figure><img src={hardwareShelving} alt="Shelves with hardware, paint and a door display" width={764} height={1020} loading="lazy" /><figcaption>Doors &amp; hardware</figcaption></figure>
            <figure><img src={stockStorage} alt="Stored materials and stock inside the store" width={1360} height={1018} loading="lazy" /><figcaption>Materials in store</figcaption></figure>
          </div>
        </section>

        <section className="feedback-section section-pad">
          <div className="page-width feedback-grid">
            <div className="feedback-copy reveal"><p className="eyebrow"><span className="eyebrow-rule" /> Straight from the listings</p><h2>Customer feedback,<br /><em>clearly shared.</em></h2><p>These are the ratings provided for this website demo. Read the original feedback on the review platforms, or share your own experience there.</p><a className="text-link" href={reviewsLink} target="_blank" rel="noreferrer">View Google reviews <ArrowUpRight size={16} /></a></div>
            <div className="rating-panel reveal">
              <div className="rating-row"><div className="rating-platform"><span className="rating-g">G</span><div><strong>Google</strong><span>19 reviews</span></div></div><div className="rating-score"><strong>2.6</strong><span> / 5</span><div className="rating-stars" aria-label="2.6 out of 5 stars">★★☆☆☆</div></div></div>
              <div className="rating-divider" />
              <div className="rating-row"><div className="rating-platform"><span className="rating-j">J</span><div><strong>Justdial</strong><span>Rating supplied</span></div></div><div className="rating-score"><strong>2.8</strong><span> / 5</span><div className="rating-stars" aria-label="2.8 out of 5 stars">★★☆☆☆</div></div></div>
              <p className="rating-honesty">No individual customer quotes are reproduced here. Ratings shown are not endorsements.</p>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="page-width">
            <div className="section-heading section-heading-split contact-heading reveal">
              <div><p className="eyebrow"><span className="eyebrow-rule" /> Come by or get in touch</p><h2>Find us <em>in Solan.</em></h2></div>
              <p className="section-heading-note">Have a question before visiting? Call the store, send a WhatsApp message or get directions to the main showroom.</p>
            </div>
            <div className="contact-grid">
              <div className="map-frame reveal">
                <iframe title="Map showing Mehul Enterprises on The Mall in Solan" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3423.243190340511!2d77.09614781120713!3d30.907825874393442!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f86b5b3ca72cb%3A0x6fb297c5cb874d93!2sMehul%20Enterprises!5e0!3m2!1sen!2sin!4v1798186489532!5m2!1sen!2sin" width="100%" height="420" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
                <a className="map-directions" href={directionsLink} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16} /></a>
              </div>
              <div className="contact-card reveal">
                <div className="contact-card-heading"><span className="contact-round-icon"><MapPin size={20} /></span><div><p className="eyebrow">Main showroom</p><h3>Mehul Enterprises</h3></div></div>
                <p>{address}</p>
                <a className="contact-detail-link" href={`tel:${phoneNumber}`}><Phone size={17} /><span><small>Call the store</small>+91 98160 77794</span><ArrowUpRight size={16} /></a>
                <a className="contact-detail-link" href="tel:+918219600986"><Phone size={17} /><span><small>Additional contact</small>+91 82196 00986</span><ArrowUpRight size={16} /></a>
                <div className="contact-secondary"><span>Tiles &amp; sanitary showroom</span><p>Near PNB Bank, Bypass Chowk (NH-5 / Kathed), Solan.</p></div>
                <div className="contact-buttons"><a className="button button-primary" href={whatsappLink("Hello Mehul Enterprises, I would like to enquire about your products and showroom.")} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp enquiry</a><a className="button button-outline-dark" href={`tel:${phoneNumber}`}><Phone size={16} /> Call store</a></div>
              </div>
            </div>
          </div>
        </section>

        <section className="hours-section section-pad" aria-labelledby="hours-title">
          <div className="page-width hours-layout">
            <div className="hours-intro reveal"><p className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> Make time to visit</p><h2 id="hours-title">A good time<br />to <em>stop by.</em></h2><p>Store hours for the main showroom. Please call ahead to confirm product availability before visiting.</p><a className="hours-call" href={`tel:${phoneNumber}`}><Phone size={16} /> +91 98160 77794</a></div>
            <div className="hours-card reveal">
              <div className="hours-card-title"><Clock3 size={19} /><span>Opening hours</span><span className="hours-timezone">IST</span></div>
              <div className="hours-row"><span>Monday</span><strong>9:00 AM – 8:00 PM</strong></div>
              <div className="hours-row"><span>Tuesday</span><strong>9:00 AM – 8:00 PM</strong></div>
              <div className="hours-row"><span>Wednesday</span><strong>9:00 AM – 8:00 PM</strong></div>
              <div className="hours-row"><span>Thursday</span><strong>9:00 AM – 8:00 PM</strong></div>
              <div className="hours-row"><span>Friday</span><strong>9:00 AM – 8:00 PM</strong></div>
              <div className="hours-row"><span>Saturday</span><strong>9:00 AM – 8:00 PM</strong></div>
              <div className="hours-row hours-sunday"><span>Sunday</span><strong>9:00 AM – 2:00 PM</strong></div>
              <div className="hours-note"><span className="hours-status-dot" /> Please contact the store to confirm product availability before visiting.</div>
            </div>
          </div>
        </section>

        <section className="closing-cta">
          <img src={showroomExterior} alt="" width={1360} height={765} loading="lazy" aria-hidden="true" />
          <div className="closing-cta-shade" />
          <div className="page-width closing-cta-content reveal">
            <div><p className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> Your next project starts here</p><h2>Planning your next project?<br /><em>Let's find the materials.</em></h2><p>From timber and plywood to laminates, doors and fittings, get in touch to explore available options.</p></div>
            <div className="closing-cta-actions"><a className="button button-light" href={`tel:${phoneNumber}`}><Phone size={17} /> Call +91 98160 77794</a><a className="button button-glass" href={whatsappLink("Hello Mehul Enterprises, I'm planning a project and would like to enquire about available materials.")} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Chat on WhatsApp</a></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <div className="footer-brand"><a className="brand-lockup" href="#home"><span className="brand-mark" aria-hidden="true">M</span><span className="brand-copy"><span className="brand-name">Mehul Enterprises</span><span className="brand-subtitle">Timber · Plywood · Interiors</span></span></a><p>Timber · Plywood · Laminates · Doors · Building materials</p><p className="footer-since">Established 1994 · Solan, Himachal Pradesh</p></div>
          <div className="footer-column"><h3>Explore</h3><a href="#home">Home</a><a href="#about">About us</a><a href="#products">Products</a><a href="#showroom">Showroom</a><a href="#contact">Contact</a></div>
          <div className="footer-column"><h3>Categories</h3><a href="#products">Timber &amp; wood</a><a href="#products">Plywood &amp; boards</a><a href="#products">Laminates</a><a href="#products">Doors</a><a href="#products">Flooring &amp; fittings</a></div>
          <div className="footer-column footer-contact"><h3>Get in touch</h3><p>The Mall, Solan,<br />Himachal Pradesh 173212</p><a href={`tel:${phoneNumber}`}>+91 98160 77794</a><a href={directionsLink} target="_blank" rel="noreferrer">Open directions <ArrowUpRight size={14} /></a></div>
        </div>
        <div className="page-width footer-bottom"><span>© 2026 Mehul Enterprises. All rights reserved.</span><span>Website demo design</span><a href="#home">Back to top <ArrowUpRight size={14} /></a></div>
      </footer>

      <div className="floating-contact" aria-label="Quick contact">
        <a className="float-call" href={`tel:${phoneNumber}`} aria-label="Call Mehul Enterprises"><Phone size={20} /></a>
        <a className="float-whatsapp" href={whatsappLink("Hello Mehul Enterprises, I have a product enquiry.")} target="_blank" rel="noreferrer" aria-label="Message Mehul Enterprises on WhatsApp"><MessageCircle size={21} /></a>
      </div>
    </>
  );
}
