import React from "react";

const Country = ({ country }) => {
  console.log(country.flags.flags.png);
  const countryName = country.name.common;
  const countryArea = country.area.area;
  const countryFlag = country.flags.flags.png;
  return (
    <div className="card">
      <img src={countryFlag} alt="" />
      <p>Name: {countryName}</p>
      <p>
        Area: {countryArea} { '  ~  ' }
        {countryArea > 10991 ? "big country" : "small country"}
      </p>
      <button>Visited</button>
    </div>
  );
};

export default Country;
