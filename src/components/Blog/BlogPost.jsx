import { useParams, Link } from "react-router-dom";

export default function BlogPost({ posts }) {
  const { id } = useParams();
  const post = posts.find((p) => p.id.toString() === id);

  if (!post) {
    return (
      <div className="blog-container">
        Post not found. <Link to="/blog">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="blog-container">
      <h2>{post.title}</h2>
      <p>{post.body || post.snippet}</p>
      <Link to="/blog" className="back-link">← Back to Blog</Link>
    </div>
  );
}