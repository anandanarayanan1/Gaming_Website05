import React, { useState } from "react";
import "./Action.css";

import gun from "../img-hover/hilf.png";
import grail from "../img-hover/vanpire.jpg";
import double from "../New-releases img/delux.jpg";
import chores from "../New-releases img/veronica.jpg";
import fortnite from "../New-releases img/mandragora.jpg";
import tower from "../img-hover/paluse.png";
import assain from "../New-releases img/upgrade.png";
import bound from "../New-releases img/boxart.jpg";
import gog from "../Bestseller 2row/gog.png";

export default function Action() {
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

  const addGameToCart = (game) => {
    const exist = cart.find((item) => item.id === game.id);
    if (exist) {
      setCart(cart.map((item) => (item.id === game.id ? { ...item, quantity: item.quantity + 1 } : item)));
    } else {
      setCart([...cart, { ...game, quantity: 1 }]);
    }
  };

  const increaseQty = (id) => setCart(cart.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)));
  const decreaseQty = (id) =>
    setCart(cart.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item)));
  const deleteItem = (id) => setCart(cart.filter((item) => item.id !== id));
  const totalCost = cart.reduce((acc, item) => acc + item.new * item.quantity, 0).toFixed(2);

  return (
    <div className="mainContainer">

      <div className="topHeader">
        <h1 className="titleGlow"> LATEST-NEW RELEASES </h1>
        <div className="shoppingCartIcon" onClick={() => setShowCart(!showCart)}>
          🛒 <span>{cart.length}</span>
        </div>
      </div>

      <hr className="dividerLine" />

      <div className="priceFilterBox blurPanel">
        <label htmlFor="priceRange">
          Show games under <span className="priceHighlight">${price.toFixed(2)}</span>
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

      <div className="cardsGrid">
        {filteredGames.length > 0 ? (
          filteredGames.map((game) => (
            <div className="gameItemCard blurPanel" key={game.id}>
              <div className="imageContainer">
                <img src={game.img} alt={game.name} />
                <span className="saleTag">{game.discount}</span>
              </div>

              <div className="detailsBox">
                <h3>{game.name}</h3>
                <div className="priceRow">
                  <span className="strikePrice">${game.old}</span>
                  <span className="finalPrice">${game.new}</span>
                </div>

                <button
                  className={`cartActionBtn ${cart.some((item) => item.id === game.id) ? "alreadyAdded" : ""}`}
                  onClick={() => addGameToCart(game)}
                >
                  {cart.some((item) => item.id === game.id) ? "✅ Added" : "🛒 Add to Cart"}
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="emptyResult">No games under ${price.toFixed(2)} 😢</p>
        )}
      </div>

      <div className={`cartDrawer ${showCart ? "openCartPanel" : ""}`}>
        <div className="cartTop">
          <h2>Your Cart ({cart.length})</h2>
          <button className="closeCartBtn" onClick={() => setShowCart(false)}>✖</button>
        </div>

        {cart.length === 0 ? (
          <p className="cartEmptyText">Your cart is empty 🛍️</p>
        ) : (
          <>
            <ul className="cartItemsList">
              {cart.map((item) => (
                <li key={item.id}>
                  <img src={item.img} alt={item.name} />
                  <div className="cartItemInfo">
                    <span>{item.name}</span>
                    <strong>${(item.new * item.quantity).toFixed(2)}</strong>

                    <div className="quantityControls">
                      <button onClick={() => decreaseQty(item.id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQty(item.id)}>+</button>
                    </div>
                  </div>

                  <button className="removeItemBtn" onClick={() => deleteItem(item.id)}>🗑</button>
                </li>
              ))}
            </ul>

            <div className="totalAmountBox">
              <span>Total:</span>
              <strong>${totalCost}</strong>
            </div>
            <button className="payNowBtn glowAction">🚀 Checkout</button>
          </>
        )}
      </div>

      {showCart && <div className="cartBackdrop" onClick={() => setShowCart(false)}></div>}

      <div className="pageFooter">
        <div className="footerNav">
          <a><p>Redeem code</p></a>
          <a><p>Contact us</p></a>
          <a><p>Career opportunities</p></a>
          <a><p>Submit your game</p></a>
          <a><p>Blog</p></a>
        </div>

        <div className="footerContent">
          <img className="brandLogo" src={gog} alt="" />

          <div className="langSection">
            <p>Language :</p>
            <p className=" have">English</p>
            <p>Deutsch</p>
            <p>Français</p>
            <p>Polski</p>
            <p>Pусский</p>
            <p>中文(简体)</p>
          </div>

          <div className="currencySection">
            <p>Currency :</p>
            <p>USD</p>
          </div>

          <div className="downloadWrapper">
            <button className="downloadAppBtn">
              <span className="downloadSymbol">⬇</span>
              <div>
                <span className="downloadTitle">Download GOG Galaxy</span>
                <span className="downloadDesc">for Windows</span>
              </div>
            </button>
          </div>

          <div className="legalLinks">
            <p>Legal</p>
            <p>Privacy policy</p>
            <p>Our thanks</p>
            <p>Cookie Declaration</p>
            <p>Imprint</p>
          </div>

          <div className="copyrightBar">
            <p>
              © GOG sp. z o.o. All rights reserved. All trademarks and registered trademarks are the property of their respective owners.
            </p>
          
          </div>
        </div>
      </div>
    </div>
  );
}
