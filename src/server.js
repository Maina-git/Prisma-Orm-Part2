import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";
import authRoutes from "../src/routes/authRoutes.js"

import errorHandler from "./middleware/errorMiddleware.js";
import notFound from "./middleware/notFound.js";

dotenv.config();

const app = express();


app.use(express.json());


app.get("/", (req, res) => {
  res.json({
    message: "API Running Successfully",
  });
});


app.use('/api/auth', authRoutes)

app.use("/api/users", userRoutes);


app.use(notFound);
app.use(errorHandler);


const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
});