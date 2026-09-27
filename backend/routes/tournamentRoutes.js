const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const { 
  createTournament,
  getTournaments,
  joinTournament,
  getParticipants
} = require("../controllers/tournamentController");

router.post("/create", verifyToken, createTournament);

router.get("/", getTournaments);

router.post("/join", verifyToken, joinTournament);

router.get("/:id/participants", getParticipants);

module.exports = router;