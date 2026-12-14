import { useState } from "react";

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <section className="page container contact-page">
      <div className="contact-intro">
        <span className="eyebrow">We’re all ears</span>
        <h1>Say hello<span className="brand-dot">.</span></h1>
        <p>Questions, kind words, or just want to talk about a good find? Drop us a note.</p>
        <div className="contact-detail"><span aria-hidden="true">✉</span><a href="mailto:hello@shopnest.example">hello@shopnest.example</a></div>
        <div className="contact-detail"><span aria-hidden="true">◷</span><span>Monday–Friday, 9am–5pm</span></div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="contact-name">Your name</label>
        <input id="contact-name" name="name" autoComplete="name" required placeholder="e.g. Jamie Parker" />
        <label htmlFor="contact-email">Email address</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
        <label htmlFor="contact-message">Your message</label>
        <textarea id="contact-message" name="message" rows="5" required placeholder="What’s on your mind?" />
        <button className="button button-dark" type="submit">Send your note <span aria-hidden="true">→</span></button>
        {submitted && <p className="notice notice-success" role="status">Thanks for reaching out! We’ll be in touch soon.</p>}
        <p className="form-note">This demo form doesn’t send data to a server yet.</p>
      </form>
    </section>
  );
}

export default ContactPage;
