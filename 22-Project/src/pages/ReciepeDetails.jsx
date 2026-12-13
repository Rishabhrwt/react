import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const ReciepeDetails = () => {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    const getMeal = async () => {
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
      );
      console.log(res.data);
      setMeal(res.data.meals[0]);
    };
    getMeal();
  }, [id]);

  if (!meal) return <p>Loading...</p>;
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal["strIngredient" + i];
    const measure = meal["strMeasure" + i];
    if (name && name.trim() !== "") {
      ingredients.push({ name, measure });
    }
  }

  return (
    <div className="mt-10 px-6  flex flex-col gap-5">
      <Link to='/' className="bg-orange-500 hover:bg-orange-600 text-white w-fit px-2 py-2 rounded-2xl hover:underline text-lg font-medium ">Back to Recipes</Link>
      <div className="flex gap-10">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="rounded-2xl h-100 object-cover shadow-lg"
        />
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-medium">{meal.strMeal}</h1>
          <p className="font-medium ">
            {meal.strCategory} | {meal.strArea}
          </p>
          <h2 className="text-lg font-medium">Ingredients</h2>
          <ul className="grid grid-cols-2 gap-x-8 bg-orange-100 rounded-2xl p-4">
            {ingredients.map((item, index) => (
              <li key={index} className="border-b border-gray-400 py-2">
                {item.measure} {item.name}
              </li>
            ))}
          </ul>
          
        </div>
      </div>
      <h2 className="text-xl font-medium">Instructions</h2>
      <p>{meal.strInstructions}</p>
    </div>
  );
};

export default ReciepeDetails;
