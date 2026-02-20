import React, { useEffect, useState } from "react";
import "./Home.css";

// Carousel images
import lord from "../Home img carousel/stalker.jpg";
import warfare from "../Home img carousel/red.jpg";
import upgrade from "../Home img carousel/warfare.jpg";
import vallen from "../Home img carousel/god.jpg";
import zoombie from "../Home img carousel/gta5.jpg";


// Game images
import exp from "../img-hover/exp.jpg";
import tomb from "../img-hover/tomb.png";
import war from "../img-hover/war.png";
import ghost from "../img-hover/ghost.jpg";

// 2nd row
import Days from "../img-hover/Days.png";
import gear from "../img-hover/gear.jpg";
import cult from "../img-hover/cult.png";
import dis from "../img-hover/dis.jpg";

// 3rd row
import hilf from "../img-hover/hilf.png";
import vanpire from "../img-hover/vanpire.jpg";
import delux from "../New-releases img/delux.jpg";
import veronica from "../New-releases img/veronica.jpg";

// 4th row
import fortnite from "../New-releases img/mandragora.jpg";
import tower from "../img-hover/paluse.png";
import assain from "../New-releases img/upgrade.png";
import bound from "../New-releases img/boxart.jpg";

// 5th row
import alone from "../Home-img/clive.jpg"
import world from "../img-hover/control.jpg"
import tides from "../img-hover/mafia.png"
import mafia from "../Home-img/world.jpg"

// 6th Row
import cronix from "../Home-img/cronix.jpg"
import devil from "../Home-img/devil.jpg"
import dialbo from "../Home-img/dialbo.jpg"
import ken from "../Home-img/ken.jpg"

// 7th Row



// Galaxy + Footer
import gala from "../img-hover/gala.png";
import gog from "../Bestseller 2row/gog.png";


// tempt
import temp from "../Bestseller 2row/temp.png"

export default function Home() {
  useEffect(() => {
    document.body.style.backgroundColor = "#0a0a0a";
    return () => (document.body.style.backgroundColor = "");
  }, []);

  const games = [
    { id: 1, name: "Clair Obscur", img: exp, old: 20, new: 8, discount: "-60%" },
    { id: 2, name: "Rise of Tomb", img: tomb, old: 15, new: 7, discount: "-53%" },
    { id: 3, name: "Warhammer 40K", img: war, old: 18, new: 9, discount: "-50%" },
    { id: 4, name: "Ghost Runner", img: ghost, old: 25, new: 10, discount: "-60%" },
    { id: 5, name: "Clair Obscur", img: Days, old: 20, new: 8, discount: "-60%" },
    { id: 6, name: "Rise of Tomb", img: gear, old: 15, new: 7, discount: "-53%" },
    { id: 7, name: "Warhammer 40K", img: cult, old: 18, new: 9, discount: "-50%" },
    { id: 8, name: "Ghost Runner", img: dis, old: 25, new: 10, discount: "-60%" },
    { id: 9, name: "Clair Obscur", img: hilf, old: 20, new: 8, discount: "-60%" },
    { id: 10, name: "Rise of Tomb", img: vanpire, old: 15, new: 7, discount: "-53%" },
    { id: 11, name: "Warhammer 40K", img: delux, old: 18, new: 9, discount: "-50%" },
    { id: 12, name: "Ghost Runner", img: veronica, old: 25, new: 10, discount: "-60%" },
    { id: 13, name: "Clair Obscur", img: fortnite, old: 20, new: 8, discount: "-60%" },
    { id: 14, name: "Rise of Tomb", img: tower, old: 15, new: 7, discount: "-53%" },
    { id: 15, name: "Warhammer 40K", img: assain, old: 18, new: 9, discount: "-50%" },
    { id: 16, name: "Ghost Runner", img: bound, old: 25, new: 10, discount: "-60%" },
     { id: 17, name: "Clair Obscur", img: alone, old: 20, new: 8, discount: "-60%" },
    { id: 18, name: "Rise of Tomb", img: world, old: 15, new: 7, discount: "-53%" },
    { id: 19, name: "Warhammer 40K", img: tides, old: 18, new: 9, discount: "-50%" },
    { id: 20, name: "Ghost Runner", img: mafia, old: 25, new: 10, discount: "-60%" },
     { id: 21, name: "Clair Obscur", img: cronix, old: 20, new: 8, discount: "-60%" },
    { id: 22, name: "Rise of Tomb", img: devil, old: 15, new: 7, discount: "-53%" },
    { id: 23, name: "Warhammer 40K", img: dialbo, old: 18, new: 9, discount: "-50%" },
    { id: 24, name: "Ghost Runner", img: ken, old: 25, new: 10, discount: "-60%" },
  ];

  const [price, setPrice] = useState(10);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const filteredGames = games.filter((g) => g.new <= price);

  const addGameToCart = (game) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === game.id);
      if (existing) {
        return prev.map((item) =>
          item.id === game.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...game, quantity: 1 }];
    });
  };

  const increaseQty = (id) =>
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );

  const decreaseQty = (id) =>
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity - 1) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );

  const deleteItem = (id) => setCart((prev) => prev.filter((item) => item.id !== id));

  const totalCost = cart.reduce((sum, item) => sum + item.new * item.quantity, 0);

  return (
    <div className="home-wrapper">
      {/* Carousel */}
      
      <div id="demo" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          {[...Array(5)].map((_, i) => (
            <button
              key={i}
              type="button"
              data-bs-target="#demo"
              data-bs-slide-to={i}
              className={i === 0 ? "active" : ""}
            />
          ))}
        </div>

        <div className="carousel-inner">
          {[lord, warfare, upgrade, vallen, zoombie].map((img, i) => (
            <div key={i} className={`carousel-item ${i === 0 ? "active" : ""}`}>
              <img
                src={img}
                alt={`slide-${i}`}
                className="carousel-image"
                style={{ width: "100vw", height: "75vh", marginTop: "0.7vw" }}
              />
            </div>
          ))}
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* Header */}
      <div className="section-title">
        <p>30th Anniversary of Heroes of Might and Magic</p>
      </div>

      <div className="header-bar">
        <div className="cart-icon" onClick={() => setShowCart(!showCart)}>
          🛒 <span>{cart.length}</span>
        </div>
      </div>

      <hr className="divider" />

      {/* Price Filter */}
      <div className="filter-box glass-panel">
        <label htmlFor="priceRange">
          Show games under <span className="price-value">${price.toFixed(2)}</span>
        </label>
        <input
          id="priceRange"
          type="range"
          min="0"
          max="25"
          step="0.5"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
      </div>

      {/* Game Grid */}
      <div className="game-grid">
        {filteredGames.length > 0 ? (
          filteredGames.map((game) => (
            <div className="game-card glass-panel" key={game.id}>
              <div className="game-image-box">
                <img src={game.img} alt={game.name} />
                <span className="discount-tag">{game.discount}</span>
              </div>

              <div className="game-details">
                <h3>{game.name}</h3>
                <div className="price-box">
                  <span className="price-old">${game.old}</span>
                  <span className="price-new">${game.new}</span>
                </div>

                <button
                  className={`add-btn ${cart.some((item) => item.id === game.id) ? "added" : ""}`}
                  onClick={() => addGameToCart(game)}
                >
                  {cart.some((item) => item.id === game.id) ? "✅ Added" : "🛒 Add to Cart"}
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">No games under ${price.toFixed(2)} 😢</p>
        )}
      </div>

      {/* Cart Drawer */}
      <div className={`cart-drawer ${showCart ? "open" : ""}`}>
        <div className="cart-header">
          <h2>Your Cart ({cart.length})</h2>
          <button className="close-cart" onClick={() => setShowCart(false)}>✖</button>
        </div>

        {cart.length === 0 ? (
          <p className="cart-empty">Your cart is empty 🛍️</p>
        ) : (
          <>
            <ul className="cart-list">
              {cart.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={item.img} alt={item.name} />
                  <div className="item-info">
                    <span>{item.name}</span>
                    <strong>${(item.new * item.quantity).toFixed(2)}</strong>

                    <div className="qty-controls">
                      <button onClick={() => decreaseQty(item.id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQty(item.id)}>+</button>
                    </div>
                  </div>

                  <button className="remove-btn" onClick={() => deleteItem(item.id)}>🗑</button>
                </li>
              ))}
            </ul>

            <div className="cart-total">
              <span>Total:</span>
              <strong>${totalCost.toFixed(2)}</strong>
            </div>
            <button className="checkout-btn glow">🚀 Checkout</button>
          </>
        )}
      </div>

      {showCart && <div className="cart-overlay" onClick={() => setShowCart(false)}></div>}

      {/* Footer */}
      <div className="banner">
        <p className="place">
          GOG is the place to build and play your collection of <a href="#">Good Old Games</a> and modern hits.
        </p>

        <div className="hover-container">
          <p className="hover-text">Check GOG GALAXY</p>
          <div id="gala-1">
            <img className="gala" src={gala} alt="GOG Galaxy" />
          </div>
          <div className="hover-box">
            <div className="circle"></div>
            <h4>Your optional GOG client</h4>
            <p>
              The best way to run, manage and update your GOG games library and organize
              your games across platforms.
            </p>
          </div>
        </div>
      </div>

          {/* template-img */}
    <div>
      <img className="temp" src={temp} alt="" />
      <p className="expl">Explore our catalogue</p>
      <p className="thous">There are thousands of games waiting for you to explore.Browser by genre, <br />features,price,and more to find your next favorite game. <br /><br />
       <button className="see-all-btn">See all games</button></p>
    </div>


      {/* Last Div/Footer Info */}
      <div className="last-div">
        <div className="last-title">
          <a href="#"><p>Redeem code</p></a>
          <a href="#"><p>Contact us</p></a>
          <a href="#"><p>Career opportunities</p></a>
          <a href="#"><p>Submit your game</p></a>
          <a href="#"><p>Blog</p></a>
        </div>

        <div className="color">
          <img className="gog-icon" src={gog} alt="GOG" />
          <div className="text">
            <p className="language">Language :</p>
            <p className="eng">English</p>
            <p className="deu">Deutsch</p>
            <p className="fra">Français</p>
            <p className="pol">Polski</p>
            <p className="pyc">Pусский</p>
            <p className="hin">中文(简体)</p>
          </div>

          <div className="currency">
            <p className="cur">Currency :</p>
            <p className="usd">USD</p>
          </div>

          <div className="gog-download-section">
            <button className="gog-download-btn">
              <span className="download-icon">⬇</span>
              <div className="text-container">
                <span className="main-text">Download GOG Galaxy</span>
                <span className="sub-text">for Windows</span>
              </div>
            </button>
          </div>

          <div className="gain">
            <p>Legal</p>
            <p>Privacy policy</p>
            <p>Our thanks</p>
            <p>Cookie Declaration</p>
            <p>Imprint</p>
          </div>

          <div className="final">
            <p className="final-1">
              © GOG sp. z o.o. All rights reserved. All trademarks and registered trademarks are the property of their respective owners.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
