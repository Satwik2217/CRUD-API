const fs = require("fs");
const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();

app.use(express.json());

const port = process.env.PORT;

const data = JSON.parse(fs.readFileSync("./config.json", "utf-8"));

app.get("/", (req, res) => {
  res.send("this is the home route");
});

app.get("/api/config", (req, res) => {
  if (!data) {
    res.status(404).json({
      status: "fail",
      message: "data not found!",
    });
  } else {
    res.status(200).json({
      status: "success",
      data: {
        data,
      },
    });
  }
});

app.get("/api/config/:key", (req, res) => {
  const key = req.params.key;
  if (data[key] === undefined) {
    res.status(404).json({
      status: "fail",
      message: "the value is undefined for this!",
    });
  } else {
    res.status(200).json({
      status: "success",
      data: {
        [key]: data[key],
      },
    });
  }
});

app.patch("/api/config", (req, res) => {
  const newData = Object.assign(data, req.body);

  res.status(200).json({
    status: "success",
    data: {
      data: newData,
    },
  });
});

app.delete("/api/config/:key", (req, res) => {
  const key = req.params.key;
  if (!data[key]) {
    res.status(404).json({
      status: "fail",
      message: "the key you are trying to access, is not available",
    });
  } else {
    delete data[key];

    res.status(200).json({
      status: "success",
      data: {
        data,
      },
    });
  }
});

app.listen(port, () => {
  console.log(`listening to port ${port}`);
});
