import { useState } from "react";

export default function ContactSection({ onNotify }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submittedName, setSubmittedName] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    setSubmittedName(trimmedName);
    setName("");
    setEmail("");
    setMessage("");
    onNotify("Message sent to Saffron & Ember");
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div className="contact-info">
          <span className="section-kicker">Get in Touch</span>
          <h2>Contact Us</h2>
          <p className="contact-lead">
            Have a question about ingredients, catering, or your order? Reach
            out to our kitchen team anytime—we reply within minutes.
          </p>

          <div className="contact-cards">
            <div className="contact-detail">
              <span className="contact-icon" aria-hidden="true">
                📍
              </span>
              <div>
                <strong>Kitchen Address</strong>
                <p>142 Hearthstone Avenue, Culinary District</p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-icon" aria-hidden="true">
                📞
              </span>
              <div>
                <strong>Phone Orders &amp; Support</strong>
                <p>
                  <a href="tel:+15552348910">+1 (555) 234-8910</a>
                </p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-icon" aria-hidden="true">
                ✉️
              </span>
              <div>
                <strong>Email Us</strong>
                <p>
                  <a href="mailto:hello@saffronandember.com">
                    hello@saffronandember.com
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-icon" aria-hidden="true">
                🕒
              </span>
              <div>
                <strong>Opening Hours</strong>
                <p>Monday – Sunday: 11:00 AM – 11:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h3>Send Us a Message</h3>
          {submittedName === null ? (
            <form
              id="contactForm"
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <label className="form-field">
                <span>Your Name</span>
                <input
                  id="contactName"
                  type="text"
                  name="name"
                  placeholder="e.g. Aarav Sharma"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </label>

              <label className="form-field">
                <span>Email Address</span>
                <input
                  id="contactEmail"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>

              <label className="form-field">
                <span>Message</span>
                <textarea
                  id="contactMessage"
                  name="message"
                  rows="4"
                  placeholder="Ask about allergens, group orders, or feedback..."
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
              </label>

              <button type="submit" className="btn btn-primary btn-full">
                Send Message
              </button>
            </form>
          ) : (
            <div
              id="contactSuccess"
              className="contact-success"
              role="status"
              aria-live="polite"
            >
              <strong id="contactSuccessTitle">
                {submittedName
                  ? `Thanks, ${submittedName}! Message received.`
                  : "Message received!"}
              </strong>
              <p id="contactSuccessText">
                Our kitchen team has your note and will reply shortly.
              </p>
              <button
                id="sendAnotherMsgBtn"
                type="button"
                className="btn btn-outline"
                onClick={() => setSubmittedName(null)}
              >
                Send Another Message
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
