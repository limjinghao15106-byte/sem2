import Post from "./src/Post";

export default function Postlist({ post }) {
  return (
    <div>
      {post.map((post, index) => (
        <Post key={index} {...post} />
      ))}
    </div>
  );
}
