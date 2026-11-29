import {
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";

const About = () => (
  <main className="about-page">
    <section className="about-intro">
      <p className="eyebrow">A local store with a lot to celebrate</p>
      <h1>Rooted in Porumamilla. Here for your everyday.</h1>
      <p>
        V Mart Supermarket, formerly{" "}
        <strong>Muni Rathnamaiah General Stores</strong>, continues over{" "}
        <strong>30 years</strong> of serving Porumamilla. We’re your
        neighbourhood stop for groceries, household essentials and everyday
        favourites, and we’re celebrating our second anniversary with special
        seasonal offers and regular monthly savings.
      </p>
    </section>

    <section className="about-grid" aria-label="V Mart store information">
      <article className="about-card">
        <FaMapMarkerAlt aria-hidden="true" />
        <h2>Come by the store</h2>
        <p>
          Main Road, Near Desai Mahal,
          <br />
          Porumamilla, Kadapa District,
          <br />
          Andhra Pradesh, India.
        </p>
        <p>
          Store owner: <strong>Muni Rathnamaiah</strong>
        </p>
        <a
          href="https://maps.google.com/?q=V+Mart+Main+Road+Porumamilla"
          target="_blank"
          rel="noreferrer"
        >
          Open Google Maps
        </a>
      </article>

      <article className="about-card">
        <FaPhoneAlt aria-hidden="true" />
        <h2>Need to check an offer?</h2>
        <p>Call or message us and we’ll be happy to help.</p>
        <a href="tel:+919441156698">+91 94411 56698</a>
        <a href="tel:+918074615575">+91 80746 15575</a>
      </article>

      <article className="about-card">
        <FaWhatsapp aria-hidden="true" />
        <h2>Stay in the loop</h2>
        <p>Ask about products and keep up with the latest store offers.</p>
        <a
          href="https://wa.me/919441156698"
          target="_blank"
          rel="noreferrer"
        >
          Message us on WhatsApp
        </a>
        <a
          href="https://www.instagram.com/vmart_pml/"
          target="_blank"
          rel="noreferrer"
        >
          <FaInstagram aria-hidden="true" /> Follow @vmart_pml
        </a>
      </article>
    </section>

    <section className="map-card" aria-label="Map to V Mart">
      <div className="map-card__copy">
        <p className="eyebrow">Find your way</p>
        <h2>See you soon at V Mart</h2>
        <p>Main Road, Near Desai Mahal, Porumamilla.</p>
        <a
          className="button button--primary"
          href="https://maps.google.com/?q=V+Mart+Main+Road+Porumamilla"
          target="_blank"
          rel="noreferrer"
        >
          Get directions
        </a>
      </div>
      <iframe
        title="Map showing V Mart in Porumamilla"
        src="https://maps.google.com/maps?q=V%20Mart%20Main%20Road%20Porumamilla&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  </main>
);

export default About;
