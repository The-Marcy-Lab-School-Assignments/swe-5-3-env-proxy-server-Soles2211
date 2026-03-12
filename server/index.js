//////////////////////////
// Imports
//////////////////////////

const path = require("path");
const express = require("express");

//////////////////////////
// Constants
//////////////////////////

const port = 8080;
const pathToFrontend = path.join(__dirname, "../frontend");
const app = express();

const dotenv = require("dotenv");
dotenv.config();
console.log(process.env.API_KEY);

//////////////////////////
// Middleware/Controllers
//////////////////////////

const serveStatic = express.static(pathToFrontend);

app.use(serveStatic);

const serveGifs = async (req, res, next) => {
  try {
    const url = `https://api.giphy.com/v1/gifs/trending?limit=3&rating=g&api_key=${process.env.API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    res.send(data);
  } catch (error) {
    res.status(503).send(error);
  }
};

const serveSearchGifs = async (req, res, next) => {
  try {
    const query = req.query.q;
    const response = await fetch(
      `https://api.giphy.com/v1/gifs/search?q=${query}&api_key=${process.env.API_KEY}&limit=10`,
    );
    if (!response.ok) {
      throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    res.send(data);
  } catch (error) {
    res.status(503).send(error);
  }
};

app.get("/api/gifs", serveGifs);
app.get("/api/gifs/search", serveSearchGifs)
//////////////////////////
// Listener
//////////////////////////

app.listen(port, () => console.log(`listening at http://localhost:${port}`));
