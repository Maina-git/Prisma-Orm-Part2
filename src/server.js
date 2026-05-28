import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";


import errorHandler from "./middleware/errorMiddleware.js";
import notFound from "./middleware/notFound.js";

dotenv.config();

const app = express();


// BODY PARSER
app.use(express.json());


// HOME ROUTE
app.get("/", (req, res) => {
  res.json({
    message: "API Running Successfully",
  });
});


// USER ROUTES
app.use("/api/users", userRoutes);


// MIDDLEWARE
app.use(notFound);
app.use(errorHandler);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
});