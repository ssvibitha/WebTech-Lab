import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getPosts } from "../api";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await getPosts();

        // Only show published posts on the homepage.
        const publishedPosts = Array.isArray(data)
          ? data.filter((post) => post.status === "published")
          : [];

        setPosts(publishedPosts);
      } catch (err) {
        setError(
          err.message || "Unable to load posts."
        );
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  if (loading) {
    return (
      <section className="home-page">
        <div className="page-loading">
          <p>Loading stories...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="home-page">
        <div className="empty-state">
          <div className="empty-icon">!</div>

          <h2>Something went wrong</h2>

          <p>{error}</p>

          <button
            type="button"
            className="button button-primary empty-create-button"
            onClick={() => window.location.reload()}
          >
            Try again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="home-page">
      <header className="home-heading">
        <p className="eyebrow">THE JOURNAL</p>

        <h1>Stories worth keeping.</h1>

        <p>
          A little collection of thoughts, memories,
          ideas and stories.
        </p>
      </header>

      {posts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">✦</div>

          <h2>No published posts yet.</h2>

          <p>
            Create your first blog post and share
            your story with the world.
          </p>

          <Link
            to="/create"
            className="button button-primary empty-create-button"
          >
            + Create your first blog
          </Link>
        </div>
      ) : (
        <div className="post-grid">
          {posts.map((post) => (
            <article
              className="scrapbook-card"
              key={post._id}
            >
              {post.image && (
                <Link
                  to={`/post/${post._id}`}
                  className="scrapbook-image-link"
                  aria-label={`Read ${post.title}`}
                >
                  <div className="scrapbook-image-wrap">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="scrapbook-image"
                    />
                  </div>
                </Link>
              )}

              <div className="scrapbook-content">
                <p className="scrapbook-date">
                  {post.createdAt
                    ? new Date(
                        post.createdAt
                      ).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                      })
                    : ""}
                </p>

                <h2>{post.title}</h2>

                <p className="scrapbook-excerpt">
                  {post.content &&
                  post.content.length > 150
                    ? `${post.content.slice(0, 150)}...`
                    : post.content}
                </p>

                <Link
                  to={`/post/${post._id}`}
                  className="scrapbook-read"
                >
                  Read story →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Home;
