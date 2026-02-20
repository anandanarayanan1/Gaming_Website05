import React, { useState } from "react";
import "./Gog.css";

// Images
import red from "../Home img carousel/red.jpg";
import cry from "../Home img carousel/cry.jpg";
import god from "../Home img carousel/god.jpg";
import gta5 from "../Home img carousel/gta5.jpg";
import stalker from "../Home img carousel/stalker.jpg";
import gone from "../Home img carousel/gone.jpg";
import counter from "../Home img carousel/counter.jpg";
import gears from "../Home img carousel/gears.jpg";

// GOG Icon
import gog from "../Bestseller 2row/gog.png";

export default function Gog() {
  const [price, setPrice] = useState(10);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const games = [
    { id: 1, name: "Guns of Glory: Lost Island", old: 69.99, new: 5.19, img: red, discount: "-88%" },
    { id: 2, name: "Tainted Grail: The Fall of Avalon", old: 69.99, new: 4.99, img: cry, discount: "-86%" },
    { id: 3, name: "Van Helsing: Double Pack", old: 39.99, new: 7.99, img: god, discount: "-80%" },
    { id: 4, name: "Chorus", old: 79.99, new: 4.99, img: gta5, discount: "-55%" },
    { id: 5, name: "Fortnite Battle Royale", old: 95.99, new: 6.39, img: stalker, discount: "-55%" },
    { id: 6, name: "Tower of Time", old: 79.99, new: 8.69, img: gone, discount: "-47%" },
    { id: 7, name: "Assassin's Creed Shadows", old: 69.77, new: 3.99, img: counter, discount: "-44%" },
    { id: 8, name: "Bound by Flame", old: 39.99, new: 6.44, img: gears, discount: "-50%" },
  ];

  const filteredGames = games.filter((game) => game.new <= price);

  const addToCart = (game) => {
    const existing = cart.find((item) => item.id === game.id);
    if (existing) {
      setCart(cart.map((item) =>
        item.id === game.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...game, quantity: 1 }]);
    }
  };

  const increment = (id) => {
    setCart(cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decrement = (id) => {
    setCart(cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
        : item
    ));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalPrice = cart
    .reduce((acc, item) => acc + item.new * item.quantity, 0)
    .toFixed(2);

  return (
    <div className="browse-all1">
      {/* 🔥 Header */}
      <div className="header">
        <h1 className="glow-text"> GOG Game Deals</h1>
        <div className="cart-icon" onClick={() => setShowCart(!showCart)}>
          🛒 <span>{cart.length}</span>
        </div>
      </div>
      <hr className="h-1" />

      {/* 💰 Price Filter */}
      <div className="filter-box">
        <label htmlFor="priceRange">
          Show games under: <span className="price-label">${price.toFixed(2)}</span>
        </label>
        <input
          id="priceRange"
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
      </div>

      {/* 🎮 Game Cards */}
      <div className="overall-div">
        {filteredGames.length > 0 ? (
          filteredGames.map((game) => (
            <div className="card-hello" key={game.id}>
              <div className="img-wrap">
                <img src={game.img} alt={game.name} />
                <span className="discount-tag">{game.discount}</span>
              </div>
              <div className="content">
                <h3>{game.name}</h3>
                <div className="price-box">
                  <span className="old-price">${game.old}</span>
                  <span className="new-price">${game.new}</span>
                </div>
                <button
                  className={`cart-btn ${cart.some((item) => item.id === game.id) ? "added" : ""}`}
                  onClick={() => addToCart(game)}
                >
                  {cart.some((item) => item.id === game.id)
                    ? "➕ Add More"
                    : "🛒 Add to Cart"}
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">No games found under ${price.toFixed(2)}</p>
        )}
      </div>

      {/* 🧺 Cart Sidebar */}
      <div className={`cart-sidebar ${showCart ? "open" : ""}`}>
        <div className="cart-header">
          <h2>Your Cart ({cart.length})</h2>
          <button className="close-btn" onClick={() => setShowCart(false)}>
            ✖
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty 😢</p>
        ) : (
          <>
            <ul className="cart-items">
              {cart.map((item) => (
                <li key={item.id}>
                  <img src={item.img} alt={item.name} />
                  <div className="cart-info">
                    <span>{item.name}</span>
                    <strong>${(item.new * item.quantity).toFixed(2)}</strong>
                    <div className="quantity-controls">
                      <button onClick={() => decrement(item.id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increment(item.id)}>+</button>
                    </div>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                    🗑
                  </button>
                </li>
              ))}
            </ul>
            <div className="cart-total">
              <span>Total:</span>
              <strong>${totalPrice}</strong>
            </div>
            <button className="checkout-btn">Proceed to Checkout 🚀</button>
          </>
        )}
      </div>

      {showCart && <div className="overlay" onClick={() => setShowCart(false)}></div>}

      {/* 🌐 Footer Section */}
      <div className="Gog-last">
        <div className="final">
          <a href=""><p>Redeem code</p></a>
          <a href=""><p>Contact us</p></a>
          <a href=""><p>Career opportunities</p></a>
          <a href=""><p>Submit your game</p></a>
          <a href=""><p>Blog</p></a>
        </div>

        <div className="lan">
          <img className="gog-icon-img" src={gog} alt="" />
          <div className="text-1">
            <p className="language-1">Language :</p>
            <p className="eng-1">English</p>
            <p className="deu-1">Deutsch</p>
            <p className="fra-1">Français</p>
            <p className="pol-1">Polski</p>
            <p className="pyc-1">Pусский</p>
            <p className="hin-1">中文(简体)</p>
          </div>

          <div className="currency-1">
            <p className="cur-1">Currency :</p>
            <p className="usd-1">USD</p>
          </div>

          <div className="gog-download-section-1">
            <button className="gog-download-btn-1">
              <span className="download-icon-1">⬇</span>
              <div className="text-container-1">
                <span className="main-text-1">Download GOG Galaxy</span>
                <span className="sub-text-1">for Windows</span>
              </div>
            </button>
          </div>

          <div className="gain-1">
            <p>Legal</p>
            <p>Privacy policy</p>
            <p>Our thanks</p>
            <p>Cookie Declaration</p>
            <p>Imprint</p>
          </div>

          <div className="right">
            <p className="and">
              © GOG sp. z o.o. All rights reserved. All trademarks and registered trademarks are the property of their respective owners.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
