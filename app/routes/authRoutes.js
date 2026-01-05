const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     responses:
 *       200:
 *         description: User registered
 */
router.post("/register", register);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: User login
 *     responses:
 *       200:
 *         description: JWT token returned
 */
router.post("/login", login);

module.exports = router;
