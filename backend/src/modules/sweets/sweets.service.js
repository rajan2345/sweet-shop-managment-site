const prisma = require("../../config/db");

exports.getAll = () => {
  return prisma.sweet.findMany();
};

exports.search = ({ name, category, minPrice, maxPrice }) => {
  return prisma.sweet.findMany({
    where: {
      name: name ? { contains: name, mode: "insensitive" } : undefined,
      category: category
        ? { equals: category, mode: "insensitive" }
        : undefined,
      price: {
        gte: minPrice ? Number(minPrice) : undefined,
        lte: maxPrice ? Number(maxPrice) : undefined,
      },
    },
  });
};

exports.create = (data) => {
  return prisma.sweet.create({ data });
};

exports.update = (id, data) => {
  return prisma.sweet.update({
    where: { id: Number(id) },
    data,
  });
};

exports.remove = (id) => {
  return prisma.sweet.delete({
    where: { id: Number(id) },
  });
};
