import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1 className="neon-title">About <span>Galaxy Gaming</span></h1>
        <p className="hero-text">
          Step into the world of <b>Galaxy Gaming</b> — your one-stop hub for immersive adventures,
          esports events, and the latest game releases. We celebrate the gaming community
          and power the future of digital entertainment.
        </p>
      </section>

      <section className="about-content">
        <div className="about-card">
          <h2>🎯 Our Mission</h2>
          <p>
            To create a universal gaming space where every player — from casual to competitive — feels
            connected, inspired, and supported. We want to redefine how games are discovered and enjoyed.
          </p>
        </div>

        <div className="about-card">
          <h2>🔥 What We Offer</h2>
          <ul>
            <li>Exclusive early access to trending titles</li>
            <li>Global community tournaments</li>
            <li>Live events & seasonal rewards</li>
            <li>Developer support & indie spotlights</li>
          </ul>
        </div>

        <div className="about-card">
          <h2>💡 Our Vision</h2>
          <p>
            We believe gaming is not just entertainment — it’s an experience that connects millions.
            Our vision is to build a next-gen ecosystem where creativity and competition coexist.
          </p>
        </div>
      </section>

      <section className="about-join">
        <h2>Join the Galaxy</h2>
        <p>
          Level up with us! Become part of a growing community of creators, streamers, and gamers from
          across the universe.
        </p>
        <button className="join-btn">Join the Community</button>
      </section>

      <footer className="about-footer">
        © 2025 Galaxy Gaming — Designed with ⚡ passion for players worldwide.
      </footer>
    </div>
  );
}
