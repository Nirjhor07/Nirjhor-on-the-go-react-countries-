import { Suspense } from "react";
import "./App.css";
import Countries from "./Countries/Countries";

//fetching the countries datas from api taken from jhankar vhai
const countriesPromise = async () => {
  const res = await fetch("https://openapi.programming-hero.com/api/all");
  return res.json();
};

function App() {
  const countriesApi = countriesPromise();
  return (
    <>
     
     <Suspense fallback={<p>Message is loading....</p>}>
     <Countries countriesApi={countriesApi}></Countries>
     </Suspense>
    </>
  );
}

export default App;
