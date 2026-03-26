import React, { use } from "react";
import Country from "../Country/Country";

const Countries = ({ countriesApi }) => {
  //   console.log(countriesApi);
  const countries = use(countriesApi);
  //   console.log(countries)
  const countriesNames = countries.countries;
  console.log(countriesNames);
  return (
    <div>
      <h3>All Countries : {countriesNames.length} </h3>
      <div className="stylecountry">
        {countriesNames.map((country) => (
          <Country key={country.cca3.cca3} country={country}></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
