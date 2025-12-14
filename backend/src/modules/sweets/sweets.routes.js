const express = require("express");
const controller = require("./sweets.controller");
const authMiddleware = require("../../middleware/auth.middleware");
const roleMiddleware = require("../../middleware/role.middleware");

const router = express.Router();

router.get("/search", authMiddleware, controller.search);

router.get("/", authMiddleware, controller.getAll);
router.post("/", authMiddleware, roleMiddleware("ADMIN"), controller.create);
router.put("/:id", authMiddleware, roleMiddleware("ADMIN"), controller.update);
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  controller.remove,
);

module.exports = router;
