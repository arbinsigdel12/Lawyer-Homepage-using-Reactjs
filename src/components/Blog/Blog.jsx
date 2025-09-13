import { Link } from "react-router-dom";

export default function Blog({ posts, editPost, deletePost }) {
  if (!posts || posts.length === 0) {
    return (
      <div className="blog-container">
        <h2>Latest Blog Posts</h2>
        <p>No posts available yet.</p>
      </div>
    );
  }

  return (
    <div className="blog-container">
      <h2>Latest Blog Posts</h2>
      <div className="posts">
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <h3>{post.title}</h3>
            <p>{post.snippet}</p>
            <div className="blog-actions">
              <Link to={`/blog/${post.id}`} className="read-more">
                Read More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
