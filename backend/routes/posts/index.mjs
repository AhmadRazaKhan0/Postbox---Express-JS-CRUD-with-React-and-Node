import { Router } from "express";
import { randomUUID } from "crypto";
import { readPosts, writePosts } from "../../data/db.mjs";

const router = Router();

// GET /api/posts - list every post, newest first
router.get("/", async (req, res) => {
  const posts = await readPosts();
  const sorted = [...posts].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  res.status(200).json({ success: true, data: sorted });
});

// GET /api/posts/:id - fetch a single post
router.get("/:id", async (req, res) => {
  const posts = await readPosts();
  const post = posts.find((p) => p.id === req.params.id);

  if (!post) {
    return res
      .status(404)
      .json({ success: false, message: "Post not found." });
  }

  res.status(200).json({ success: true, data: post });
});

// POST /api/posts - create a new post
router.post("/", async (req, res) => {
  const { title, content } = req.body;

  if (!title?.trim() || !content?.trim()) {
    return res.status(400).json({
      success: false,
      message: "Title and content are both required.",
    });
  }

  const posts = await readPosts();
  const now = new Date().toISOString();

  const newPost = {
    id: randomUUID(),
    title: title.trim(),
    content: content.trim(),
    createdAt: now,
    updatedAt: now,
  };

  posts.push(newPost);
  await writePosts(posts);

  res.status(201).json({ success: true, data: newPost });
});

// PUT /api/posts/:id - update an existing post
router.put("/:id", async (req, res) => {
  const { title, content } = req.body;

  if (!title?.trim() || !content?.trim()) {
    return res.status(400).json({
      success: false,
      message: "Title and content are both required.",
    });
  }

  const posts = await readPosts();
  const index = posts.findIndex((p) => p.id === req.params.id);

  if (index === -1) {
    return res
      .status(404)
      .json({ success: false, message: "Post not found." });
  }

  posts[index] = {
    ...posts[index],
    title: title.trim(),
    content: content.trim(),
    updatedAt: new Date().toISOString(),
  };

  await writePosts(posts);

  res.status(200).json({ success: true, data: posts[index] });
});

// DELETE /api/posts/:id - remove a post
router.delete("/:id", async (req, res) => {
  const posts = await readPosts();
  const index = posts.findIndex((p) => p.id === req.params.id);

  if (index === -1) {
    return res
      .status(404)
      .json({ success: false, message: "Post not found." });
  }

  const [deleted] = posts.splice(index, 1);
  await writePosts(posts);

  res.status(200).json({ success: true, data: deleted });
});

export default router;
