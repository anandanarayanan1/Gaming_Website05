import React from "react";
import "./Community.css";

export default function Community() {
  return (
    <div className="community-container">
      {/* Hero Section */}
      <section className="community-hero">
        <div className="bg-overlay"></div>
        <div className="hero-texts">
          <h1 className="glow-title">
            Enter the <span>Gaming Nexus</span>
          </h1>
          <p className="hero-desc">
            Where elite gamers unite. Forge alliances, join global tournaments, and rise
            through the ranks in a community powered by passion and skill.
          </p>
          <button className="join-now">Join The Community 🚀</button>
        </div>
      </section>

      {/* Cards Section */}
      <section className="cards-grid">
        <div className="card discord-card">
          <div className="card-glow"></div>
          <h2>💬 Discord Universe</h2>
          <p>Chat live, find teammates, and dive into 24/7 gaming convos.</p>
          <button>Join Discord</button>
        </div>

        <div className="card tournament-card">
          <div className="card-glow"></div>
          <h2>🏆 Esports Arena</h2>
          <p>Participate in competitive matches and climb our global leaderboard.</p>
          <button>View Tournaments</button>
        </div>

        <div className="card stream-card">
          <div className="card-glow"></div>
          <h2>🎥 Live Streams</h2>
          <p>Watch top players and stream your own battles to the world.</p>
          <button>Watch Now</button>
        </div>

        <div className="card forum-card">
          <div className="card-glow"></div>
          <h2>🧠 Gamer’s Hub</h2>
          <p>Discuss new releases, share guides, and explore gaming tech.</p>
          <button>Explore Forum</button>
        </div>
      </section>

      {/* Highlight Section */}
      <section className="highlight-section">
        <h2>🔥 Community Highlights</h2>
        <div className="highlight-grid">
          <div className="highlight-card">
            <h3>⚡ 100K+ Players</h3>
            <p>Connected worldwide — play, chat, and collaborate daily.</p>
          </div>
          <div className="highlight-card">
            <h3>🎮 500+ Events</h3>
            <p>Regular matches, giveaways, and live streaming events.</p>
          </div>
          <div className="highlight-card">
            <h3>🌐 40+ Regions</h3>
            <p>Join your local or global server and compete with the best.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Are You Ready to Play?</h2>
        <p>Join the revolution — your next victory starts here.</p>
        <button className="cta-btn">Become a Member</button>
      </section>

      <footer className="community-footer">
        © 2025 Gaming Nexus — All Rights Reserved.
      </footer>
    </div>
  );
}
