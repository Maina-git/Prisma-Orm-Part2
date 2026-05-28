# Neon Prisma Express API

A backend REST API built using:

- Express.js
- Prisma ORM
- Neon PostgreSQL
- Node.js

This project demonstrates how to connect an Express server to a Neon PostgreSQL database using Prisma ORM and perform CRUD operations.

---

# Features

- Express server setup
- Prisma ORM integration
- Neon PostgreSQL connection
- REST API routes
- CRUD operations
- JSON request handling
- Environment variables support
- Nodemon for development
- Modular folder structure

---

# Technologies Used

- Node.js
- Express.js
- Prisma ORM
- Neon PostgreSQL
- Nodemon
- dotenv

---

# Project Setup Process

## 1. Initialize Node.js Project

Created a new Node.js project using:

```bash
npm init -y
```

---

## 2. Install Dependencies

Installed required packages:

```bash
npm install express dotenv @prisma/client
npm install prisma --save-dev
npm install nodemon --save-dev
```

---

## 3. Initialize Prisma

Initialized Prisma inside the project:

```bash
npx prisma init
```

This created:

```txt
prisma/schema.prisma
.env
```

---

## 4. Setup Neon PostgreSQL Database

Created a PostgreSQL database using Neon and copied the database connection string into the `.env` file.

Example:

```env
DATABASE_URL="postgresql://username:password@ep-example.neon.tech/neondb?sslmode=require"
```

---

## 5. Configure Prisma Schema

Configured Prisma models inside:

```txt
prisma/schema.prisma
```

Example User model:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id    Int    @id @default(autoincrement())
  name  String
  email String @unique
}
```

---

## 6. Generate Prisma Client

Generated Prisma client:

```bash
npx prisma generate
```

---

## 7. Push Schema to Database

Synced Prisma schema with Neon PostgreSQL database:

```bash
npx prisma db push
```

---

## 8. Setup Express Server

Created Express server inside:

```txt
src/server.js
```

Configured:

- Express app
- Middleware
- Routes
- Database connection

---

## 9. Setup Prisma Database Connection

Created Prisma client connection inside:

```txt
src/config/db.js
```

Example:

```js
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default prisma;
```

---

## 10. Create API Routes

Implemented routes for:

- Get Users
- Create User
- Update User
- Delete User

---

## 11. Enable ES Modules

Added:

```json
"type": "module"
```

inside `package.json`.

---

## 12. Configure Nodemon

Added development script:

```json
"scripts": {
  "dev": "nodemon src/server.js"
}
```

Run development server:

```bash
npm run dev
```

---

# Example Express Server

```js
import express from "express";
import prisma from "./config/db.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "API Running",
  });
});

app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany();

  res.json(users);
});

app.post("/users", async (req, res) => {
  const { name, email } = req.body;

  const user = await prisma.user.create({
    data: {
      name,
      email,
    },
  });

  res.json(user);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

# API Endpoints

## Base URL

```txt
http://localhost:5000
```

---

## Get All Users

```http
GET /users
```

---

## Create User

```http
POST /users
```

Example Body:

```json
{
  "name": "Francis",
  "email": "francis@gmail.com"
}
```

---

## Update User

```http
PUT /users/:id
```

---

## Delete User

```http
DELETE /users/:id
```

---

# Folder Structure

```txt
NEON-PRISMA/
│
├── prisma/
│   └── schema.prisma
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── routes/
│   │   └── userRoutes.js
│   │
│   ├── controllers/
│   │   └── userController.js
│   │
│   └── server.js
│
├── .env
├── package.json
└── README.md
```

---

# Useful Prisma Commands

Generate Prisma Client:

```bash
npx prisma generate
```

Push schema changes:

```bash
npx prisma db push
```

Open Prisma Studio:

```bash
npx prisma studio
```

Reset database:

```bash
npx prisma migrate reset
```

---

# Future Improvements

- JWT Authentication
- User Login/Register
- Role-based authorization
- Validation middleware
- File uploads
- Docker support
- Deployment
- React or Next.js frontend integration

---

# Author

Francis — Front-End & Full-Stack Developer