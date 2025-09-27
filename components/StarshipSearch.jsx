import React from "react";
import { useState } from "react";

function StarshipSearch({ filterShips }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
    filterShips(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    filterShips(searchTerm);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="searchTerm"
          value={searchTerm}
          onChange={handleChange}
        />
        <button type="submit">search</button>
      </form>
    </div>
  );
}

export default StarshipSearch;
