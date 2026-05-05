const router = require("express").Router();
const userController = require("../controllers/userController");
const multer = require("multer");
const auth = require("../middleware/authMiddleware");

const upload = multer({ dest: "uploads/" });

router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUser);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);

router.post(
  "/upload-profile",
  upload.single("image"),
  userController.uploadProfile
);

module.exports = router;