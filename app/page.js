// This is the main page of the GameCollection application.
// It allows users to search for games using the RAWG API, view game details, and add games to their personal collection.
// The page also includes user authentication features, allowing users to log in, register, and manage their collection.

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [search, setSearch] = useState("");
  const [games, setGames] = useState([]);
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [addingGame, setAddingGame] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  // Check login status
  async function loadUser() {
    try {
      const response = await fetch("/api/auth/me");
      const data = await response.json();
      setUser(data.user);
    } catch (err) {
      console.error("Unable to check login status:", err);
      setUser(null);
    }
  }

  // Log out
  async function handleLogout() {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to log out");
      }

      setUser(null);
      window.location.href = "/";
    } catch (err) {
      setError(err.message);
    }
  }

  // Search RAWG
  async function handleSearch(event) {
    event.preventDefault();

    if (!search.trim()) return;

    setLoading(true);
    setError("");
    setMessage("");
    setGames([]);

    try {
      const response = await fetch(
        `/api/games?search=${encodeURIComponent(search)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to search games");
      }

      setGames(data.games || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Add game to collection
  async function handleAddToCollection(game) {
    if (!user) {
      setError("Please log in to add games to your collection.");
      return;
    }

    setAddingGame(game.id);
    setError("");
    setMessage("");

    try {
      const saveResponse = await fetch("/api/games", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rawg_id: game.id,
          title: game.name,
          description: game.description_raw || "",
          genre: game.genres?.[0]?.name || "",
          platform:
            game.platforms
              ?.map((p) => p.platform.name)
              .join(", ") || "",
          cover_image: game.background_image || "",
        }),
      });

      const saveData = await saveResponse.json();
      let savedGame;

      if (saveResponse.ok) {
        savedGame = saveData.game;
      } else if (saveResponse.status === 409) {
        const gamesResponse = await fetch("/api/games");
        const gamesData = await gamesResponse.json();

        savedGame = gamesData.games?.find(
          (g) => g.rawg_id === game.id
        );
      } else {
        throw new Error(saveData.error || "Unable to save game");
      }

      if (!savedGame) {
        throw new Error("Could not find the saved game");
      }

      const collectionResponse = await fetch("/api/collection", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          gameId: savedGame.id,
        }),
      });

      const collectionData = await collectionResponse.json();

      if (!collectionResponse.ok) {
        throw new Error(
          collectionData.error || "Unable to add game to collection"
        );
      }

      setMessage(`${game.name} added to your collection!`);
    } catch (err) {
      setError(err.message);
    } finally {
      setAddingGame(null);
    }
  }

  return (
    <main>
      <nav className="navbar">
        <a href="/" className="logo">
          GAME<span>COLLECTION</span>
        </a>

        <div className="nav-links">
          <a href="/">Discover</a>
          <a href="/collection">My Collection</a>

          {user ? (
            <>
              <span>Welcome, {user.username}!</span>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <a href="/login">Login</a>
              <a href="/register">Register</a>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <p className="eyebrow">YOUR GAMING LIBRARY</p>

        <h1>
          Discover Games.
          <br />
          <span>Build Your Collection.</span>
        </h1>

        <p className="hero-description">
          Explore new games, discover your next favorite,
          and build your personal gaming library.
        </p>

        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for games..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>
      </section>

      {/* Discover Games */}
      <section className="results-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE</p>
            <h2>Discover Games</h2>
          </div>
        </div>

        {error && <p className="error-message">{error}</p>}
        {message && <p className="message">{message}</p>}

        {loading && (
          <p className="message">Searching for games...</p>
        )}

        {!loading && games.length === 0 && !error && (
          <div className="empty-state">
            <h3>Find your next favorite game</h3>
            <p>Search for a game above to get started.</p>
          </div>
        )}

        <div className="game-grid">
          {games.map((game) => (
            <article className="game-card" key={game.id}>
              {game.background_image ? (
                <img
                  src={game.background_image}
                  alt={game.name}
                  className="game-image"
                />
              ) : (
                <div className="game-image image-placeholder">
                  No image available
                </div>
              )}

              <div className="game-info">
                <h3>{game.name}</h3>

                <p>Released: {game.released || "Unknown"}</p>
                <p>Rating: {game.rating || "Not rated"}</p>

                {/* View Details Button */}
                <Link
                  href={`/games/${game.id}`}
                  className="details-button"
                >
                  View Details
                </Link>

                <button
                  onClick={() => handleAddToCollection(game)}
                  disabled={addingGame === game.id}
                >
                  {addingGame === game.id
                    ? "Adding..."
                    : "Add to Collection"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <p>
          GAMECOLLECTION © 2026 — YOUR GAMES, YOUR COLLECTION.
        </p>
      </footer>
    </main>
  );
}