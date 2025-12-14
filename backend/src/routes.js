const express = require("express");
const authRoutes = require("./modules/auth/auth.routes");
const authMiddleware = require("./middleware/auth.middleware");
const roleMiddleware = require("./middleware/role.middleware");
const sweetsRoutes = require("./modules/sweets/sweets.routes");
const inventoryRoutes = require("./modules/inventory/inventory.routes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/sweets", sweetsRoutes);
router.use("/sweets", inventoryRoutes);

router.get("/protected", authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

router.get("/", (req, res) => {
  res.json({ message: "API running" });
});

router.get(
  "/admin-only",
  authMiddleware,
  roleMiddleware("ADMIN"),
  (req, res) => {
    res.json({ message: "Welcome admin" });
  },
);

module.exports = router;
