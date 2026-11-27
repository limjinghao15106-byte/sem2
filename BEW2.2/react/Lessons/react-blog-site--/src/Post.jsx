import Comment from "./Comments.jsx";
export default function Post({ title, author, content, comments }) {
  // console.log(props);
  return (
    <div>
      <h2>{title}</h2>
      <p>By {author}</p>
      <p>{content}</p>
      {comments.map((comments, index) => (
        <Comment key={index} text={comments} />
      ))}
    </div>
  );
}
