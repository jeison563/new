const router = require("express").Router();
const controller = require("../controllers/movementController");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, controller.registerMovement);

module.exports = router;
