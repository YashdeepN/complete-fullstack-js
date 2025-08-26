import express from "express";
import { routeHello, routeAPINames } from "./routes.js";

const app = express();
const port = 3000;

app.get("/hello", (req, res) => {
  const response = routeHello(req, res);
  res.send(response);
});

app.get("/api/names", async (req, res) => {
  let response;
  try {
    response = await routeAPINames(req, res);
  } catch (err) {
    console.log(err);
  }
  res.send(response);
});

app.listen(port, () => {
  console.log("listening to port: ", port);
});
