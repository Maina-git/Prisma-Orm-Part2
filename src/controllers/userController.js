/*
import prisma from "../config/db.js";

// CREATE USER
export const createUser = async (req, res, next) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      res.status(400);
      throw new Error("Please provide all fields");
    }

    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (existingUser) {
      res.status(400);
      throw new Error("User already exists");
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
      },
    });

    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};


// GET ALL USERS
export const getUsers = async (req, res, next) => {
  try {
    const users = await prisma.user.findMany();

    res.json(users);
  } catch (error) {
    next(error);
  }
};


// GET SINGLE USER
export const getSingleUser = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
};


// UPDATE USER
export const updateUser = async (req, res, next) => {
  try {
    const { name, email } = req.body;

    const user = await prisma.user.update({
      where: {
        id: Number(req.params.id),
      },

      data: {
        name,
        email,
      },
    });

    res.json(user);
  } catch (error) {
    next(error);
  }
};


// DELETE USER
export const deleteUser = async (req, res, next) => {
  try {
    await prisma.user.delete({
      where: {
        id: Number(req.params.id),
      },
    });

    res.json({
      message: "User deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
*/

import prisma from "../config/db.js";

// Get all users
export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get current logged-in user
export const getProfile = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: req.user.id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update profile
export const updateProfile = async (req, res) => {
  try {
    const { name } = req.body;

    const updatedUser = await prisma.user.update({
      where: {
        id: req.user.id,
      },
      data: {
        name,
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


