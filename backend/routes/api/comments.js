/**
 * @module routes/api/comments
 * @description Express router for handling comment-related API endpoints.
 */

 /**
    * GET /post/:postId
    * @summary Get all comments for a specific post.
    * @param {string} req.params.postId - The ID of the post to fetch comments for.
    * @returns {Array<Object>} 200 - An array of comment objects with populated author usernames.
    * @returns {Object} 500 - Error message if fetching comments fails.
    */

 /**
    * GET /
    * @summary Get all comments.
    * @returns {Array<Object>} 200 - An array of all comment objects.
    * @returns {Object} 500 - Error message if fetching comments fails.
    */

 /**
    * POST /
    * @summary Create a new comment.
    * @param {string} req.body.content - The content of the comment.
    * @param {string} req.body.author - The ID of the author of the comment.
    * @param {string} req.body.post - The ID of the post the comment belongs to.
    * @returns {Object} 201 - The created comment object.
    * @returns {Object} 400 - Error message if required fields are missing.
    * @returns {Object} 500 - Error message if creating the comment fails.
    */

 /**
    * DELETE /:id
    * @summary Delete a comment by its ID.
    * @param {string} req.params.id - The ID of the comment to delete.
    * @returns {Object} 200 - Success message if the comment is deleted.
    * @returns {Object} 404 - Error message if the comment is not found.
    * @returns {Object} 500 - Error message if deleting the comment fails.
    */
const router = require("express").Router();
const mongoose = require("mongoose");
const Comment = mongoose.model("Comment");

module.exports = router;

// Hey github copilot, write a route to get all comments for a specific post
router.get("/post/:postId", async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId }).populate("author", "username");
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch comments" });
  }
});

router.get("/", async (req, res) => {
  try {
    const comments = await Comment.find().then((comments) =>
      comments.map((comment) => comment.toJSON())
    );
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch comments" });
  }
});

// Hey github copilot, write a route to create a new comment
router.post("/", async (req, res) => {
  const { content, author, post } = req.body;
  if (!content || !author || !post) {
    return res.status(400).json({ error: "Content, author, and post are required" });
  }
try {
    const newComment = new Comment({ content, author, post });
    await newComment.save();
    res.status(201).json(newComment.toJSON());
} catch (err) {
    res.status(500).json({ error: "Failed to create comment" });
}
});

//add another endpoint to delete a comment by id
router.delete("/:id", async (req, res) => {
  try {
    const deletedComment = await Comment.findByIdAndDelete(req.params.id);
    if (!deletedComment) {
      return res.status(404).json({ error: "Comment not found" });
    }
    res.json({ message: "Comment deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete comment" });
  }
});