// This is the GameDetailsClient component for the GameCollection application.
// It fetches and displays detailed information about a specific game based on the provided game ID.

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

export default function GameDetailsClient() {
    const router = useRouter();
    const { id } = useParams();

    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadGame() {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(`/api/rawg/games/${id}`);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.error || "Unable to load game details."
                    );
                }

                setGame(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        if (id) {
            loadGame();
        }
    }, [id]);

    if (loading) {
        return (
            <main className="game-details-page">
                <p>Loading game details...</p>
            </main>
        );
    }

    if (error || !game) {
        return (
            <main className="game-details-page">
                <h2>Game Details</h2>
                <p className="error-message">
                    {error || "Game not found."}
                </p>
                <button
                    onClick={() => router.back()}
                    className="back-button"
                >
                    Back to Discover
                </button>
            </main>
        );
    }

    return (
        <main className="game-details-page">
            <nav className="details-nav">
                <Link href="/" className="nav-link">
                    <span>Discover Games</span>
                </Link>

                <Link href="/collection" className="nav-link">
                    <span>My Collection</span>
                </Link>
            </nav>

            <section className="game-details">
                {game.background_image && (
                    <img
                        src={game.background_image}
                        alt={game.name}
                        className="game-details-image"
                    />
                )}

                <div className="game-details-content">
                    <p className="eyebrow">GAME DETAILS</p>

                    <h1>{game.name}</h1>

                    <div className="game-details-info">
                        <div>
                            <strong>Release Date</strong>
                            <p>{game.released || "Unknown"}</p>
                        </div>

                        <div>
                            <strong>Rating</strong>
                            <p>
                                {game.rating
                                    ? `${game.rating} / 5`
                                    : "Not rated"}
                            </p>
                        </div>

                        <div>
                            <strong>Metacritic</strong>
                            <p>{game.metacritic ?? "Not available"}</p>
                        </div>

                        <div>
                            <strong>Playtime</strong>
                            <p>
                                {game.playtime
                                    ? `${game.playtime} hours`
                                    : "Unknown"}
                            </p>
                        </div>
                    </div>

                    <h2>Genres</h2>
                    <p>
                        {game.genres?.map((genre) => genre.name).join(", ")
                            || "Unknown"}
                    </p>

                    <h2>Platforms</h2>
                    <p>
                        {game.platforms
                            ?.map((item) => item.platform.name)
                            .join(", ") || "Unknown"}
                    </p>

                    <h2>About This Game</h2>

                    <div
                        className="game-description"
                        dangerouslySetInnerHTML={{
                            __html: game.description ||
                                "No description available."
                        }}
                    />

                    {game.website && (
                        <a
                            href={game.website}
                            target="_blank"
                            rel="noreferrer"
                            className="details-website"
                        >
                            Visit Official Website
                        </a>
                    )}

                    <div className="back-button-container">
                        <button
                            onClick={() => router.back()}
                            className="back-button"
                        >
                            Back to Discover
                        </button>
                    </div>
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