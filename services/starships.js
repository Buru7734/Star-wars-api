export const getStarship = async () => {
  const res = await fetch("https://swapi.info/api/starships");
  const data = await res.json();
  return data;
};
