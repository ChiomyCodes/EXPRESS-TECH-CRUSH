// const express = require("express"); //cjs

import express from "express";
const app = express();
const port = 3003;

app.get("/", (req, res) => {
  res.send("hello, tutor!");
});
app.get("/homepage", (req, res) => {
  res.send("Welcome to the home page...NGE CHIOMA REJOICE");
});

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
