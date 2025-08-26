const fs = require("fs");

const callback = (err, data) => {
  if (err) {
    return console.log(err);
  }
  console.log("File content: " + data);
};

fs.readFile("./file.txt", callback);
