const express = require('express');
const router = express.Router();
const { createUser, loginUser } = require('../controllers/auth.controller')
const auth = require('../middleware/auth.middleware')

// Public routes
router.post('signup', createUser)
router.post('login', loginUser)

// Protected route example
router.get('/protected', auth, (req, res) => {
    res.status(200).json({ message: "This is a protected route", user: req.user})
})

module.exports = router;