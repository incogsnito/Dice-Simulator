const api = `https://api.api-ninjas.com/v2/quotes`;

fetch(api).then((res) => console.log(res.json()));
