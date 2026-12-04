const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema(
    {
    name: { type: String, required: true, trim: true },
    firstName: { type: String, trim: true },
    lastName: { type: String, trim: true },
    playerId: { type: Number, unique: true, sparse: true },
    team: { type: String, trim: true, default: '' },
    season: { type: Number, required: true },
    atBats: { type: Number, min: 0 },
    avg: Number,
    slg: Number,
    obp: Number,
    ops: Number,
    rbi: { type: Number, min: 0 },
    xBA: Number,
    wOBA: Number,
    xwOBA: Number,
    fastSwingPct: Number,
    avgExitVelo: Number,
    avgLaunchAngle: Number,
    barrelPct: Number,
    watchlisted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Player', playerSchema);