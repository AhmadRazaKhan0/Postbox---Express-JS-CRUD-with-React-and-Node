import { Router } from "express";
import postsRouter from "./posts/index.mjs";

const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "Posting App API is running." });
});

router.use("/posts", postsRouter);

export default router;
