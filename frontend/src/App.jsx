import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000";

function App() {
  const [mode, setMode] = useState("login");
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [tournaments, setTournaments] = useState([]);
  const [participants, setParticipants] = useState({});

  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [tournamentForm, setTournamentForm] = useState({
    title: "",
    game: "",
    max_players: "",
  });

  const [message, setMessage] = useState("");

  const showMessage = (text) => {
    setMessage(text);

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const loadTournaments = async () => {
    try {
      const response = await fetch(`${API}/api/tournaments`);
      const data = await response.json();
      setTournaments(data);
    } catch {
      setMessage("Unable to load tournaments.");
    }
  };

  useEffect(() => {
    if (token) {
      loadTournaments();
    }
  }, [token]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setMessage("");

    const endpoint =
      mode === "login" ? "/api/auth/login" : "/api/auth/register";

    const body =
      mode === "login"
        ? {
            email: authForm.email,
            password: authForm.password,
          }
        : authForm;

    try {
      const response = await fetch(`${API}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Something went wrong.");
        return;
      }

      if (mode === "register") {
        setMessage("Registration successful. Please login.");
        setMode("login");
        return;
      }

      localStorage.setItem("token", data.token);
      setToken(data.token);
      setMessage("Login successful.");
    } catch {
      setMessage("Backend server is not reachable.");
    }
  };

  const createTournament = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(`${API}/api/tournaments/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(tournamentForm),
      });

      const data = await response.json();

      if (!response.ok) {
        showMessage(data.message || "Failed to create tournament.");
        return;
      }

      showMessage("Tournament created successfully.");

      setTournamentForm({
        title: "",
        game: "",
        max_players: "",
      });

      loadTournaments();
    } catch {
      setMessage("Unable to connect to backend.");
    }
  };

  const joinTournament = async (id) => { 
    setMessage("");
    try {
      const response = await fetch(`${API}/api/tournaments/join`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          tournament_id: id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        showMessage(data.message || "Unable to join tournament.");
        return;
      }

      showMessage("Joined tournament successfully.");
    } catch (error) {
      console.error("JOIN ERROR:", error);
      setMessage("Unable to connect to backend.");
    }
  };

  const fetchParticipants = async (tournamentId) => {
  try {
    const response = await fetch(
      `${API}/api/tournaments/${tournamentId}/participants`
    );

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || "Failed to fetch participants.");
      return;
    }

    setParticipants((prev) => ({
      ...prev,
      [tournamentId]: data,
    }));
  } catch (error) {
    console.error("PARTICIPANTS ERROR:", error);
    showMessage("Unable to connect to backend.");
  }
};

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setTournaments([]);
    setMessage("");
  };

  if (!token) {
    return (
      <div className="app">
        <div className="auth-card">
          <div className="brand">
            <div className="brand-icon">🏆</div>
            <h1>Tournament Hub</h1>
            <p>Manage tournaments. Compete. Win.</p>
          </div>

          <div className="tabs">
            <button
              className={mode === "login" ? "active" : ""}
              onClick={() => setMode("login")}
            >
              Login
            </button>

            <button
              className={mode === "register" ? "active" : ""}
              onClick={() => setMode("register")}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleAuth}>
            {mode === "register" && (
              <input
                placeholder="Full name"
                value={authForm.name}
                onChange={(e) =>
                  setAuthForm({ ...authForm, name: e.target.value })
                }
                required
              />
            )}

            <input
              type="email"
              placeholder="Email address"
              value={authForm.email}
              onChange={(e) =>
                setAuthForm({ ...authForm, email: e.target.value })
              }
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={authForm.password}
              onChange={(e) =>
                setAuthForm({ ...authForm, password: e.target.value })
              }
              required
            />

            <button className="primary-button" type="submit">
              {mode === "login" ? "Login" : "Create Account"}
            </button>
          </form>

          {message && <div className="message">{message}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="app dashboard">
      <header className="navbar">
        <div className="brand-small">
          <span>🏆</span>
          Tournament Hub
        </div>

        <button className="logout-button" onClick={logout}>
          Logout
        </button>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <p className="eyebrow">TOURNAMENT MANAGEMENT</p>
            <h1>Welcome to Tournament Hub</h1>
            <p>
              Create tournaments, discover competitions and join your next
              challenge.
            </p>
          </div>

          <button className="refresh-button" onClick={loadTournaments}>
            ↻ Refresh
          </button>
        </section>

        {message && <div className="message dashboard-message">{message}</div>}

        <section className="create-section">
          <div>
            <p className="eyebrow">CREATE</p>
            <h2>Create a Tournament</h2>
          </div>

          <form className="create-form" onSubmit={createTournament}>
            <input
              placeholder="Tournament title"
              value={tournamentForm.title}
              onChange={(e) =>
                setTournamentForm({
                  ...tournamentForm,
                  title: e.target.value,
                })
              }
              required
            />

            <input
              placeholder="Game"
              value={tournamentForm.game}
              onChange={(e) =>
                setTournamentForm({
                  ...tournamentForm,
                  game: e.target.value,
                })
              }
              required
            />

            <input
              type="number"
              placeholder="Max players"
              value={tournamentForm.max_players}
              onChange={(e) =>
                setTournamentForm({
                  ...tournamentForm,
                  max_players: e.target.value,
                })
              }
              required
            />

            <button className="primary-button" type="submit">
              Create Tournament
            </button>
          </form>
        </section>

        <section className="tournaments">
          <div className="section-heading">
            <div>
              <p className="eyebrow">DISCOVER</p>
              <h2>Available Tournaments</h2>
            </div>

            <span className="count">{tournaments.length} tournaments</span>
          </div>

          {tournaments.length === 0 ? (
            <div className="empty">
              <div>🏆</div>
              <h3>No tournaments yet</h3>
              <p>Create the first tournament using the form above.</p>
            </div>
          ) : (
            <div className="tournament-grid">
              {tournaments.map((tournament) => (
                <article className="tournament-card" key={tournament.id}>
                  <div className="game-icon">🎮</div>

                  <div className="card-content">
                    <h3>{tournament.title}</h3>
                    <p className="game">{tournament.game}</p>

                    <div className="card-footer">
                      <span>
                        👥 Max {tournament.max_players} players
                      </span>

                      <button
                        type="button"
                        className="join-button"
                        onClick={() => joinTournament(tournament.id)}
                      >
                        Join
                      </button>
                    </div>
                    <div className="participants-section">
                      <button
                        type="button"
                        className="participants-button"
                        onClick={() => fetchParticipants(tournament.id)}
                      >
                        View Participants
                      </button>

                      {participants[tournament.id] && (
                        <div className="participants-list">
                          <strong>
                            Participants ({participants[tournament.id].length})
                          </strong>

                          {participants[tournament.id].length === 0 ? (
                            <p>No participants yet.</p>
                          ) : (
                            participants[tournament.id].map((participant) => (
                              <div className="participant" key={participant.id}>
                                👤 {participant.name}
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;