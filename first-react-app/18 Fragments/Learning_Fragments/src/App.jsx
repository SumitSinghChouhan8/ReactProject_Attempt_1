import "./App.css";
import ErrorMessage from "./components/ErrorMessage";
import FoodItems from "./components/FoodItems";
//import React from "react";

function App() {
  let foodItems = ["Dal", "Roti", "Green Vegetables", "Salad", "Milk", "Ghee"];
  return (
    <>
      <h1>Healthy Food</h1>
      <ErrorMessage items={foodItems}></ErrorMessage>
      <FoodItems items={foodItems}></FoodItems>
    </>
  );
}

export default App;
