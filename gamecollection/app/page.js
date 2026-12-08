"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [search, setSearch] = useState("");
  const [games, setGames] = useState([]);
  const [collection, setCollection] = useState([]);
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(false);
  const [collectionLoading, setCollectionLoading] = useState(true);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [addingGame, setAddingGame] = useState(null);

  // Load user and collection when the page opens
  useEffect(() => {
    loadUser();
    loadCollection();
  }, []);

  // Check whether a user is logged in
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

  // Log out the current user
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
      setCollection([]);
      setError("");
      setMessage("");

      window.location.href = "/";
    } catch (err) {
      setError(err.message);
    }
  }

  // Search for games using RAWG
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

  // Load the logged-in user's collection
  async function loadCollection() {
    try {
      const response = await fetch("/api/collection");

      // User is not logged in
      if (response.status === 401) {
        setCollection([]);
        setError("");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load collection");
      }

      setCollection(data.collection || []);

      // Clear any previous error
      setError("");

    } catch (err) {
      setCollection([]);
      setError(err.message);
    } finally {
      setCollectionLoading(false);
    }
  }

  // Add a game to the collection
  async function handleAddToCollection(game) {
    setAddingGame(game.id);
    setError("");
    setMessage("");

    try {
      // Save the game to the database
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
        // Game already exists, find its database record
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

      // Add the game using the current login session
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

      await loadCollection();
    } catch (err) {
      setError(err.message);
    } finally {
      setAddingGame(null);
    }
  }

  // Remove a game from the collection
  async function handleRemove(collectionId) {
    try {
      const response = await fetch(
        `/api/collection/${collectionId}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to remove game");
      }

      setMessage("Game removed from your collection!");
      await loadCollection();
    } catch (err) {
      setError(err.message);
    }
  }

  // Update a game's collection status
  async function handleStatusChange(collectionId, status) {
    try {
      const response = await fetch(
        `/api/collection/${collectionId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to update status");
      }

      setMessage("Game status updated!");
      await loadCollection();
    } catch (err) {
      setError(err.message);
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
          <a href="#collection">My Collection</a>

          {user ? (
            <>
              <span>Welcome, {user.username}!</span>

              <button onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <a href="/login">Login</a>
          )}
        </div>
      </nav>

      <section className="hero">
        <p className="eyebrow">YOUR GAMING LIBRARY</p>

        <h1>
          Every game.
          <br />
          <span>Your collection.</span>
        </h1>

        <p className="hero-description">
          Discover new games, organize your collection, and
          keep track of your gaming journey.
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

                <p>
                  Released: {game.released || "Unknown"}
                </p>

                <p>
                  Rating: {game.rating || "Not rated"}
                </p>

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

      {/* My Collection */}
      <section className="results-section" id="collection">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR LIBRARY</p>
            <h2>My Collection</h2>
          </div>
        </div>

        {collectionLoading ? (
          <p className="message">Loading your collection...</p>
        ) : collection.length === 0 ? (
          <div className="empty-state">
            <h3>Your collection is empty</h3>
            <p>
              Search for games above and add them to your collection!
            </p>
          </div>
        ) : (
          <div className="game-grid">
            {collection.map((item) => (
              <article className="game-card" key={item.id}>
                {item.cover_image ? (
                  <img
                    src={item.cover_image}
                    alt={item.title}
                    className="game-image"
                  />
                ) : (
                  <div className="game-image image-placeholder">
                    No image available
                  </div>
                )}

                <div className="game-info">
                  <h3>{item.title}</h3>

                  <p>
                    Genre: {item.genre || "Unknown"}
                  </p>

                  <p>
                    Platform: {item.platform || "Unknown"}
                  </p>

                  <label>Status:</label>

                  <select
                    value={item.status}
                    onChange={(event) =>
                      handleStatusChange(
                        item.id,
                        event.target.value
                      )
                    }
                  >
                    <option value="Want to Play">
                      Want to Play
                    </option>
                    <option value="Currently Playing">
                      Currently Playing
                    </option>
                    <option value="Completed">
                      Completed
                    </option>
                    <option value="On Hold">On Hold</option>
                    <option value="Dropped">Dropped</option>
                  </select>

                  <button
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer>
        <p>
          GAMECOLLECTION © 2026 — YOUR GAMES, YOUR COLLECTION.
        </p>
      </footer>
    </main>
  );
}