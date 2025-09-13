import { useState } from "react";
import "./AdminBlog.css";

export default function AdminBlog({ posts, setPosts }) {
  const [formData, setFormData] = useState({ id: null, title: "", body: "" });
  const [isEditing, setIsEditing] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add new post
  const handleAdd = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.body) return alert("Fill all fields!");
    const newPost = {
      id: Date.now(),
      title: formData.title,
      body: formData.body,
    };
    setPosts([newPost, ...posts]);
    setFormData({ id: null, title: "", body: "" });
  };

  // Edit existing post
  const handleEdit = (post) => {
    setFormData(post);
    setIsEditing(true);
  };

  // Save edited post
  const handleSave = (e) => {
    e.preventDefault();
    setPosts(
      posts.map((p) => (p.id === formData.id ? { ...p, title: formData.title, body: formData.body } : p))
    );
    setIsEditing(false);
    setFormData({ id: null, title: "", body: "" });
  };

  // Delete post
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      setPosts(posts.filter((p) => p.id !== id));
    }
  };

  return (
    <section className="admin-blog">
      <h2>Admin Blog Panel</h2>

      <form onSubmit={isEditing ? handleSave : handleAdd} className="admin-form">
        <input
          type="text"
          name="title"
          placeholder="Post Title"
          value={formData.title}
          onChange={handleChange}
        />
        <textarea
          name="body"
          placeholder="Post Content"
          value={formData.body}
          onChange={handleChange}
        ></textarea>
        <button type="submit">{isEditing ? "Save Post" : "Add Post"}</button>
      </form>

      <div className="post-list">
        {posts.length === 0 && <p>No posts yet.</p>}
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <div className="actions">
              <button onClick={() => handleEdit(post)}>Edit</button>
              <button onClick={() => handleDelete(post.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
