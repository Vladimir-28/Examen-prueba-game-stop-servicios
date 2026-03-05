export default async function GamesController () { }

const API_URL = "http://localhost:5173/public/games.json";
const HEADERS = {
    "Content-Type": "application/json",
    "Accept": "application/json"
}

GamesController.findAll = async () => await fetch(API_URL, {
    method: 'GET',
    headers: HEADERS
})
.then(response => response.json())
.then(result => result)
.catch(console.log);