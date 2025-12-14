const express = require("express");
const inventoryService = require("./inventory.service");
const authMiddleware = require("../../middleware/auth.middleware");
const roleMiddleware = require("../../middleware/role.middleware");

const router = express.Router();

// purchase sweet (USER)
router.post("/:id/purchase", authMiddleware, async (req, res) => {
  try {
    const result = await inventoryService.purchase(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// restock sweet (ADMIN)
router.post(
  "/:id/restock",
  authMiddleware,
  roleMiddleware("ADMIN"),
  async (req, res) => {
    try {
      const result = await inventoryService.restock(
        req.params.id,
        req.body.quantity,
      );
      res.json(result);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
);

module.exports = router;
