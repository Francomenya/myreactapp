import React from "react";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

const highlights = [
  {
    title: "Grown here",
    text: "Every item is grown on our own land, just a few kilometres from your kitchen.",
  },
  {
    title: "Picked this morning",
    text: "We harvest early and deliver the same day, so it reaches you at its best.",
  },
  {
    title: "Good for the soil",
    text: "Crop rotation, compost, and careful watering keep the farm healthy for the next generation.",
  },
];

const inSeason = ["Tomatoes", "Kale", "Avocados", "Carrots", "Free-range eggs"];

const styles = `
  @import url("https://fonts.googleapis.com/css2?family=Bitter:wght@500;700&family=Work+Sans:wght@400;500&display=swap");

  .home {
    --field: #2f5d3a;
    --wheat: #d9b44a;
    --soil: #33261d;
    --mist: #eef3e6;
    font-family: "Work Sans", system-ui, sans-serif;
    color: var(--soil);
    background: #fff;
    line-height: 1.6;
  }
  .home * { box-sizing: border-box; }
  .home h1, .home h2, .home h3 {
    font-family: "Bitter", Georgia, serif;
    line-height: 1.15;
    margin: 0;
  }
  .home a:focus-visible, .home button:focus-visible {
    outline: 3px solid var(--wheat);
    outline-offset: 3px;
  }

  .home-hero { background: var(--field); color: #fff; padding: 0 1.5rem; }
  .home-inner { max-width: 56rem; margin: 0 auto; }

  .home-nav {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1.25rem 0;
  }
  .home-logo { font-family: "Bitter", Georgia, serif; font-weight: 700; font-size: 1.3rem; }
  .home-nav ul { display: flex; flex-wrap: wrap; gap: 1.5rem; list-style: none; margin: 0; padding: 0; }
  .home-nav a { color: #e3ecd9; text-decoration: none; font-weight: 500; }
  .home-nav a:hover { color: var(--wheat); }

  .home-hero-text { padding: 4rem 0 0; max-width: 40rem; }
  .home-hero h1 { font-size: clamp(2.4rem, 7vw, 4rem); font-weight: 700; }
  .home-hero p { font-size: 1.2rem; margin: 1.25rem 0 2rem; color: #e3ecd9; max-width: 34rem; }

  .home-buttons { display: flex; flex-wrap: wrap; gap: 0.75rem; }
  .home-btn {
    display: inline-block;
    padding: 0.8rem 1.5rem;
    font-weight: 500;
    text-decoration: none;
    border-radius: 4px;
  }
  .home-btn-primary { background: var(--wheat); color: var(--soil); }
  .home-btn-primary:hover { background: #e6c35e; }
  .home-btn-secondary { border: 2px solid #fff; color: #fff; }
  .home-btn-secondary:hover { background: rgba(255, 255, 255, 0.12); }
  .home-btn-solid { background: var(--field); color: #fff; }
  .home-btn-solid:hover { background: #244a2e; }

  .home-rows {
    height: 5rem;
    margin-top: 3rem;
    background: repeating-linear-gradient(90deg, var(--wheat) 0 6px, transparent 6px 28px);
    -webkit-mask-image: linear-gradient(to bottom, transparent, #000);
    mask-image: linear-gradient(to bottom, transparent, #000);
  }

  .home-section { padding: 4rem 1.5rem; }
  .home-section h2 { font-size: 1.8rem; margin-bottom: 1.5rem; }

  .home-highlights {
    display: grid;
    gap: 2rem;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
  }
  .home-highlights h3 {
    font-size: 1.2rem;
    padding-left: 0.75rem;
    border-left: 4px solid var(--wheat);
    margin-bottom: 0.5rem;
  }
  .home-highlights p { margin: 0; }

  .home-season { background: var(--mist); }
  .home-season p { margin: 0 0 1.25rem; max-width: 34rem; }
  .home-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; list-style: none; margin: 0 0 1.75rem; padding: 0; }
  .home-tags li {
    padding: 0.4rem 1rem;
    background: #fff;
    border: 2px solid var(--field);
    color: var(--field);
    font-weight: 500;
    border-radius: 999px;
  }

  .home-footer { background: var(--soil); color: #e8e0d6; padding: 2rem 1.5rem; text-align: center; font-size: 0.95rem; }
`;

export default function HomePage() {
  return (
    <div className="home">
      <style>{styles}</style>

      <header className="home-hero">
        <div className="home-inner">
          <nav className="home-nav" aria-label="Main">
            <span className="home-logo">Green Acre Farm</span>
            <ul>
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="home-hero-text">
            <h1>Honest food from our land to your table</h1>
            <p>
              A family farm growing vegetables, fruit, and eggs the careful
              way, and delivering them while they are still fresh.
            </p>
            <div className="home-buttons">
              <a className="home-btn home-btn-primary" href="/products">
                Shop our produce
              </a>
              <a className="home-btn home-btn-secondary" href="/about">
                Our story
              </a>
            </div>
          </div>
          <div className="home-rows" aria-hidden="true" />
        </div>
      </header>

      <main>
        <section className="home-section">
          <div className="home-inner">
            <h2>Why people choose our farm</h2>
            <div className="home-highlights">
              {highlights.map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="home-section home-season">
          <div className="home-inner">
            <h2>In season right now</h2>
            <p>
              The harvest changes through the year. This is what is looking
              best in the fields today.
            </p>
            <ul className="home-tags">
              {inSeason.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="home-btn home-btn-solid" href="/products">
              See all products
            </a>
          </div>
        </section>

        <section className="home-section">
          <div className="home-inner">
            <h2>Visit, order, or just say hello</h2>
            <p style={{ maxWidth: "34rem", margin: "0 0 1.25rem" }}>
              Whether you want a weekly box or a tour of the fields, we would
              love to hear from you.
            </p>
            <a className="home-btn home-btn-solid" href="/contact">
              Get in touch
            </a>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        &copy; {new Date().getFullYear()} Green Acre Farm. Grown with care.
      </footer>
    </div>
  );
}