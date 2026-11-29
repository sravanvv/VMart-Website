import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaClock, FaTimes } from "react-icons/fa";
import { anniversaryOfferPeriod } from "../data/anniversaryOffers";

const offerStartsAt = new Date(anniversaryOfferPeriod.startsAt).getTime();
const offersEndAt = new Date(anniversaryOfferPeriod.endsAt).getTime();

const OfferCountdown = () => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const currentTime = Date.now();
      setNow(currentTime);

      if (currentTime >= offersEndAt) {
        window.clearInterval(intervalId);
      }
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const isUpcoming = now < offerStartsAt;
  const targetTime = isUpcoming ? offerStartsAt : offersEndAt;

  if (!isUpcoming && now >= offersEndAt) {
    return null;
  }

  const remaining = targetTime - now;
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const label = isUpcoming ? "Offers start in" : "Offers end in";

  return (
    <a
      className="nav-countdown"
      href="/#offers"
      aria-label={`${label} ${days} days, ${hours} hours, and ${minutes} minutes`}
    >
      <FaClock aria-hidden="true" />
      <span className="nav-countdown__label">{label}</span>
      <strong className="nav-countdown__time">
        <span>{days}d</span> <span>{String(hours).padStart(2, "0")}h</span>
        <span className="nav-countdown__minutes">
          {" "}
          {String(minutes).padStart(2, "0")}m
        </span>
      </strong>
    </a>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand__mark" aria-hidden="true">
            V
          </span>
          <span className="brand__text">
            <strong>V Mart</strong>
            <small>Your neighbourhood store</small>
          </span>
        </Link>

        <OfferCountdown />

        <button
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`nav-links${isOpen ? " nav-links--open" : ""}`}>
          <a href="/#offers" onClick={closeMenu}>
            Offers
          </a>
          <a href="/#visit" onClick={closeMenu}>
            Visit us
          </a>
          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "is-current" : "")}
          >
            About
          </NavLink>
          <a
            className="nav-cta"
            href="https://wa.me/919441156698?text=Hi%20V%20Mart%2C%20please%20share%20your%20latest%20offers."
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Ask on WhatsApp
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
