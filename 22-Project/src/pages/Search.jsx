import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Search = () => {
  const [query, setquery] = useState("");
  const [meals, setmeals] = useState([]);

  const recipe = async () => {
    const res = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`,
    );
    console.log(res.data);
    setmeals(res.data.meals || []);
  };

  return (
    <div className="h-screen bg-orange-50">
      <h1 className="text-4xl text-center font-bold pt-10">
        Find Your Next Meal
      </h1>
      <form
        className="flex gap-2 items-center max-w-xl mx-auto mt-5"
        onSubmit={(e) => {
          e.preventDefault();
          recipe();
        }}
      >
        <input
          value={query}
          onChange={(e) => {
            setquery(e.target.value);
          }}
          className="border-gray-300 border rounded-full px-5 py-3 shadow w-full"
          placeholder="Search for a recipe, e.g. chicken, cake..."
          type="text"
        />
        <button
          type="submit"
          className="rounded-full bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 w-50 active:scale-95 cursor-pointer"
        >
          Search Reciepe
        </button>
      </form>
      <div className="grid grid-cols-5 gap-6 mt-10 px-6">
        {meals.map(function (props, idx) {
          return (
            <Link
              key={props.idMeal}
              to={`/recipe/${props.idMeal}`}
              className="group flex flex-col bg-white rounded-xl shadow-md hover:shadow-xl p-3 transition"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={props.strMealThumb}
                  alt={props.strMeal}
                  className="rounded-xl"
                />
              </div>
              <h3 className="text-xl text-center font-semibold mt-2 group-hover:text-orange-500 transition">{props.strMeal}</h3>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Search;
