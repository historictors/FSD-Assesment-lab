import express from "express";
import {
    getUsers,
    getUser,
    updateUser,
    deleteUser,
    uploadProfile
} from "../controllers/userController.js";

import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", getUsers);
router.get("/:id", getUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);
router.post("/upload-profile", protect, upload.single("image"), uploadProfile);

export default router;