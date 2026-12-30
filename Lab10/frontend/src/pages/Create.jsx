import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  createPost,
  getPost,
  updatePost
} from "../api";

import Alert from "../components/Alert";

const initialForm = {
  title: "",
  content: "",
  image: "",
  status: "draft"
};

function Create() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [loadingPost, setLoadingPost] = useState(Boolean(id));

  const [alert, setAlert] = useState({
    message: "",
    type: "success"
  });

  useEffect(() => {
    if (!id) {
      setLoadingPost(false);
      return;
    }

    async function loadPost() {
      try {
        const post = await getPost(id);

        setForm({
          title: post.title || "",
          content: post.content || "",
          image: post.image || "",
          status: post.status || "draft"
        });
      } catch (error) {
        setAlert({
          message: error.message,
          type: "error"
        });
      } finally {
        setLoadingPost(false);
      }
    }

    loadPost();
  }, [id]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value
    }));
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setAlert({
        message: "Please select a valid image file.",
        type: "error"
      });

      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setAlert({
        message: "Please choose an image smaller than 5MB.",
        type: "error"
      });

      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setForm((current) => ({
        ...current,
        image: reader.result
      }));
    };

    reader.onerror = () => {
      setAlert({
        message: "Unable to read the selected image.",
        type: "error"
      });
    };

    reader.readAsDataURL(file);
  }

  function removeImage() {
    setForm((current) => ({
      ...current,
      image: ""
    }));
  }

  async function handleSubmit(status) {
    if (!form.title.trim()) {
      setAlert({
        message: "Please enter a title.",
        type: "error"
      });

      return;
    }

    if (!form.content.trim()) {
      setAlert({
        message: "Please write some content.",
        type: "error"
      });

      return;
    }

    setLoading(true);

    const postData = {
      title: form.title.trim(),
      content: form.content,
      image: form.image,
      status
    };

    try {
      if (id) {
        await updatePost(id, postData);
      } else {
        await createPost(postData);
      }

      if (status === "published") {
        setAlert({
          message: "Blog published successfully!",
          type: "success"
        });
      } else {
        setAlert({
          message: "Draft saved successfully!",
          type: "success"
        });
      }

      /*
       * Give the user a moment to see the
       * success message before navigating.
       */
      setTimeout(() => {
        navigate("/archive");
      }, 700);
    } catch (error) {
      setAlert({
        message: error.message,
        type: "error"
      });

      setLoading(false);
    }
  }

  if (loadingPost) {
    return (
      <section className="empty-state">
        Loading blog...
      </section>
    );
  }

  return (
    <section className="editor-page">
      <Alert
        message={alert.message}
        type={alert.type}
        onClose={() =>
          setAlert({
            message: "",
            type: "success"
          })
        }
      />

      <div className="page-header">
        <div>
          <p className="eyebrow">
            {id ? "EDIT BLOG" : "NEW BLOG"}
          </p>

          <h1>
            {id
              ? "Edit your blog"
              : "Create a new blog"}
          </h1>

          <p className="page-description">
            Write your story, save it as a draft,
            or publish it when you're ready.
          </p>
        </div>

        <span className="editor-status">
          {form.status === "published"
            ? "Published"
            : "Draft"}
        </span>
      </div>

      <div className="editor">
        <div className="form-group">
          <label htmlFor="title">
            Title
          </label>

          <input
            id="title"
            name="title"
            type="text"
            placeholder="Give your blog a title"
            value={form.title}
            onChange={handleChange}
            maxLength={150}
          />

          <small>
            {form.title.length}/150 characters
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="image">
            Cover image
          </label>

          <input
            id="image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />

          <small>
            JPG, PNG, GIF or WebP. Maximum 5MB.
          </small>
        </div>

        {form.image && (
          <div className="image-preview-wrapper">
            <img
              src={form.image}
              alt="Blog cover preview"
              className="image-preview"
            />

            <button
              type="button"
              className="text-button"
              onClick={removeImage}
            >
              Remove image
            </button>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="content">
            Content
          </label>

          <textarea
            id="content"
            name="content"
            placeholder="Start writing your blog..."
            value={form.content}
            onChange={handleChange}
            rows={18}
          />

          <small>
            {form.content.length} characters
          </small>
        </div>

        <div className="editor-actions">
          <button
            type="button"
            className="button button-outline"
            disabled={loading}
            onClick={() => handleSubmit("draft")}
          >
            {loading ? "Saving..." : "Save draft"}
          </button>

          <button
            type="button"
            className="button button-black"
            disabled={loading}
            onClick={() => handleSubmit("published")}
          >
            {loading ? "Saving..." : "Publish"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Create;