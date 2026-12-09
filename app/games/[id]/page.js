"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function GameDetailsPage({ params }) {
    const [gameId, setGameId] = useState(null);
    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Get the game ID from the URL
    useEffect(() => {
        async function getId() {
            const resolvedParams = await params;
            setGameId(resolvedParams.id);
        }

        getId();
    }, [params]);

    // Load game details
    useEffect(() => {
        if (!gameId) return;

        async function loadGame() {
            try {
                const response = await fetch(`/api/rawg/games/${gameId}`);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.error || "Could not load game details."
                    );
                }

                setGame(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        loadGame();
    }, [gameId]);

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
                <p className="error-message">
                    {error || "Game not found."}
                </p>
                <Link href="/">Back to Discover</Link>
            </main>
        );
    }

    return (
        <main className="game-details-page">
            <nav className="details-nav">
                <Link href="/">Discover Games</Link>
                <Link href="/collection">My Collection</Link>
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
                            <p>{game.rating || "Not rated"} / 5</p>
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
                            ?.map((platform) => platform.platform.name)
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