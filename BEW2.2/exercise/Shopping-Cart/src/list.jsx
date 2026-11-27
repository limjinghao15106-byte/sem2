import App from "./App";

export default function list() {
  return (
    <ul className="list-group">
      {list.map((item, index) => (
        <App key={index} {...items} />
      ))}
    </ul>
  );
}
