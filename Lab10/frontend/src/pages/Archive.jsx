import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  deletePost,
  getPosts
} from "../api";

function Archive() {
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  async function loadPosts() {
    try {
      const data = await getPosts();

      setPosts(data);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPosts();
  }, []);

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Delete this blog permanently?"
    );

    if (!confirmed) return;

    try {
      await deletePost(id);

      alert("Blog deleted successfully.");

      setPosts((current) =>
        current.filter((post) => post._id !== id)
      );
    } catch (error) {
      alert(error.message);
    }
  }

  const filteredPosts =
    filter === "all"
      ? posts
      : posts.filter(
          (post) => post.status === filter
        );

  return (
    <section>
      <div className="page-header">
        <div>
          <p className="eyebrow">MY BLOGS</p>

          <h1>Your blogs</h1>

          <p className="page-description">
            Manage your drafts and published posts.
          </p>
        </div>

        <Link
          to="/create"
          className="button button-black"
        >
          + Create post
        </Link>
      </div>

      <div className="filter-bar">
        <button
          className={
            filter === "all"
              ? "filter active"
              : "filter"
          }
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button
          className={
            filter === "published"
              ? "filter active"
              : "filter"
          }
          onClick={() => setFilter("published")}
        >
          Published
        </button>

        <button
          className={
            filter === "draft"
              ? "filter active"
              : "filter"
          }
          onClick={() => setFilter("draft")}
        >
          Drafts
        </button>
      </div>

      {loading ? (
        <div className="empty-state">
          Loading your blogs...
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="empty-state">
          <h2>No blogs found.</h2>

          <p>
            Create a blog and it will appear here.
          </p>
        </div>
      ) : (
        <div className="archive-list">
          {filteredPosts.map((post) => (
            <article
              className="archive-item"
              key={post._id}
            >
              {post.image && (
                <img
                  src={post.image}
                  alt=""
                  className="archive-image"
                />
              )}

              <div className="archive-info">
                <div>
                  <span
                    className={`status ${
                      post.status === "published"
                        ? "status-published"
                        : "status-draft"
                    }`}
                  >
                    {post.status}
                  </span>
                </div>

                <h2>{post.title}</h2>

                <p>
                  {post.content.length > 120
                    ? `${post.content.substring(
                        0,
                        120
                      )}...`
                    : post.content}
                </p>

                <small>
                  Updated{" "}
                  {new Date(
                    post.updatedAt
                  ).toLocaleDateString()}
                </small>
              </div>

              <div className="archive-actions">
                <Link
                  to={`/post/${post._id}`}
                  className="button button-outline"
                >
                  View
                </Link>

                <Link
                  to={`/edit/${post._id}`}
                  className="button button-outline"
                >
                  Edit
                </Link>

                <button
                  className="button button-danger"
                  onClick={() =>
                    handleDelete(post._id)
                  }
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Archive;
