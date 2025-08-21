const express = require("express");
const router = express.Router();

const students = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
  { id: 4, name: "Dayal" },
];

router.get("/", (req, res) => {
  const studentsList = students.map((el) => el.name);
  res.send(`Students: ${studentsList.join(", ")}`);
});

router.get("/:id", (req, res) => {
  const id = req.params.id * 1;
  const student = students.find((el) => el.id === id);
  if (!student) {
    return res.status(404).send("Student not found");
  }
  res.send(`Student: ${student.name}`);
});

module.exports = router;
