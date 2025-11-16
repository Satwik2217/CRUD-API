const fs = require("fs");

const data = JSON.parse(fs.readFileSync("./config.json", "utf-8"));

const key = "appName";

console.log(data[key]);
