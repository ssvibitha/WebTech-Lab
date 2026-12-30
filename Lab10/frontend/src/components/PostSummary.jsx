import { Link } from "react-router-dom";

function PostSummary({ post }) {
  return (
    <article className="post-card">
      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          className="post-thumbnail"
        />
      )}

      <div className="post-card-content">
        <div className="post-card-top">
          <span
            className={`status ${
              post.status === "published"
                ? "status-published"
                : "status-draft"
            }`}
          >
            {post.status}
          </span>

          <span className="post-date">
            {new Date(post.updatedAt).toLocaleDateString()}
          </span>
        </div>

        <h2>{post.title}</h2>

        <p>
          {post.content.length > 150
            ? `${post.content.substring(0, 150)}...`
            : post.content}
        </p>

        <Link
          className="read-link"
          to={`/post/${post._id}`}
        >
          Read post →
        </Link>
      </div>
    </article>
  );
}

export default PostSummary;
