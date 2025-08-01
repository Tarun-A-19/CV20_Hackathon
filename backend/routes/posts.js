const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const Post = require('../models/Post');
const User = require('../models/User');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;

// Configure Cloudinary with your credentials from the .env file
cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});

// Configure Multer to handle file uploads in memory
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// @route   POST api/posts
// @desc    Create a new post (now handles image uploads)
// @access  Private
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ msg: 'Post content cannot be empty.' });
  }

  try {
    let imageUrl = '';
    // If a file was uploaded, send it to Cloudinary
    if (req.file) {
      // Convert the file buffer to a data URI that Cloudinary can accept
      const b64 = Buffer.from(req.file.buffer).toString("base64");
      let dataURI = "data:" + req.file.mimetype + ";base64," + b64;
      
      // Upload the image to Cloudinary
      const result = await cloudinary.uploader.upload(dataURI, { folder: "ecolens_posts" });
      imageUrl = result.secure_url; // Get the secure URL of the uploaded image
    }

    const newPost = new Post({
      text: text,
      user: req.user.id,
      imageUrl: imageUrl, // Save the image URL to the database
    });

    const post = await newPost.save();
    // Populate user info before sending the new post back to the frontend
    const populatedPost = await Post.findById(post._id).populate('user', ['fullName']);
    res.json(populatedPost);
  } catch (err) {
    console.error("Post creation error:", err.message);
    res.status(500).send('Server Error');
  }
});

// --- Other routes (GET all posts, POST a comment) ---

// @route   GET api/posts
// @desc    Get all posts
// @access  Public
router.get('/', async (req, res) => {
    try {
        const posts = await Post.find().sort({ date: -1 }).populate('user', ['fullName']);
        res.json(posts);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/posts/comment/:id
// @desc    Comment on a post
// @access  Private
router.post('/comment/:id', authMiddleware, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        const user = await User.findById(req.user.id).select('-password');

        const newComment = {
            user: req.user.id,
            fullName: user.fullName,
            text: req.body.text,
        };

        post.comments.unshift(newComment);
        await post.save();
        res.json(post.comments);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
