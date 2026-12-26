const express = require('express');
const app = express();
const port = 8822;

//Home endpoint
app.get("/home", (req, res) => {
  res.send("Welcome to the Home Page");
});

//Contact endpoint
app.get("/contact", (req, res) => {
  res.send("Contact us");
});

//About endpoint
app.get("/about", (req, res) => {
  res.send("About us");
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});