import { useState } from "react";

export default function Calculator() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState(0);

  const addButtonClick = (e) => {
    e.preventDefault();
    setCount(count + Number(inputValue)); // if only inputvalue it will think u add the number as string
  };
  const minusButtoClick = (e) => {
    e.preventDefault();
    setCount(count - Number(inputValue)); // if only inputvalue it will think u add the number as string
  };
  const multiplyButtoClick = (e) => {
    e.preventDefault();
    setCount(count * Number(inputValue)); // if only inputvalue it will think u add the number as string
  };
  const divideButtoClick = (e) => {
    e.preventDefault();
    setCount(count / Number(inputValue)); // if only inputvalue it will think u add the number as string
  };

  return (
    <div>
      <h2>Addition Calculator</h2>
      <p> Current value is {count}</p>
      <input
        type="number"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      ></input>
      <br />
      <button>Add (+)</button>
      {/* Based on what we already have , create a substract multiply , and divide button */}
    </div>
  );
}
