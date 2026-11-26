import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countrys, setCountrys] = useState([]);

  useEffect(() => {
     fetch("https://xcountries-backend.labs.crio.do/all")
      .then((res) => res.json())
      .then((data) => setCountrys(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <>
      <div className="App">
        {countrys?.map((country) => (
          <div className="country_card" key={country.abbr}>
            <img src={country.flag} alt={country.flag} />
            <span>{country.name}</span>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
