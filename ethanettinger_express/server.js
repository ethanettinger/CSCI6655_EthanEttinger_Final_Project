//SERVER File

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Player = require('./models/Player');

//Creates the App
const app = express();
const PORT = process.env.PORT || 3000;

//Middleware that runs on every request
app.use(cors()); //Block a stie from calling an API on a different domain
app.use(express.json());

const EDITABLE = [
  'name', 'firstName', 'lastName', 'playerId', 'team', 'season', 'atBats',
  'avg', 'slg', 'obp', 'ops', 'rbi', 'xBA', 'wOBA', 'xwOBA', 'fastSwingPct',
  'avgExitVelo', 'avgLaunchAngle', 'barrelPct', 'watchlisted',
];

//This allows the different statistics to be choosed from by the User
const pick = (body) =>
  Object.fromEntries(Object.entries(body).filter(([k]) => EDITABLE.includes(k)));

const SORTABLE = ['name', 'lastName', 'ops', 'avg', 'slg', 'obp', 'rbi', 'xBA',
  'wOBA', 'xwOBA', 'avgExitVelo', 'avgLaunchAngle', 'barrelPct', 'fastSwingPct'];

//API to get all of the Players in the list
app.get('/api', async(req, res) => {
    try{
        const players = await Player.find().sort({ lastName: 1 });
        res.json(players);
    }catch(err){
        res.status(500).json({error: "Failed to find players."})
    }
})

//This is the search and filter API 
app.get('/api/players', async(req, res) => {
    try{
        const{ search, team, watchlisted, sort = "lastName", order = "asc"} = req.query;
        const filter = {};
        if (search) filter.name = { $regex: search, $options: 'i' };       
        if (team) filter.team = team;
        if (watchlisted !== undefined) filter.watchlisted = watchlisted === 'true';
        const sortField = SORTABLE.includes(sort) ? sort : 'lastName';
        const players = await Player.find(filter).sort({ [sortField]: order === 'desc' ? -1 : 1 });
        res.json(players);
    } catch (err) {
    res.status(500).json({ error: 'Failed to fetch players' });
  }
});

//Get's one player (used by the search bar)
app.get('/api/players/:id', async (req, res) => {
  try {
    const player = await Player.findById(req.params.id);
    if (!player) return res.status(404).json({ error: 'Player not found' });
    res.json(player);
  } catch (err) {
    res.status(400).json({ error: 'Invalid player id' });
  }
});

//Updates a player (used by the watchlist button)
app.put('/api/players/:id', async (req, res) => {
  try {
    const player = await Player.findByIdAndUpdate(req.params.id, pick(req.body), {
      new: true,
      runValidators: true,
    });
    if (!player) return res.status(404).json({ error: 'Player not found' });
    res.json(player);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() =>{
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((err) => {
        console.error(err.message);
        process.exit(1);
    });

