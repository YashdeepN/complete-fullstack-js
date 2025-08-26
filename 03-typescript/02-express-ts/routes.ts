// route for /hello endpoint
const routeHello = (): string => "Hello World!";

// route for /api/names endpoint

const routeAPINames = async (): Promise<string> => {
  const url = "https://jsonplaceholder.typicode.com/users";
  let data: responseItemType[];

  try {
    const response = await fetch(url);
    data = (await response.json()) as responseItemType[];
  } catch (err) {
    return "Error";
  }

  const names = data
    .map((user) => `id: ${user.id}, name: ${user.name}`)
    .join("<br>");
  return names;
};

// route for /api/weather/:zipcode

const routeWeather = (query: WeatherQueryInterface): WeatherDetailType => {
  return queryWeatherData(query);
};

const queryWeatherData = (query: WeatherQueryInterface): WeatherDetailType => {
  return {
    zipcode: query?.zipcode || undefined,
    weather: "sunny",
    temp: 35,
  };
};

export { routeHello, routeAPINames, routeWeather };
