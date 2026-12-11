import React, { useState } from "react";

const details = [
  { label: "Visit us", value: "Green Acre Farm, Farm Road, Your County" },
  { label: "Call or WhatsApp", value: "+254 700 000 000" },
  { label: "Email", value: "hello@greenacrefarm.example" },
  { label: "Farm-gate hours", value: "Saturdays, 8am to 2pm" },
];

const topics = ["Weekly produce box", "Wholesale supply", "Farm tour", "Something else"];

const styles = `
  @import url("https://fonts.googleapis.com/css2?family=Bitter:wght@500;700&family=Work+Sans:wght@400;500&display=swap");

  .contacts {
    --field: #2f5d3a;
    --wheat: #d9b44a;
    --soil: #33261d;
    --mist: #eef3e6;
    font-family: "Work Sans", system-ui, sans-serif;
    color: var(--soil);
    background: #fff;
    line-height: 1.6;
  }
  .contacts * { box-sizing: border-box; }
  .contacts h1, .contacts h2, .contacts h3 {
    font-family: "Bitter", Georgia, serif;
    line-height: 1.15;
    margin: 0;
  }

  .contacts-hero { background: var(--field); color: #fff; padding: 5rem 1.5rem 4rem; }
  .contacts-inner { max-width: 56rem; margin: 0 auto; }
  .contacts-hero h1 { font-size: clamp(2.2rem, 6vw, 3.4rem); font-weight: 700; }
  .contacts-hero p { font-size: 1.15rem; max-width: 36rem; margin: 1.25rem 0 0; color: #e3ecd9; }

  .contacts-body { padding: 4rem 1.5rem; }
  .contacts-layout { display: grid; gap: 3rem; grid-template-columns: 1fr; }
  @media (min-width: 48rem) {
    .contacts-layout { grid-template-columns: 1fr 1.3fr; }
  }

  .contacts-details h2, .contacts-form-wrap h2 { font-size: 1.6rem; margin-bottom: 1.25rem; }
  .contacts-details dl { margin: 0; }
  .contacts-details dt { font-weight: 500; color: var(--field); }
  .contacts-details dd {
    margin: 0 0 1.25rem;
    padding-left: 0.75rem;
    border-left: 4px solid var(--wheat);
  }

  .contacts-form-wrap { background: var(--mist); padding: 2rem 1.5rem; border-top: 4px solid var(--wheat); border-radius: 0 0 6px 6px; }
  .contacts-field { display: flex; flex-direction: column; margin-bottom: 1.25rem; }
  .contacts-field label { font-weight: 500; margin-bottom: 0.35rem; }
  .contacts-field input,
  .contacts-field select,
  .contacts-field textarea {
    font: inherit;
    color: var(--soil);
    padding: 0.7rem 0.8rem;
    border: 2px solid #b9c7ae;
    border-radius: 4px;
    background: #fff;
  }
  .contacts-field textarea { min-height: 8rem; resize: vertical; }
  .contacts-field input:focus-visible,
  .contacts-field select:focus-visible,
  .contacts-field textarea:focus-visible {
    outline: 3px solid var(--wheat);
    outline-offset: 1px;
    border-color: var(--field);
  }

  .contacts-submit {
    font: inherit;
    font-weight: 500;
    padding: 0.8rem 1.5rem;
    background: var(--field);
    color: #fff;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  .contacts-submit:hover { background: #244a2e; }
  .contacts-submit:focus-visible { outline: 3px solid var(--wheat); outline-offset: 3px; }

  .contacts-thanks h2 { margin-bottom: 0.75rem; }
  .contacts-thanks p { margin: 0 0 1.25rem; }
`;

const emptyForm = { name: "", email: "", topic: topics[0], message: "" };

export default function Contacts() {
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Replace this with a call to your backend or form service.
    console.log("Contact form submitted:", form);
    setSent(true);
  };

  const reset = () => {
    setForm(emptyForm);
    setSent(false);
  };

  return (
    <main className="contacts">
      <style>{styles}</style>

      <header className="contacts-hero">
        <div className="contacts-inner">
          <h1>Come and talk to a farmer</h1>
          <p>
            Questions about an order, a visit, or what is growing this season?
            Send us a message and we will reply within a day.
          </p>
        </div>
      </header>

      <section className="contacts-body">
        <div className="contacts-inner contacts-layout">
          <div className="contacts-details">
            <h2>Find us</h2>
            <dl>
              {details.map((item) => (
                <React.Fragment key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </React.Fragment>
              ))}
            </dl>
          </div>

          <div className="contacts-form-wrap">
            {sent ? (
              <div className="contacts-thanks" role="status">
                <h2>Thank you, {form.name || "friend"}</h2>
                <p>Your message has reached us. We will be in touch soon.</p>
                <button type="button" className="contacts-submit" onClick={reset}>
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2>Send a message</h2>

                <div className="contacts-field">
                  <label htmlFor="name">Your name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="contacts-field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="contacts-field">
                  <label htmlFor="topic">What is this about?</label>
                  <select
                    id="topic"
                    name="topic"
                    value={form.topic}
                    onChange={handleChange}
                  >
                    {topics.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="contacts-field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="contacts-submit">
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}