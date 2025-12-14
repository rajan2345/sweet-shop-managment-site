
# Sweet Shop Management API

This document provides a detailed overview of the Sweet Shop Management API, built with Node.js, Express, and Prisma. It's designed to power a full-stack application for managing a sweet shop's inventory and sales.

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- Node.js
- npm
- A running PostgreSQL database

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/AI-kata-sweet-shop-managment.git
    cd AI-kata-sweet-shop-managment/backend
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the `backend` directory and add the following:

    ```
    DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
    JWT_SECRET="your_jwt_secret"
    ```

4.  **Run database migrations:**

    ```bash
    npx prisma migrate dev --name init
    ```

## API Reference

The API is structured into three main resources: `auth`, `sweets`, and `inventory`.

### Authentication

| Endpoint     | Method | Description          | Request Body              | Response                                      |
| :----------- | :----- | :------------------- | :------------------------ | :-------------------------------------------- |
| `/auth/register` | `POST` | Register a new user  | `{ "email", "password" }` | `{ "id", "email", "role", "createdAt" }`      |
| `/auth/login`    | `POST` | Login an existing user | `{ "email", "password" }` | `{ "token" }`                                 |

### Sweets

| Endpoint        | Method   | Description              | Requires Auth | Admin Only | Request Body                  | Response                               |
| :-------------- | :------- | :----------------------- | :------------ | :--------- | :---------------------------- | :------------------------------------- |
| `/sweets`       | `GET`    | Get all sweets           | Yes           | No         | -                             | `[{ "id", "name", "price", "image" }]` |
| `/sweets`       | `POST`   | Create a new sweet       | Yes           | Yes        | `{ "name", "price", "image" }` | `{ "id", "name", "price", "image" }`   |
| `/sweets/:id`   | `PUT`    | Update a sweet           | Yes           | Yes        | `{ "name", "price", "image" }` | `{ "id", "name", "price", "image" }`   |
| `/sweets/:id`   | `DELETE` | Delete a sweet           | Yes           | Yes        | -                             | `{ "message": "Sweet deleted" }`       |
| `/sweets/search`| `GET`    | Search for sweets by name| Yes           | No         | -                             | `[{ "id", "name", "price", "image" }]` |

### Inventory

| Endpoint                  | Method | Description         | Requires Auth | Admin Only | Request Body      | Response                                    |
| :------------------------ | :----- | :------------------ | :------------ | :--------- | :---------------- | :------------------------------------------ |
| `/sweveets/:id/purchase` | `POST` | Purchase a sweet    | Yes           | No         | -                 | `{ "id", "sweetId", "quantity", "createdAt" }` |
| `/sweets/:id/restock`     | `POST` | Restock a sweet     | Yes           | Yes        | `{ "quantity" }`  | `{ "id", "sweetId", "quantity", "createdAt" }` |

## Running the application

To start the backend server, run the following command in the `backend` directory:

```bash
npm start
```

The server will start on port 3000.



# Sweets Frontend

Simple React + Vite single page app to interact with the backend API at `http://localhost:3000/api`.

Quick start:

```bash
cd frontend
npm install
npm run dev
```

Features:
- Register and Login
- Dashboard listing sweets with search
- Purchase sweets (disabled when out of stock)
- Admin page to create, edit, and delete sweets (requires admin user)


Usage:

- Start backend on `http://localhost:3000`.
- Start frontend with `npm run dev` and open `http://localhost:5173`.
- Create a user via the Register form, then login. To create an admin account, set the user's `role` to `ADMIN` in Prisma Studio.


