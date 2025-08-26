import express from "express";
import { routeAPINames, routeHello, routeWeather } from "./routes.js";
const server = express();
const port = 3000;
server.get("/hello", (_req, res) => {
    const response = routeHello();
    res.send(response);
});
server.get("/api/names", async (_req, res) => {
    let response;
    try {
        const response = await routeAPINames();
        res.send(response);
    }
    catch (err) {
        console.log(err);
    }
});
server.get("/api/weather/:zipcode", (req, res) => {
    const response = routeWeather({ zipcode: req?.params?.zipcode });
    res.send(response);
});
server.listen(port, () => {
    console.log(`Listening to port: ${port}`);
});
//# sourceMappingURL=index.js.map