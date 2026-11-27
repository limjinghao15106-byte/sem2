import { useState } from "react";
import "./App.css";

const items = [
  { id: 1, name: "T-shirt", price: 20, onSale: true },
  { id: 2, name: "Jeans", price: 50, onSale: false },
  { id: 3, name: "Socks", price: 5, onSale: true },
  { id: 4, name: "Hat", price: 15, onSale: false },
  { id: 5, name: "Shoes", price: 65, onSale: true },
];

function App() {
  const [CartFilter, SetCartFilter] = useState(false);
  const displayeditem = CartFilter
    ? items.filter((item) => item.onSale)
    : items;

  return (
    <div>
      <h2>Shopping Cart</h2>
      <button onClick={() => CartFilter}>
        {SetCartFilter ? "Show All Item" : "Show Onsale Items"}
      </button>
    </div>
  );
}
export default App;
