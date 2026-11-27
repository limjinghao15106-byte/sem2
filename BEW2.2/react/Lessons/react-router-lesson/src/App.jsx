import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import About from "./pages/About";
import BlogPost from "./pages/BlogPost";
import Comments from "./components/Comments";
/* <BrowserRouter>: This is a React component provided by React Router that keeps your UI in sync with the URL.

<Routes>: This is a container for <Route> elements. It helps to define the different "pages" of your application based on the current URL.

<Route>: This component renders the specified UI when the current location matches the route's path. */

const App = () => {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />}>
          | <Route path="comments" element={<Comments />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
