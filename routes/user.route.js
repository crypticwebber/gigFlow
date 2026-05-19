const express = require("express");
const {
  addUser,
  getAllProviders,
  getProviderById,
  updateUser,
  deleteUser,
  verifyUser,
  getUserBySkill,
} = require("../controllers/service.controllers");
const router = express.Router();

router.post("/add-user", addUser);
router.get("/get-all-providers", getAllProviders);
router.get("/get-providers-by-id/:id", getProviderById);
router.patch("/update-user/:id", updateUser);
router.delete("/delete-user/:id", deleteUser);
router.patch("/verify-user/:id/verify", verifyUser);
router.get("/get-user-by-skill", getUserBySkill);

module.exports = router;
