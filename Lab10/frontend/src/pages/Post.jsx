import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { deletePost, getPost } from "../api";

function Post() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function loadPost() {
      try {
        const data = await getPost(id);

        setPost(data);
      } catch (err) {
        setError(
          err.message || "Unable to load this post."
        );
      } finally {
        setLoading(false);
      }
    }

    loadPost();
  }, [id]);

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmed) {
      return;
    }

    setDeleting(true);

    try {
      await deletePost(id);

      navigate("/archive");
    } catch (err) {
      setError(
        err.message || "Unable to delete this post."
      );

      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <section className="single-post">
        <div className="page-loading">
          <p>Opening story...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="single-post">
        <div className="empty-state">
          <div className="empty-icon">!</div>

          <h2>We couldn't find that story.</h2>

          <p>{error}</p>

          <Link
            to="/"
            className="button button-primary empty-create-button"
          >
            ← Back home
          </Link>
        </div>
      </section>
    );
  }

  if (!post) {
    return (
      <section className="single-post">
        <div className="empty-state">
          <h2>Story not found.</h2>

          <Link
            to="/"
            className="button button-primary empty-create-button"
          >
            ← Back home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className="scrapbook-post">
      <div className="scrapbook-post-top">
        <Link
          to="/"
          className="back-link"
        >
          ← Back to stories
        </Link>

        <div className="post-actions">
          <Link
            to={`/edit/${post._id}`}
            className="edit-link"
          >
            Edit
          </Link>

          <button
            type="button"
            className="delete-link"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>

      <header className="scrapbook-post-header">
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

        <h1>{post.title}</h1>
      </header>

      {post.image && (
        <div className="scrapbook-post-image-wrap">
          <img
            src={post.image}
            alt={post.title}
            className="scrapbook-post-image"
          />
        </div>
      )}

      <div className="scrapbook-post-body">
        {post.content
          .split("\n")
          .map((paragraph, index) => {
            const trimmedParagraph =
              paragraph.trim();

            if (!trimmedParagraph) {
              return (
                <div
                  key={index}
                  className="post-space"
                />
              );
            }

            return (
              <p key={index}>
                {trimmedParagraph}
              </p>
            );
          })}
      </div>

      <div className="scrapbook-post-footer">
        <Link
          to="/"
          className="back-link"
        >
          ← Back to stories
        </Link>
      </div>
    </article>
  );
}

export default Post;
