import React, { useState } from "react";
import "./Search.css";

// Images
import gun from "../img-hover/gun.jpg";
import grail from "../img-hover/grail.png";
import double from "../img-hover/double.jpg";
import chores from "../img-hover/chores.jpg";
import fortnite from "../img-hover/fortnite.jpg";
import tower from "../img-hover/tower.jpg";
import assain from "../img-hover/assain.jpg";
import bound from "../img-hover/bound.jpg";

export default function Gog() {
  const [search, setSearch] = useState("");

  const games = [
    { id: 1, name: "Guns of Glory: Lost Island", image: gun, discount: "-88%", oldPrice: "$69.99", newPrice: "$5.19" },
    { id: 2, name: "Tainted Grail: The Fall of Avalon", image: grail, discount: "-86%", oldPrice: "$69.99", newPrice: "$4.99" },
    { id: 3, name: "The Incredible Adventures of Van Helsing: Double Pack", image: double, discount: "-80%", oldPrice: "$39.99", newPrice: "$7.99" },
    { id: 4, name: "Chorus", image: chores, discount: "-55%", oldPrice: "$79.99", newPrice: "$4.99" },
    { id: 5, name: "Fortnite Battle Royale", image: fortnite, discount: "-55%", oldPrice: "$95.99", newPrice: "$6.39" },
    { id: 6, name: "Tower of Time", image: tower, discount: "-47%", oldPrice: "$79.99", newPrice: "$8.69" },
    { id: 7, name: "Assassin's Creed Shadows", image: assain, discount: "-44%", oldPrice: "$69.77", newPrice: "$3.99" },
    { id: 8, name: "Bound by Flame", image: bound, discount: "-50%", oldPrice: "$39.99", newPrice: "$6.44" },
  ];

  const filteredGames = games.filter((game) =>
    game.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="contant-all">
      <h1 className="browse1">GOG Mods</h1>
      <hr className="new1" />

      {/*  Search Bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search your favorite game..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/*  Games Section */}
      <div className="GOG-mod">
        <h3 className="mods">All Games</h3>
        <hr className="node" />

        <div className="overall-div">
          {filteredGames.length > 0 ? (
            filteredGames.map((game) => (
              <div className="card" key={game.id}>
                <img src={game.image} alt={game.name} />
                <div className="content">
                  <h3>{game.name}</h3>
                  <div className="price-box">
                    <span className="discount">{game.discount}</span>
                    <div className="price">
                      <span className="old-price">{game.oldPrice}</span>
                      <span className="new-price">{game.newPrice}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">No games found 😢</p>
          )}
        </div>
      </div>
    </div>
  );
}
