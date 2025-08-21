const express = require("express");
const router = express.Router();

const courses = [
  { id: 1, name: "Frontend", description: "HTML, CSS, JS, React" },
  { id: 2, name: "Backend", description: "Node.js, Express, MongoDB" },
];

router.get("/", (req, res) => {
  const coursesList = courses.map((el) => el.name);
  res.send(`Courses: ${coursesList.join(", ")}`);
});
router.get("/:id", (req, res) => {
  const id = req.params.id * 1;
  const course = courses.find((el) => el.id === id);
  if (!course) {
    return res.status(404).send("Course not found");
  }
  res.send(`Course: ${course.name}, Description: ${course.description}`);
});

module.exports = router;
