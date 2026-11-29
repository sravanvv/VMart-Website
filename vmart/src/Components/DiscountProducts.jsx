import { useMemo, useState } from "react";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaSearch,
  FaTag,
  FaWhatsapp,
} from "react-icons/fa";
import {
  anniversaryOffers,
  anniversaryOfferPeriod,
} from "../data/anniversaryOffers";

const categories = [
  "All offers",
  "Pantry",
  "Tea & drinks",
  "Personal care",
  "Treats",
];

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(price);

const DiscountProducts = () => {
  const [activeCategory, setActiveCategory] = useState("All offers");
  const [search, setSearch] = useState("");

  const visibleOffers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return anniversaryOffers.filter((offer) => {
      const matchesCategory =
        activeCategory === "All offers" || offer.category === activeCategory;
      const matchesSearch =
        !query ||
        `${offer.name} ${offer.detail} ${offer.category}`
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__copy">
          <p className="eyebrow">
            <FaTag aria-hidden="true" />
            Two years of shopping together
          </p>
          <h1 id="hero-title">
            Big smiles.
            <br />
            <span>Little prices.</span>
          </h1>
          <p className="hero__description">
            V Mart is turning two! Join us for special anniversary and festive
            offers.
          </p>
          <div className="hero__dates">
            <FaCalendarAlt aria-hidden="true" />
            <span>{anniversaryOfferPeriod.display}</span>
          </div>
          <div className="hero__actions">
            <a className="button button--primary" href="#offers">
              Explore all offers <FaArrowRight aria-hidden="true" />
            </a>
            <a
              className="button button--quiet"
              href="https://maps.google.com/?q=V+Mart+Main+Road+Porumamilla"
              target="_blank"
              rel="noreferrer"
            >
              <FaMapMarkerAlt aria-hidden="true" /> Find our store
            </a>
          </div>
          <p className="hero__note">
            Anniversary, Christmas & Sankranti savings
          </p>
        </div>

        <div className="hero__art" aria-label="Anniversary offer highlights">
          <div className="hero__spark hero__spark--one">✦</div>
          <div className="hero__spark hero__spark--two">✳</div>
          <div className="hero-card">
            <span className="hero-card__small">V MART TURNS</span>
            <strong className="hero-card__number">2</strong>
            <span className="hero-card__years">YEARS</span>
            <span className="hero-card__rule" />
            <span className="hero-card__anniversary-date">
              {anniversaryOfferPeriod.anniversaryDisplay}
            </span>
          </div>
          <div className="hero__offer-note">
            <span>A little thank-you with a lot of savings</span>
            <span className="hero__offer-period">
              {anniversaryOfferPeriod.shortDisplay}
            </span>
          </div>
          <span className="hero__confetti hero__confetti--one" />
          <span className="hero__confetti hero__confetti--two" />
          <span className="hero__confetti hero__confetti--three" />
        </div>
      </section>

      <section className="offer-strip" aria-label="Offer highlights">
        <div>
          <strong>20</strong>
          <span>Special Offers</span>
        </div>
        <span className="offer-strip__divider" aria-hidden="true" />
        <div>
          <strong>Up to ₹75</strong>
          <span>OFF on selected products</span>
        </div>
        <span className="offer-strip__divider" aria-hidden="true" />
        <div>
          <strong>In-store</strong>
          <span>
            at <strong className="offer-strip__store-name">V Mart</strong>,
            Porumamilla
          </span>
        </div>
      </section>

      <section className="offers-section" id="offers" aria-labelledby="offers-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Good things, great prices</p>
            <h2 id="offers-title">Anniversary &amp; festive offers</h2>
            <p className="section-heading__description">
              Celebrate with special offers for a limited time.
            </p>
            <p className="offers-validity">
              <FaCalendarAlt aria-hidden="true" />
              <span>Valid</span>
              <strong>{anniversaryOfferPeriod.display}</strong>
            </p>
          </div>
          <label className="offer-search">
            <FaSearch aria-hidden="true" />
            <span className="visually-hidden">Search offers</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Find a product"
            />
          </label>
        </div>

        <div className="category-list" aria-label="Filter offers by category">
          {categories.map((category) => (
            <button
              className={`category-chip${activeCategory === category ? " is-active" : ""}`}
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="results-count" aria-live="polite">
          Showing {visibleOffers.length}{" "}
          {visibleOffers.length === 1 ? "offer" : "offers"}
        </p>
        <p className="offer-availability">
          Offers are in-store only and subject to availability.
        </p>

        {visibleOffers.length > 0 ? (
          <div className="product-grid">
            {visibleOffers.map((offer) => (
              <article
                className="product-card"
                key={`${offer.name}-${offer.detail}`}
              >
                <div className="product-card__image-wrap">
                  {offer.badge && (
                    <span className="product-card__badge">{offer.badge}</span>
                  )}
                  <img
                    className="product-card__image"
                    src={offer.image}
                    alt={`${offer.name}${offer.detail ? ` ${offer.detail}` : ""}`}
                    loading="lazy"
                    width="1200"
                    height="1200"
                  />
                </div>
                <div className="product-card__body">
                  <p className="product-card__category">{offer.category}</p>
                  <h3>{offer.name}</h3>
                  {offer.detail && (
                    <p className="product-card__detail">{offer.detail}</p>
                  )}
                  <div className="product-card__price-row">
                    <span className="product-card__price">
                      ₹{formatPrice(offer.price)}
                    </span>
                    <span className="product-card__mrp">
                      MRP ₹{formatPrice(offer.mrp)}
                    </span>
                  </div>
                  <p className="product-card__saving">
                    You save ₹{formatPrice(offer.mrp - offer.price)}
                  </p>
                  <a
                    className="product-card__ask"
                    href={`https://wa.me/919441156698?text=${encodeURIComponent(`Hi V Mart, please confirm the offer price and availability for ${offer.name}${offer.detail ? ` (${offer.detail})` : ""}.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Ask V Mart on WhatsApp about ${offer.name}${offer.detail ? ` ${offer.detail}` : ""}`}
                  >
                    Ask about this offer <FaWhatsapp aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No matching offers</h3>
            <p>Try another product name or choose a different category.</p>
            <button
              className="button button--primary"
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All offers");
              }}
            >
              Show all offers
            </button>
          </div>
        )}
        <p className="additional-offers-note">
          More discounts are available on other products in store too. Ask us
          about the current offers.
        </p>
      </section>

      <section className="monthly-banner">
        <div className="monthly-banner__icon" aria-hidden="true">
          1–10
        </div>
        <div>
          <p className="eyebrow">A little something every month</p>
          <h2>More monthly specials are on the way</h2>
          <p>
            Look out for fresh picks and discounts from the 1st to the 10th of
            each month. Follow V Mart for the latest offer list.
          </p>
        </div>
        <a
          className="button button--light"
          href="https://www.instagram.com/vmart_pml/"
          target="_blank"
          rel="noreferrer"
        >
          Follow on Instagram <FaArrowRight aria-hidden="true" />
        </a>
      </section>

      <section className="visit-banner" id="visit">
        <div>
          <p className="eyebrow">We can’t wait to see you</p>
          <h2>Your neighbourhood store, right around the corner.</h2>
          <p>
            Main Road, Near Desai Mahal, Porumamilla, Kadapa District, Andhra
            Pradesh.
          </p>
        </div>
        <div className="visit-banner__actions">
          <a className="button button--primary" href="tel:+919441156698">
            Call 94411 56698
          </a>
          <a
            className="button button--outline"
            href="https://maps.google.com/?q=V+Mart+Main+Road+Porumamilla"
            target="_blank"
            rel="noreferrer"
          >
            Get directions <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
};

export default DiscountProducts;
