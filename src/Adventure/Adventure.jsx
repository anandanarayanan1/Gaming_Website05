import React, { useState } from "react";
import "./Adventure.css";

import gun from "../img-hover/hilf.png";
import grail from "../img-hover/vanpire.jpg";
import doubleImg from "../New-releases img/delux.jpg";
import chores from "../New-releases img/veronica.jpg";
import fortnite from "../New-releases img/mandragora.jpg";
import tower from "../img-hover/paluse.png";
import assain from "../New-releases img/upgrade.png";
import bound from "../New-releases img/boxart.jpg";
import gog from "../Bestseller 2row/gog.png";

export default function Adventure() {
  const [price, setPrice] = useState(10);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const games = [
    { id: 1, name: "Guns of Glory: Lost Island", old: 69.99, new: 5.19, img: gun, discount: "-88%" },
    { id: 2, name: "Tainted Grail: The Fall of Avalon", old: 69.99, new: 4.99, img: grail, discount: "-86%" },
    { id: 3, name: "Van Helsing: Double Pack", old: 39.99, new: 7.99, img: doubleImg, discount: "-80%" },
    { id: 4, name: "Chorus", old: 79.99, new: 4.99, img: chores, discount: "-55%" },
    { id: 5, name: "Fortnite Battle Royale", old: 95.99, new: 6.39, img: fortnite, discount: "-55%" },
    { id: 6, name: "Tower of Time", old: 79.99, new: 8.69, img: tower, discount: "-47%" },
    { id: 7, name: "Assassin's Creed Shadows", old: 69.77, new: 3.99, img: assain, discount: "-44%" },
    { id: 8, name: "Bound by Flame", old: 39.99, new: 6.44, img: bound, discount: "-50%" },
  ];

  const filtered = games.filter(g => g.new <= price);

  const addGameToCart = (game) => {
    const found = cart.find((c) => c.id === game.id);
    if (found) {
      setCart(cart.map((c) => (c.id === game.id ? { ...c, quantity: c.quantity + 1 } : c)));
    } else {
      setCart([...cart, { ...game, quantity: 1 }]);
    }
  };

  const increaseQty = (id) => setCart(cart.map(i => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i)));
  const decreaseQty = (id) => setCart(cart.map(i => (i.id === id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i)));
  const deleteItem = (id) => setCart(cart.filter(i => i.id !== id));
  const totalCost = cart.reduce((acc, it) => acc + it.new * it.quantity, 0).toFixed(2);

  return (
    <div className="pgs-root">

      {/* Top bar */}
      <header className="pgs-topbar">
        <div className="pgs-brand">
          <img src={gog} alt="logo" className="pgs-logo" />
          <div className="pgs-titleWrap">
            <h1 className="pgs-title">Premium Game Store</h1>
            <p className="pgs-sub">Curated deals • Luxury UI • Smooth experience</p>
          </div>
        </div>

        <div className="pgs-actions">
          <div className="pgs-cartIcon" onClick={() => setShowCart(true)} role="button">
            <span className="pgs-cartEmoji">🛒</span>
            <span className="pgs-cartCount">{cart.length}</span>
          </div>
        </div>
      </header>

      {/* Price filter */}
      <section className="pgs-filterWrap">
        <div className="pgs-filterCard">
          <label>Show games under</label>
          <div className="pgs-priceBubble">${Number(price).toFixed(2)}</div>
          <input
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="pgs-range"
          />
        </div>
      </section>

      {/* Grid */}
      <main className="pgs-grid">
        {filtered.length ? (
          filtered.map((g) => (
            <article className="pgs-card" key={g.id}>
              <div className="pgs-cardMedia">
                <img src={g.img} alt={g.name} />
                <span className="pgs-cardBadge">{g.discount}</span>
              </div>

              <div className="pgs-cardBody">
                <h3 className="pgs-gameName">{g.name}</h3>
                <div className="pgs-priceRow">
                  <span className="pgs-old">${g.old.toFixed(2)}</span>
                  <span className="pgs-new">${g.new.toFixed(2)}</span>
                </div>

                <div className="pgs-cardFooter">
                  <button
                    className={`pgs-addBtn ${cart.some(c => c.id === g.id) ? "pgs-added" : ""}`}
                    onClick={() => addGameToCart(g)}
                  >
                    {cart.some(c => c.id === g.id) ? "Added ✓" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="pgs-empty">No games available under ${price.toFixed(2)}</div>
        )}
      </main>

      {/* Cart panel */}
      <aside className={`pgs-cartPanel ${showCart ? "pgs-open" : ""}`}>
        <div className="pgs-cartHead">
          <h2>Your Cart</h2>
          <button className="pgs-close" onClick={() => setShowCart(false)}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="pgs-cartEmpty">Your cart is empty</div>
        ) : (
          <>
            <ul className="pgs-cartList">
              {cart.map((it) => (
                <li key={it.id} className="pgs-cartItem">
                  <img src={it.img} alt={it.name} />
                  <div className="pgs-cartInfo">
                    <div className="pgs-cartName">{it.name}</div>
                    <div className="pgs-cartPrice">${(it.new * it.quantity).toFixed(2)}</div>

                    <div className="pgs-qtyControls">
                      <button onClick={() => decreaseQty(it.id)}>-</button>
                      <span>{it.quantity}</span>
                      <button onClick={() => increaseQty(it.id)}>+</button>
                    </div>
                  </div>

                  <button className="pgs-delete" onClick={() => deleteItem(it.id)}>🗑</button>
                </li>
              ))}
            </ul>

            <div className="pgs-cartFooter">
              <div className="pgs-totalRow">
                <span>Total</span>
                <strong>${totalCost}</strong>
              </div>

              <button className="pgs-checkout">✨ Checkout</button>
            </div>
          </>
        )}
      </aside>

      {showCart && <div className="pgs-backdrop" onClick={() => setShowCart(false)} />}

      <footer className="pgs-footer">
        <div>© {new Date().getFullYear()} Premium Game Store</div>
        <div className="pgs-footerLinks">
          <a>Redeem code</a>
          <a>Contact</a>
          <a>Privacy</a>
        </div>
      </footer>
    </div>
  );
}
