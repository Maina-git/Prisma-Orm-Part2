import express from "express";

import {
  createUser,
  deleteUser,
  getSingleUser,
  getUsers,
  updateUser,
} from "../controllers/userController.js";

const router = express.Router();

router.route("/")
  .post(createUser)
  .get(getUsers);

router.route("/:id")
  .get(getSingleUser)
  .put(updateUser)
  .delete(deleteUser);

export default router;

