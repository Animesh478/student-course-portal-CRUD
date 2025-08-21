const express = require("express");
const homeRouter = require("./routes/home");
const courseRouter = require("./routes/course");
const studentRouter = require("./routes/student");
const invalidRouter = require("./routes/invalidRoute");
const app = express();

app.use("/", homeRouter);
app.use("/students", studentRouter);
app.use("/courses", courseRouter);
app.use("/", invalidRouter);

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
