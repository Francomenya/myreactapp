import React from "react";

const services = [
  {
    title: "Weekly produce boxes",
    text: "A box of seasonal vegetables and fruit, packed fresh and delivered to your door or ready for pickup.",
    detail: "Weekly or every two weeks",
  },
  {
    title: "Farm-gate shop",
    text: "Eggs, honey, grain, and whatever is in season, sold straight from the farm on market days.",
    detail: "Saturdays, 8am to 2pm",
  },
  {
    title: "Wholesale supply",
    text: "Reliable volumes of vegetables and grain for restaurants, schools, and grocers.",
    detail: "Contracts by season",
  },
  {
    title: "Farm tours and workshops",
    text: "Walk the fields, learn about composting and crop rotation, and try your hand at harvesting.",
    detail: "Groups and families welcome",
  },
  {
    title: "Seedlings and compost",
    text: "Healthy seedlings and finished compost for home gardeners and smallholders.",
    detail: "Available spring and autumn",
  },
];

const styles = `
  @import url("https://fonts.googleapis.com/css2?family=Bitter:wght@500;700&family=Work+Sans:wght@400;500&display=swap");

  .services {
    --field: #2f5d3a;
    --wheat: #d9b44a;
    --soil: #33261d;
    --mist: #eef3e6;
    font-family: "Work Sans", system-ui, sans-serif;
    color: var(--soil);
    background: #fff;
    line-height: 1.6;
  }
  .services * { box-sizing: border-box; }
  .services h1, .services h2, .services h3 {
    font-family: "Bitter", Georgia, serif;
    line-height: 1.15;
    margin: 0;
  }

  .services-hero {
    background: var(--field);
    color: #fff;
    padding: 5rem 1.5rem 4rem;
  }
  .services-inner { max-width: 44rem; margin: 0 auto; }
  .services-hero h1 { font-size: clamp(2.2rem, 6vw, 3.4rem); font-weight: 700; }
  .services-hero p { font-size: 1.15rem; max-width: 36rem; margin: 1.25rem 0 0; color: #e3ecd9; }

  .services-list { list-style: none; margin: 0; padding: 2rem 1.5rem 3rem; }
  .services-list-inner { max-width: 44rem; margin: 0 auto; }

  .services-item {
    display: grid;
    gap: 0.5rem 2rem;
    grid-template-columns: 1fr;
    padding: 1.75rem 0 1.75rem 1rem;
    border-left: 4px solid var(--wheat);
    margin-bottom: 1rem;
  }
  .services-item h3 { font-size: 1.3rem; }
  .services-item p { margin: 0; max-width: 34rem; }
  .services-detail { font-weight: 500; color: var(--field); }

  @media (min-width: 40rem) {
    .services-item { grid-template-columns: 13rem 1fr; }
    .services-detail { grid-column: 1; grid-row: 2; }
    .services-item p { grid-column: 2; grid-row: 1 / span 2; }
  }

  .services-cta { background: var(--mist); padding: 4rem 1.5rem; }
  .services-cta h2 { font-size: 1.8rem; margin-bottom: 0.75rem; }
  .services-cta p { margin: 0 0 1.25rem; max-width: 34rem; }
  .services-link {
    display: inline-block;
    padding: 0.8rem 1.5rem;
    background: var(--field);
    color: #fff;
    font-weight: 500;
    text-decoration: none;
    border-radius: 4px;
  }
  .services-link:hover { background: #244a2e; }
  .services-link:focus-visible { outline: 3px solid var(--wheat); outline-offset: 3px; }
`;

export default function Services() {
  return (
    <main className="services">
      <style>{styles}</style>

      <header className="services-hero">
        <div className="services-inner">
          <h1>What we grow, and how you can get it</h1>
          <p>
            From a weekly box at your door to bulk orders for your kitchen,
            here is how we share the harvest.
          </p>
        </div>
      </header>

      <section className="services-list">
        <ul className="services-list-inner" style={{ listStyle: "none", padding: 0 }}>
          {services.map((service) => (
            <li className="services-item" key={service.title}>
              <h3>{service.title}</h3>
              <span className="services-detail">{service.detail}</span>
              <p>{service.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="services-cta">
        <div className="services-inner">
          <h2>Not sure which fits you?</h2>
          <p>
            Tell us what you cook, how many you feed, and how often. We will
            suggest the right option.
          </p>
          <a className="services-link" href="/contact">
            Get in touch
          </a>
        </div>
      </section>
    </main>
  );
}