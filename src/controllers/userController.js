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