import { Link } from "react-router";

function Blog() {
  const posts = [
    { id: 1, title: "First Post" },
    { id: 2, title: "Second Post" },
    { id: 3, title: "Third Post" },
  ];
  return (
    <div>
      <h1>Blog Page</h1>
      {posts.map((posts) => (
        <p key={posts.id}>
          <Link to={`./${posts.id}`}>{posts.title}</Link>
        </p>
      ))}
    </div>
  );
}
export default Blog;
