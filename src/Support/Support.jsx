import React from "react";
import "./Support.css";

export default function Support() {
  return (
    <div className="support-wrapper">
      {/* Hero Section */}
      <section className="support-hero">
        <div className="overlay"></div>
        <h1 className="hero-title">Support <span>Center</span></h1>
        <p className="hero-desc">
          Get the help you need — faster, smarter, and with the power of the gaming galaxy.
        </p>
        <button className="hero-btn">Contact Support</button>
      </section>

      {/* Support Categories */}
      <section className="support-grid">
        <div className="support-box">
          <div className="icon">🎮</div>
          <h2>Gameplay Issues</h2>
          <p>Report bugs, lag problems, or request patch info from our devs directly.</p>
          <button>Submit Issue</button>
        </div>

        <div className="support-box">
          <div className="icon">🔒</div>
          <h2>Account Security</h2>
          <p>Recover lost accounts or report suspicious activity — we’ve got your back.</p>
          <button>Recover Account</button>
        </div>

        <div className="support-box">
          <div className="icon">💳</div>
          <h2>Payments</h2>
          <p>Refunds, purchases, or in-game credits — our billing team is ready to help.</p>
          <button>Billing Help</button>
        </div>

        <div className="support-box">
          <div className="icon">💬</div>
          <h2>Live Chat</h2>
          <p>Talk to a live agent for instant support anytime, anywhere in the galaxy.</p>
          <button>Start Chat</button>
        </div>
      </section>

      {/* Ticket Form */}
      <section className="support-form-section">
        <h2>Submit a Ticket</h2>
        <p>We’ll get back to you within 24 hours — guaranteed!</p>
        <form className="support-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Email Address" required />
          <select required>
            <option value="">Select Category</option>
            <option>Gameplay Issue</option>
            <option>Account Issue</option>
            <option>Billing Issue</option>
            <option>Other</option>
          </select>
          <textarea placeholder="Describe your issue..." rows="5"></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      <footer className="support-footer">
        © 2025 Galaxy Gaming | Powered by Neon Systems
      </footer>
    </div>
  );
}
