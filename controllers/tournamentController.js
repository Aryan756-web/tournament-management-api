const db = require("../config/db");

exports.createTournament = (req, res) => {

  const { title, game, max_players } = req.body;

  db.query(
    "INSERT INTO tournaments (title, game, max_players) VALUES (?, ?, ?)",
    [title, game, max_players],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(201).json({
        message: "Tournament created successfully"
      });

    }
  );

};

exports.getTournaments = (req, res) => {

  db.query(
    "SELECT * FROM tournaments",
    (err, results) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(results);

    }
  );

};

exports.joinTournament = (req, res) => {

  const userId = req.user.id;
  const { tournament_id } = req.body;

  db.query(
    "INSERT INTO participants (user_id, tournament_id) VALUES (?, ?)",
    [userId, tournament_id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Joined tournament successfully"
      });

    }
  );

};