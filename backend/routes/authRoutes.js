const router = require("express").Router();
const authController = require("../controllers/authController");
const auth = require("../middleware/authMiddleware");

router.post("/login", authController.login);
router.post("/register", authController.register);
router.get("/me", auth, authController.me);

module.exports = router;
