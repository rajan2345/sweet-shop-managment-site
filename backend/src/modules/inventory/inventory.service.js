const prisma = require("../../config/db");

exports.purchase = async (id) => {
  const sweet = await prisma.sweet.findUnique({
    where: { id: Number(id) },
  });

  if (!sweet) throw new Error("Sweet not found");
  if (sweet.quantity <= 0) throw new Error("Out of stock");

  const updated = await prisma.sweet.update({
    where: { id: sweet.id },
    data: { quantity: sweet.quantity - 1 },
  });

  return {
    id: updated.id,
    name: updated.name,
    remaining: updated.quantity,
  };
};

exports.restock = async (id, quantity) => {
  if (!quantity || quantity <= 0) throw new Error("Invalid quantity");

  const updated = await prisma.sweet.update({
    where: { id: Number(id) },
    data: { quantity: { increment: quantity } },
  });

  return updated;
};
