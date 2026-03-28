import React, { use, useState } from "react";
import Country from "../Country/Country";

const Countries = ({ countriesApi }) => {
  //   console.log(countriesApi);
  const countries = use(countriesApi);
  //   console.log(countries)
  const countriesNames = countries.countries;
  // console.log(countriesNames);

  const [visitedCountries, setVisitedCountries] = useState([]);
  const handleVisittedCountries = (country) => {
    // console.log("visited countries count clicked ", country);
    const newVisitedCountries = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountries);
  };

  return (
    <div>
      <div className="display-flex">
        <h3>All Countries : {countriesNames.length} </h3>
        <h3>Visitted Countries : {visitedCountries.length}</h3>
        <ol>
          {visitedCountries.map((country) => (
            <li key={country.cca3.cca3}>{country.name.common}</li>
          ))}
        </ol>
      </div>
      <div className="stylecountry">
        {countriesNames.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handleVisittedCountries={handleVisittedCountries}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
