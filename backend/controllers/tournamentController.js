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

  const checkQuery = `
    SELECT * FROM participants
    WHERE user_id = ? AND tournament_id = ?
  `;

  db.query(
    checkQuery,
    [userId, tournament_id],
    (err, results) => {

      if (err) {
        return res.status(500).json({
          message: "Failed to check participation"
        });
      }

      if (results.length > 0) {
        return res.status(400).json({
          message: "You have already joined this tournament"
        });
      }

      const insertQuery = `
        INSERT INTO participants (user_id, tournament_id)
        VALUES (?, ?)
      `;

      db.query(
        insertQuery,
        [userId, tournament_id],
        (err, result) => {

          if (err) {
            return res.status(500).json({
              message: "Failed to join tournament"
            });
          }

          res.json({
            message: "Joined tournament successfully"
          });

        }
      );

    }
  );

};

exports.getParticipants = (req, res) => {
  const tournamentId = req.params.id;

  const query = `
    SELECT users.id, users.name, users.email
    FROM participants
    JOIN users ON participants.user_id = users.id
    WHERE participants.tournament_id = ?
  `;

  db.query(query, [tournamentId], (err, results) => {
    if (err) {
      console.error("GET PARTICIPANTS ERROR:", err);
      return res.status(500).json({
        message: "Failed to fetch participants",
      });
    }

    res.json(results);
  });
};