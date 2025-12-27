const express = require("express");
const router = express.Router();

const {
  handleGetAllUsers,
  handleGetUserById,
  handlePost,
  handleUpdateById,
  handleDeleteById,
} = require("../controllers/user");

router.route("/").get(handleGetAllUsers).post(handlePost);

router
  .route("/:id")
  .get(handleGetUserById)
  .patch(handleUpdateById)
  .delete(handleDeleteById);

module.exports = router;
