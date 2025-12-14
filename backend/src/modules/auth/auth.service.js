const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const prisma = require("../../config/db");
const { JWT_SECRET } = require("../../config/env");

exports.register = async ({ email, password }) => {
  if (!email || !password) {
    throw new Error("Email and password required");
  }

  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) {
    throw new Error("User already exists");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
      role: "USER",
    },
  });

  return {
    id: user.id,
    email: user.email,
    role: user.role,
  };
};

exports.login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("Invalid credentials");

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) throw new Error("Invalid credentials");

  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
    expiresIn: "1h",
  });

  return { token };
};
