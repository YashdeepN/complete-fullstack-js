function fetchData(url) {
  fetch(url)
    .then((res) => res.json())
    .then((json) => console.log(json))
    .catch((err) => console.log(err));
}

fetchData("https://jsonplaceholder.typicode.com/users");
