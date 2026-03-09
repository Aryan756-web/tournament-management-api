const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const { 
  createTournament,
  getTournaments,
  joinTournament
} = require("../controllers/tournamentController");

router.post("/create", verifyToken, createTournament);

router.get("/", getTournaments);

router.post("/join", verifyToken, joinTournament);

module.exports = router;