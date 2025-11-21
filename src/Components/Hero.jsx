import React, { useState } from "react";

import HeroImage from "../img/hero-img.png";



// STATIC COUNTRY LIST (fully working autocomplete)
const countryList = [
  "Afghanistan","Albania","Algeria","Andorra","Angola","Argentina","Armenia","Australia","Austria",
  "Azerbaijan","Bahamas","Bahrain","Bangladesh","Belarus","Belgium","Belize","Benin","Bhutan",
  "Bolivia","Bosnia","Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cambodia",
  "Cameroon","Canada","Chad","Chile","China","Colombia","Comoros","Costa Rica","Croatia","Cuba",
  "Cyprus","Czech Republic","Denmark","Djibouti","Dominican Republic","Ecuador","Egypt","El Salvador",
  "Estonia","Ethiopia","Fiji","Finland","France","Gabon","Gambia","Georgia","Germany","Ghana","Greece",
  "Guatemala","Guinea","Guyana","Haiti","Honduras","Hungary","Iceland","India","Indonesia","Iran","Iraq",
  "Ireland","Israel","Italy","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kiribati","Kuwait",
  "Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Lithuania","Luxembourg",
  "Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Mauritania","Mauritius","Mexico",
  "Moldova","Monaco","Mongolia","Montenegro","Morocco","Mozambique","Myanmar","Namibia","Nepal",
  "Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Korea","Norway","Oman","Pakistan",
  "Panama","Paraguay","Peru","Philippines","Poland","Portugal","Qatar","Romania","Russia","Rwanda",
  "Saudi Arabia","Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia",
  "Somalia","South Africa","South Korea","Spain","Sri Lanka","Sudan","Suriname","Sweden","Switzerland",
  "Syria","Taiwan","Tajikistan","Tanzania","Thailand","Togo","Tonga","Tunisia","Turkey","Turkmenistan",
  "Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan",
  "Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"
];

const HeroSection = () => {
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [citySuggestions, setCitySuggestions] = useState([]);
  const [country, setCountry] = useState("");
  const [countrySuggestions, setCountrySuggestions] = useState([]);

  /* ------------ City / State Auto Suggest (NOMINATIM) ------------ */
  const searchCity = async (value) => {
    setCity(value);
    if (value.length < 2) { setCitySuggestions([]); return; }

    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&q=${value}`);
    const data = await res.json();

    const filtered = data.filter(
      (item) => item?.address?.city || item?.address?.state || item?.type === "city" || item?.type === "state"
    );

    setCitySuggestions(filtered);
  };

  const selectCity = (name) => {
    setCity(name);
    setCitySuggestions([]);
  };

  /* ------------ Country Suggest (Static List) ------------ */
  const searchCountry = (value) => {
    setCountry(value);
    if (value.length < 1) { setCountrySuggestions([]); return; }

    const filtered = countryList.filter((c) => c.toLowerCase().includes(value.toLowerCase()));
    setCountrySuggestions(filtered);
  };

  const selectCountry = (name) => {
    setCountry(name);
    setCountrySuggestions([]);
  };

  return (
    <section className="w-full bg-gradient-to-r from-pink-100 via-red-50 to-yellow-100 py-20 px-4 md:px-10 lg:px-20">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-black">
            <span className="text-red-600">Search Your</span> <br />
            Favorite Listings
          </h1>
          <p className="text-gray-600 max-w-md">
            Listify helps you explore everything happening around you.
          </p>

          <div className="grid grid-cols-3 gap-4 max-w-lg">
            <div className="bg-white shadow-md rounded-xl p-4 text-center">
              <h3 className="text-3xl font-bold">8k+</h3>
              <p className="text-gray-600 text-sm">New Listings</p>
            </div>
            <div className="bg-white shadow-md rounded-xl p-4 text-center">
              <h3 className="text-3xl font-bold">9k+</h3>
              <p className="text-gray-600 text-sm">Cities</p>
            </div>
            <div className="bg-white shadow-md rounded-xl p-4 text-center">
              <h3 className="text-3xl font-bold">5k+</h3>
              <p className="text-gray-600 text-sm">Countries</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center lg:justify-end relative">
          <img
            src={HeroImage}
            alt="Hero"
            className="w-full max-w-md rounded-3xl"
          />
        </div>
      </div>

      {/* ---- Search Box (Category / City-State / Country) ---- */}
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-3xl p-6 mt-16 grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* CATEGORY */}
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 w-full focus:outline-none"
        />

        {/* CITY / STATE */}
        <div className="relative">
          <input
            type="text"
            placeholder="City or State"
            value={city}
            onChange={(e) => searchCity(e.target.value)}
            className="border border-gray-300 rounded-xl px-4 py-3 w-full focus:outline-none"
          />
          {citySuggestions.length > 0 && (
            <ul className="absolute z-50 bg-white border border-gray-300 rounded-xl mt-1 w-full max-h-56 overflow-y-auto shadow-lg">
              {citySuggestions.map((item) => (
                <li
                  key={item.place_id}
                  onClick={() => selectCity(item.display_name)}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                >
                  {item.display_name}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* COUNTRY */}
        <div className="relative">
          <input
            type="text"
            placeholder="Country"
            value={country}
            onChange={(e) => searchCountry(e.target.value)}
            className="border border-gray-300 rounded-xl px-4 py-3 w-full focus:outline-none"
          />
          {countrySuggestions.length > 0 && (
            <ul className="absolute z-50 bg-white border border-gray-300 rounded-xl mt-1 w-full max-h-56 overflow-y-auto shadow-lg">
              {countrySuggestions.map((name, i) => (
                <li
                  key={i}
                  onClick={() => selectCountry(name)}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                >
                  {name}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* BUTTON */}
        <button className="bg-red-600 text-white rounded-xl py-3 font-medium w-full">
          Search
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
