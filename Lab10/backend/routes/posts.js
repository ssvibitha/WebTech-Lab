import { Router } from "express";
import mongoose from "mongoose";
import Post from "../models/Post.js";

const router = Router();
const allowedFields = ["title", "content", "image", "status"];

function validatePostData(body, partial = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Request body must be a JSON object." };
  }

  const data = {};
  const hasField = (field) =>
    Object.prototype.hasOwnProperty.call(body, field);

  if (!partial && (!hasField("title") || !hasField("content"))) {
    return { error: "Title and content are required." };
  }

  if (!allowedFields.some(hasField)) {
    return { error: "Provide at least one post field to update." };
  }

  if (hasField("title")) {
    if (typeof body.title !== "string" || !body.title.trim()) {
      return { error: "Title must be a non-empty string." };
    }
    if (body.title.trim().length > 150) {
      return { error: "Title must be 150 characters or fewer." };
    }
    data.title = body.title.trim();
  }

  if (hasField("content")) {
    if (typeof body.content !== "string" || !body.content.trim()) {
      return { error: "Content must be a non-empty string." };
    }
    data.content = body.content;
  }

  if (hasField("image")) {
    if (typeof body.image !== "string") {
      return { error: "Image must be a string." };
    }
    data.image = body.image;
  }

  if (hasField("status")) {
    if (!["draft", "published"].includes(body.status)) {
      return { error: "Status must be either 'draft' or 'published'." };
    }
    data.status = body.status;
  }

  return { data };
}

function validateId(id, res) {
  if (!mongoose.isObjectIdOrHexString(id)) {
    res.status(400).json({ message: "Invalid post ID." });
    return false;
  }
  return true;
}

router.get("/", async (_req, res) => {
  const posts = await Post.find().sort({ updatedAt: -1 });
  res.json(posts);
});

router.get("/:id", async (req, res) => {
  if (!validateId(req.params.id, res)) return;

  const post = await Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({ message: "Post not found." });
  }
  return res.json(post);
});

router.post("/", async (req, res) => {
  const { data, error } = validatePostData(req.body);
  if (error) {
    return res.status(400).json({ message: error });
  }

  const post = await Post.create(data);
  return res.status(201).json(post);
});

router.put("/:id", async (req, res) => {
  if (!validateId(req.params.id, res)) return;

  const { data, error } = validatePostData(req.body, true);
  if (error) {
    return res.status(400).json({ message: error });
  }

  const post = await Post.findByIdAndUpdate(req.params.id, data, {
    new: true,
    runValidators: true
  });
  if (!post) {
    return res.status(404).json({ message: "Post not found." });
  }
  return res.json(post);
});

router.delete("/:id", async (req, res) => {
  if (!validateId(req.params.id, res)) return;

  const post = await Post.findByIdAndDelete(req.params.id);
  if (!post) {
    return res.status(404).json({ message: "Post not found." });
  }
  return res.json({ message: "Post deleted successfully." });
});

export default router;
