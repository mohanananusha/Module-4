const express = require("express");
const router = express.Router();

/**
 * @swagger
 * /api/cases:
 *   post:
 *     summary: Create a support case
 *     responses:
 *       200:
 *         description: Case created
 */
router.post("/", (req, res) => {
  res.send("Case created");
});

module.exports = router;
