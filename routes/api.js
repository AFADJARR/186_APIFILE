const express = require("express");
const router = express.Router();
const penulisController = require("../controllers/penulisController");
const komikController = require("../controllers/komikController");
const genreController = require("../controllers/genreController");
const authMiddleware = require("../middleware/authMiddleware");
const uploadMiddleware = require("../middleware/uploadMiddleware");

router.post("/register", penulisController.register);
router.post("/login", penulisController.login);

router.get("/genre", authMiddleware, genreController.getAll);
router.post("/genre", authMiddleware, genreController.create);
router.put("/genre/:id", authMiddleware, genreController.update);
router.delete("/genre/:id", authMiddleware, genreController.remove);

router.get("/komik", authMiddleware, komikController.getAll);
router.post("/komik", authMiddleware, uploadMiddleware.single("cover"), komikController.create);
router.put("/komik/:id", authMiddleware, uploadMiddleware.single("cover"), komikController.update);
router.delete("/komik/:id", authMiddleware, komikController.remove);

module.exports = router;