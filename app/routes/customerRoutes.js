const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

const {
  createCustomer,
  getCustomers
} = require("../controllers/customerController");

/**
 * @swagger
 * /api/customers:
 *   get:
 *     summary: Get all customers
 *     responses:
 *       200:
 *         description: Customer list
 */
router.get("/", auth, getCustomers);

/**
 * @swagger
 * /api/customers:
 *   post:
 *     summary: Create a customer
 *     responses:
 *       200:
 *         description: Customer created
 */
router.post("/", auth, createCustomer);

module.exports = router;
