// import fetch from "node-fetch";

// route for /hello endpoint
const routeHello = () => "Hello World!";

//  route for /api/names endpoint
const routeAPINames = async () => {
  const url = "https://jsonplaceholder.typicode.com/users";
  let data;
  try {
    const res = await fetch(url);
    data = await res.json();
  } catch (err) {
    return err;
  }
  const names = data
    .map((user) => `id: ${user.id}, name: ${user.name}`)
    .join("<br>");
  return names;
};

export { routeHello, routeAPINames };
