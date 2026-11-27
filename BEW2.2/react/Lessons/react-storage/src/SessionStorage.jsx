import React from "react";
const fruitsArray = ["Apple", "Banana", "Watermelon"];

const LocalStorageExample = () => {
  // Set item in local storage
  localStorage.setItem("isMalaysian", true); //String
  localStorage.setItem("age", 18); //String
  localStorage.setItem("username", "JohnDoe");
  localStorage.setItem("fruits", JSON.stringify(fruitsArray));

  // Try to get a non-existent item
  const nonExistentItem = localStorage.getItem("nonExistentKey");

  localStorage.removeItem("username"); //Remove from localStorage

  localStorage.clear;

  // Get item from local storage
  const username = localStorage.getItem("username");
  const age = localStorage.getItem("age");
  const isMalaysian = localStorage.getItem("isMalaysian");
  const theFruitsArray = localStorage.getItem("fruits");
  const convertedIntoArrayFruits = JSON.parse(theFruitsArray);

  console.log(convertedIntoArrayFruits);
  console.log(theFruitsArray);

  return (
    <div>
      <p>Username: {username}</p>
      <p>Age: {age}</p>
      <p>Malaysian: {isMalaysian}</p>
      <p>Non Existent Item: {typeof { nonExistentItem }}</p>
    </div>
  );
};

console.log(age + 30);
console.log(typeof isMalaysian);
return (
  <div>
    <ul>
      {convertedIntoArrayFruits.map((fruits, index) => (
        <li key={index}>{fruits}</li>
      ))}
    </ul>
  </div>
);
export default LocalStorageExample;
