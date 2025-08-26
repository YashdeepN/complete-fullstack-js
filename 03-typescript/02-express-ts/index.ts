import express from "express";
import type { Request, Response } from "express";
import { routeAPINames, routeHello, routeWeather } from "./routes.js";

const server = express();
const port = 3000;

server.get("/hello", (_req: Request, res: Response): void => {
  const response = routeHello();
  res.send(response);
});

server.get(
  "/api/names",
  async (_req: Request, res: Response): Promise<void> => {
    let response: string;
    try {
      const response = await routeAPINames();
      res.send(response);
    } catch (err) {
      console.log(err);
    }
  }
);

server.get("/api/weather/:zipcode", (req: Request, res: Response): void => {
  const response = routeWeather({ zipcode: req?.params?.zipcode });
  res.send(response);
});

server.listen(port, (): void => {
  console.log(`Listening to port: ${port}`);
});
