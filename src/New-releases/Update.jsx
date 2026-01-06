import React, { useState } from "react";
import "./Update.css";

// Images
import gun from "../img-hover/hilf.png";
import grail from "../img-hover/vanpire.jpg";
import double from "../New-releases img/delux.jpg";
import chores from "../New-releases img/veronica.jpg";
import fortnite from "../New-releases img/mandragora.jpg";
import tower from "../img-hover/paluse.png";
import assain from "../New-releases img/upgrade.png";
import bound from "../New-releases img/boxart.jpg";
import gog from "../Bestseller 2row/gog.png";

export default function Update() {
  const [price, setPrice] = useState(10);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const games = [
    { id: 1, name: "Guns of Glory: Lost Island", old: 69.99, new: 5.19, img: gun, discount: "-88%" },
    { id: 2, name: "Tainted Grail: The Fall of Avalon", old: 69.99, new: 4.99, img: grail, discount: "-86%" },
    { id: 3, name: "Van Helsing: Double Pack", old: 39.99, new: 7.99, img: double, discount: "-80%" },
    { id: 4, name: "Chorus", old: 79.99, new: 4.99, img: chores, discount: "-55%" },
    { id: 5, name: "Fortnite Battle Royale", old: 95.99, new: 6.39, img: fortnite, discount: "-55%" },
    { id: 6, name: "Tower of Time", old: 79.99, new: 8.69, img: tower, discount: "-47%" },
    { id: 7, name: "Assassin's Creed Shadows", old: 69.77, new: 3.99, img: assain, discount: "-44%" },
    { id: 8, name: "Bound by Flame", old: 39.99, new: 6.44, img: bound, discount: "-50%" },
  ];

  const filteredGames = games.filter((game) => game.new <= price);

  const addToCart = (game) => {
    const existing = cart.find((item) => item.id === game.id);
    if (existing) {
      setCart(cart.map((item) => (item.id === game.id ? { ...item, quantity: item.quantity + 1 } : item)));
    } else {
      setCart([...cart, { ...game, quantity: 1 }]);
    }
  };

  const increment = (id) => setCart(cart.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)));
  const decrement = (id) =>
    setCart(cart.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item)));
  const removeFromCart = (id) => setCart(cart.filter((item) => item.id !== id));
  const totalPrice = cart.reduce((acc, item) => acc + item.new * item.quantity, 0).toFixed(2);

  return (
    <div className="browseAll">
      
      {/* Header */}
      <div className="headerSection">
        <h1 className="browseTitle glowText"> LATEST-NEW RELEASES </h1>

        <div className="cartIcon" onClick={() => setShowCart(!showCart)}>
          🛒 <span>{cart.length}</span>
        </div>
      </div>

      <hr className="line" />

      {/* Price Filter */}
      <div className="filterBox glassEffect" id="fill">
        <label htmlFor="priceRange">
          Show games under <span className="priceNumber">${price.toFixed(2)}</span>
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

      {/* Game Cards */}
      <div className="gameGrid">
        {filteredGames.length > 0 ? (
          filteredGames.map((game) => (
            <div className="gameCard glassEffect" key={game.id}>
              <div className="imageWrap">
                <img src={game.img} alt={game.name} />
                <span className="discountBadge">{game.discount}</span>
              </div>

              <div className="cardContent">
                <h3>{game.name}</h3>
                <div className="priceSection">
                  <span className="oldPrice">${game.old}</span>
                  <span className="newPrice">${game.new}</span>
                </div>

                <button
                  className={`addCartBtn ${cart.some((item) => item.id === game.id) ? "addedToCart" : ""}`}
                  onClick={() => addToCart(game)}
                >
                  {cart.some((item) => item.id === game.id) ? "✅ Added" : "🛒 Add to Cart"}
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="noResults">No games under ${price.toFixed(2)} 😢</p>
        )}
      </div>

      {/* Cart Side Panel */}
      <div className={`cartSidebar ${showCart ? "cartOpen" : ""}`}>
        <div className="cartHeader">
          <h2>Your Cart ({cart.length})</h2>
          <button className="closeCart" onClick={() => setShowCart(false)}>✖</button>
        </div>

        {cart.length === 0 ? (
          <p className="emptyMessage">Your cart is empty 🛍️</p>
        ) : (
          <>
            <ul className="cartItemList">
              {cart.map((item) => (
                <li key={item.id}>
                  <img src={item.img} alt={item.name} />
                  <div className="cartDetails">
                    <span>{item.name}</span>
                    <strong>${(item.new * item.quantity).toFixed(2)}</strong>

                    <div className="qtyControls">
                      <button onClick={() => decrement(item.id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increment(item.id)}>+</button>
                    </div>
                  </div>

                  <button className="deleteItem" onClick={() => removeFromCart(item.id)}>🗑</button>
                </li>
              ))}
            </ul>

            <div className="cartTotalBox">
              <span>Total:</span>
              <strong>${totalPrice}</strong>
            </div>
            <button className="checkoutBtn glowBtn">🚀 Checkout</button>
          </>
        )}
      </div>

      {showCart && <div className="cartOverlay" onClick={() => setShowCart(false)}></div>}

      {/* Footer */}
      <div className="footerSection">
        <div className="footerLinks">
          <a href=""><p>Redeem code</p></a>
          <a href=""><p>Contact us</p></a>
          <a href=""><p>Career opportunities</p></a>
          <a href=""><p>Submit your game</p></a>
          <a href=""><p>Blog</p></a>
        </div>

        <div className="footerOptions">
          <img className="gogIcon" src={gog} alt="" />

          <div className="languageBox">
            <p>Language :</p>
            <p>English</p>
            <p>Deutsch</p>
            <p>Français</p>
            <p>Polski</p>
            <p>Pусский</p>
            <p>中文(简体)</p>
          </div>

          <div className="currencyBox">
            <p>Currency :</p>
            <p>USD</p>
          </div>

          <div className="downloadSection">
            <button className="downloadBtn">
              <span className="downloadIcon">⬇</span>
              <div>
                <span className="downloadText">Download GOG Galaxy</span>
                <span className="downloadSub">for Windows</span>
              </div>
            </button>
          </div>

          <div className="footerLegal">
            <p>Legal</p>
            <p>Privacy policy</p>
            <p>Our thanks</p>
            <p>Cookie Declaration</p>
            <p>Imprint</p>
          </div>

          <div className="footerEnd">
            <p>
              © GOG sp. z o.o. All rights reserved. All trademarks and registered trademarks are the property of their respective owners.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

