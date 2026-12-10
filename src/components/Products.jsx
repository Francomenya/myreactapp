import React, { useState } from "react";

const products = [
  { name: "Tomatoes", category: "Vegetables", price: "KSh 120 / kg", note: "Vine-ripened, picked at dawn" },
  { name: "Kale (Sukuma Wiki)", category: "Vegetables", price: "KSh 40 / bunch", note: "Tender leaves, grown without spray" },
  { name: "Carrots", category: "Vegetables", price: "KSh 90 / kg", note: "Sweet and crisp" },
  { name: "Avocados", category: "Fruit", price: "KSh 30 each", note: "Hass, ready in two to three days" },
  { name: "Bananas", category: "Fruit", price: "KSh 150 / bunch", note: "Ripened on the plant" },
  { name: "Free-range eggs", category: "Dairy & Eggs", price: "KSh 450 / tray", note: "Laid daily by our own hens" },
  { name: "Fresh milk", category: "Dairy & Eggs", price: "KSh 70 / litre", note: "Collected each morning" },
  { name: "Maize flour", category: "Grains", price: "KSh 180 / 2 kg", note: "Stone-milled from our own maize" },
  { name: "Wild honey", category: "Pantry", price: "KSh 600 / jar", note: "Raw and unfiltered" },
];

const categories = ["All", ...new Set(products.map((p) => p.category))];

const styles = `
  @import url("https://fonts.googleapis.com/css2?family=Bitter:wght@500;700&family=Work+Sans:wght@400;500&display=swap");

  .products {
    --field: #2f5d3a;
    --wheat: #d9b44a;
    --soil: #33261d;
    --mist: #eef3e6;
    font-family: "Work Sans", system-ui, sans-serif;
    color: var(--soil);
    background: #fff;
    line-height: 1.6;
  }
  .products * { box-sizing: border-box; }
  .products h1, .products h2, .products h3 {
    font-family: "Bitter", Georgia, serif;
    line-height: 1.15;
    margin: 0;
  }

  .products-hero {
    background: var(--field);
    color: #fff;
    padding: 5rem 1.5rem 4rem;
  }
  .products-inner { max-width: 56rem; margin: 0 auto; }
  .products-hero h1 { font-size: clamp(2.2rem, 6vw, 3.4rem); font-weight: 700; }
  .products-hero p { font-size: 1.15rem; max-width: 36rem; margin: 1.25rem 0 0; color: #e3ecd9; }

  .products-body { padding: 2.5rem 1.5rem 4rem; }

  .products-filters { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2rem; }
  .products-filter {
    font: inherit;
    font-weight: 500;
    padding: 0.5rem 1rem;
    border: 2px solid var(--field);
    background: #fff;
    color: var(--field);
    border-radius: 999px;
    cursor: pointer;
  }
  .products-filter:hover { background: var(--mist); }
  .products-filter[aria-pressed="true"] { background: var(--field); color: #fff; }
  .products-filter:focus-visible { outline: 3px solid var(--wheat); outline-offset: 2px; }

  .products-grid {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 1.25rem;
    grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
  }
  .products-card {
    background: var(--mist);
    border-top: 4px solid var(--wheat);
    padding: 1.25rem 1.25rem 1.5rem;
    border-radius: 0 0 6px 6px;
  }
  .products-card h3 { font-size: 1.2rem; }
  .products-category { font-size: 0.9rem; color: var(--field); font-weight: 500; }
  .products-note { margin: 0.75rem 0 1rem; }
  .products-price { font-family: "Bitter", Georgia, serif; font-weight: 700; font-size: 1.1rem; }

  .products-cta { background: var(--mist); padding: 4rem 1.5rem; }
  .products-cta h2 { font-size: 1.8rem; margin-bottom: 0.75rem; }
  .products-cta p { margin: 0 0 1.25rem; max-width: 34rem; }
  .products-link {
    display: inline-block;
    padding: 0.8rem 1.5rem;
    background: var(--field);
    color: #fff;
    font-weight: 500;
    text-decoration: none;
    border-radius: 4px;
  }
  .products-link:hover { background: #244a2e; }
  .products-link:focus-visible { outline: 3px solid var(--wheat); outline-offset: 3px; }
`;

export default function Products() {
  const [active, setActive] = useState("All");

  const visible =
    active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <main className="products">
      <style>{styles}</style>

      <header className="products-hero">
        <div className="products-inner">
          <h1>Fresh from our fields</h1>
          <p>
            Everything here was grown, gathered, or made on our farm. What you
            see changes with the seasons.
          </p>
        </div>
      </header>

      <section className="products-body">
        <div className="products-inner">
          <div className="products-filters" role="group" aria-label="Filter products">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className="products-filter"
                aria-pressed={active === category}
                onClick={() => setActive(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <ul className="products-grid">
            {visible.map((product) => (
              <li className="products-card" key={product.name}>
                <span className="products-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p className="products-note">{product.note}</p>
                <span className="products-price">{product.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="products-cta">
        <div className="products-inner">
          <h2>Want to order?</h2>
          <p>
            Send us your list and we will pack it fresh for pickup or delivery.
          </p>
          <a className="products-link" href="/contact">
            Place an order
          </a>
        </div>
      </section>
    </main>
  );
}