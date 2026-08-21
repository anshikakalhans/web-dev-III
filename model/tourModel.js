const fs = require("fs");
const path = require("path");
const toursFilePath = path.join(__dirname, "../data/tours.json");

const getAll = () => {
  const tourData = fs.readFileSync(toursFilePath, "utf-8");
  return JSON.parse(tourData);
};

const getById = (id) => {
  const tours = getAll();
  return tours.find((tour) => tour.id === id);
};

const getByQuery = (query) => {
  const tours = getAll();
  return tours.filter((tour) => tour.name.includes(query));
};

const update = (id, updatedData) => {
  const tours = getAll();
  const index = tours.findIndex((tour) => tour.id === id);
  if (index === -1) return null;

  tours[index] = { ...tours[index], ...updatedData, id };
  fs.writeFileSync(toursFilePath, JSON.stringify(tours, null, 2));
  return tours[index];
};

const save = (tour) => {
  const tours = getAll();
  tours.push(tour);
  fs.writeFileSync(toursFilePath, JSON.stringify(tours, null, 2));
};

module.exports = {
  getAll,
  getById,
  getByQuery,
  save,
}; //
