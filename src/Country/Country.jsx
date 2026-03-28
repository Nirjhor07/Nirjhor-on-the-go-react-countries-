import { useState } from "react";

const Country = ({ country, handleVisittedCountries }) => {
  // console.log(handleVisittedCountries);

  const [Visited, setVisited] = useState(false);

  const handleBtn = () => {
    // one way of doing state change visited and not vistted
    // if (Visited) {
    //   setVisited(false);
    // } else {
    //   setVisited(true);
    // }

    // second way to do the same
    // Visited ? setVisited(false) : setVisited(true);

    // shortest way of doing the task this is smarter way
    setVisited(!Visited);
    // handleVisittedCountries(countryName);
     handleVisittedCountries(country);
  };

  // console.log(country.flags.flags.png);
  const countryName = country.name.common;
  const countryArea = country.area.area;
  const countryFlag = country.flags.flags.png;
  return (
    <div className={`card ${Visited ? "card2" : "card"}`}>
      <img src={countryFlag} alt="" />
      <p>Name: {countryName}</p>
      <p>
        Area: {countryArea} {"  ~  "}
        {countryArea > 10991 ? "big country" : "small country"}
      </p>
      <button onClick={handleBtn}>{Visited ? "Visited" : "Not visited"}</button>
    </div>
  );
};

export default Country;
