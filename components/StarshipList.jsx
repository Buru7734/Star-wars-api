import SatrshipCard from "./SatrshipCard";

function StarshipList({ starships }) {
  return (
    <>
      {starships.map((ship, i) => (
        <SatrshipCard ship={ship} key={i} />
      ))}
    </>
  );
}

export default StarshipList;
