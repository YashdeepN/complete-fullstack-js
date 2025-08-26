// route for /hello endpoint
const routeHello = () => "Hello World!";
// route for /api/names endpoint
const routeAPINames = async () => {
    const url = "https://jsonplaceholder.typicode.com/users";
    let data;
    try {
        const response = await fetch(url);
        data = (await response.json());
    }
    catch (err) {
        return "Error";
    }
    const names = data
        .map((user) => `id: ${user.id}, name: ${user.name}`)
        .join("<br>");
    return names;
};
// route for /api/weather/:zipcode
const routeWeather = (query) => {
    return queryWeatherData(query);
};
const queryWeatherData = (query) => {
    return {
        zipcode: query?.zipcode || undefined,
        weather: "sunny",
        temp: 35,
    };
};
export { routeHello, routeAPINames, routeWeather };
//# sourceMappingURL=routes.js.map