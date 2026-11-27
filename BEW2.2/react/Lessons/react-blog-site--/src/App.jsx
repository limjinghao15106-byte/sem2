import Postlist from "../Post-list.jsx";
import "./App.css";
import Header from "./Header.jsx";
import Post from "./Post.jsx";
function App() {
  const postprops = [
    {
      title: "My first Blog Post",
      author: "John doe",
      content: "This is my first Blog Post!",
      comments: ["Great post", "thanks for sharing.", "You are the best"],
    },
    {
      title: "My second Blog Post",
      author: "Jane doe",
      content: "This is my second Blog Post!",
      comments: ["Excellent post!", "Keep it up!", "You are amazing"],
    },
  ];

  return (
    <div className="App">
      <Header />
      <Postlist {...postprops} />
    </div>
  );
}

export default App;
