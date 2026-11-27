import { useState, useEffect } from "react";

const App = () => {
  const [count, setCount] = useState(0);

  //useEffect Dependency Array behaviours
  //No dependency array - Effect will run on every re-render , that mmneas no matter what useState variable is being updated , it will run .
  //Empty Dependency Array - Effect wil run ONLY on the first load of the component.
  //Dependency array with useState variable - effect will run when useState variable value changes ,
  // or respective setter function of the useState variable is called
  useEffect(() => {
    document.title = `You Clicked ${count} times.`;
  }, [count]);

  return (
    <div className="d-flex justify-content-center">
      <p>You clicked {count} times</p>
      <button
        className="btn btn-primary ml-3"
        onClick={() => setCount(count + 1)}
      >
        Click me
      </button>
    </div>
  );
};
export default App;
