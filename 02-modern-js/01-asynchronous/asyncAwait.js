async function fetchData(url) {
  try {
    const res = await fetch(url);
    const json = await res.json();
    console.log(json);
  } catch (err) {
    console.log(err);
    console.error(err);
  }
}

fetchData("https://jsonplaceholder.typicode.com/users");
