import React from "react";

function SatrshipCard({ ship }) {
  return (
    <div>
      <h2>Name:{ship.name}</h2>
      <p>Model: {ship.model}</p>
      <p>Manufacturer:{ship.manufacturer}</p>
    </div>
  );
}

export default SatrshipCard;
