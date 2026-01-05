const express = require("express");
const bodyParser = require("body-parser");
const app = express();

require("./config/db");

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/", require("./routes/auth.routes"));

const port = 3000;

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});