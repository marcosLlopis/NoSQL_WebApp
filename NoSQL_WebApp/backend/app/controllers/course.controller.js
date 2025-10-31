const db = require("../models");
const Course = db.courses;

// Create
exports.create = (req, res) => {
  if (!req.body.title)
    return res.status(400).send({ message: "Content can not be empty!" });
  const course = new Course({
    title: req.body.title,
    description: req.body.description,
    published: !!req.body.published
  });
  course.save(course)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message || "Error creating Course." }));
};

// Read all (+ filtro ?title=)
exports.findAll = (req, res) => {
  const title = req.query.title;
  const condition = title ? { title: { $regex: new RegExp(title), $options: "i" } } : {};
  Course.find(condition)
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message || "Error retrieving Courses." }));
};

// Read one
exports.findOne = (req, res) => {
  Course.findById(req.params.id)
    .then(data => data ? res.send(data) : res.status(404).send({ message: "Not found Course with id " + req.params.id }))
    .catch(() => res.status(500).send({ message: "Error retrieving Course with id=" + req.params.id }));
};

// Update
exports.update = (req, res) => {
  if (!req.body) return res.status(400).send({ message: "Data to update can not be empty!" });
  Course.findByIdAndUpdate(req.params.id, req.body, { useFindAndModify: false })
    .then(data => data ? res.send({ message: "Course was updated successfully." })
                       : res.status(404).send({ message: `Cannot update Course with id=${req.params.id}.` }))
    .catch(() => res.status(500).send({ message: "Error updating Course with id=" + req.params.id }));
};

// Delete
exports.delete = (req, res) => {
  Course.findByIdAndRemove(req.params.id)
    .then(data => data ? res.send({ message: "Course was deleted successfully!" })
                       : res.status(404).send({ message: `Cannot delete Course with id=${req.params.id}.` }))
    .catch(() => res.status(500).send({ message: "Could not delete Course with id=" + req.params.id }));
};

// Delete all
exports.deleteAll = (_req, res) => {
  Course.deleteMany({})
    .then(r => res.send({ message: `${r.deletedCount} Courses were deleted successfully!` }))
    .catch(err => res.status(500).send({ message: err.message || "Error removing all Courses." }));
};

// List published
exports.findAllPublished = (_req, res) => {
  Course.find({ published: true })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message || "Error retrieving Courses." }));
};
