import { getStarship } from "../services/starships.js";
import { useState, useEffect } from "react";
import StarshipList from "../components/StarshipList.jsx";
import StarshipSearch from "../components/StarshipSearch.jsx";

function App() {
  const [starships, setStarships] = useState([]);
  const [filteredStarships, setFilteredStarships] = useState([]);

  const fetchStarships = async () => {
    const data = await getStarship();
    setStarships(data);
    setFilteredStarships(data);
  };

  const filterShips = (search) => {
    const filteredData = starships.filter((ship) => {
      return ship.name.toLowerCase().includes(search.toLowerCase());
    });
    setFilteredStarships(filteredData);
  };

  useEffect(() => {
    fetchStarships();
  }, []);

  return (
    <>
      <h1>Hello</h1>
      <StarshipSearch filterShips={filterShips} />
      <StarshipList starships={filteredStarships} />
    </>
  );
}

export default App;
