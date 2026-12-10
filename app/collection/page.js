// This is the CollectionPage component for the GameCollection application.
// It allows users to view and manage their personal game collection, including adding, removing, and updating the status of games.
// Users can also view and write reviews for games in their collection.

"use client";

import { useEffect, useState } from "react";

export default function CollectionPage() {
    const [user, setUser] = useState(null);
    const [collection, setCollection] = useState([]);
    const [collectionLoading, setCollectionLoading] = useState(true);

    const [reviews, setReviews] = useState({});
    const [reviewRatings, setReviewRatings] = useState({});
    const [reviewTexts, setReviewTexts] = useState({});
    const [selectedGame, setSelectedGame] = useState(null);
    const [reviewLoading, setReviewLoading] = useState(false);
    const [editingReview, setEditingReview] = useState(null);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        loadUser();
        loadCollection();
    }, []);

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

    async function loadCollection() {
        try {
            const response = await fetch("/api/collection");

            if (response.status === 401) {
                setCollection([]);
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to load collection");
            }

            setCollection(data.collection || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setCollectionLoading(false);
        }
    }

    async function handleLogout() {
        try {
            const response = await fetch("/api/auth/logout", {
                method: "POST",
            });

            if (!response.ok) {
                throw new Error("Unable to log out");
            }

            window.location.href = "/";
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleRemove(collectionId) {
        if (!window.confirm("Remove this game from your collection?")) {
            return;
        }

        try {
            const response = await fetch(`/api/collection/${collectionId}`, {
                method: "DELETE",
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to remove game");
            }

            setMessage("Game removed from your collection!");
            setSelectedGame(null);
            await loadCollection();
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleStatusChange(collectionId, status) {
        try {
            const response = await fetch(`/api/collection/${collectionId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ status }),
            });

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

    async function loadReviews(gameId) {
        setSelectedGame(gameId);
        setReviewLoading(true);
        setError("");

        try {
            const response = await fetch(`/api/reviews?gameId=${gameId}`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to load reviews");
            }

            setReviews((previous) => ({
                ...previous,
                [gameId]: data.reviews || [],
            }));
        } catch (err) {
            setError(err.message);
        } finally {
            setReviewLoading(false);
        }
    }

    async function handleReviewSubmit(gameId) {
        if (!user) {
            setError("Please log in to write a review.");
            return;
        }

        const rating = Number(reviewRatings[gameId]);
        const reviewText = reviewTexts[gameId] || "";

        if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
            setError("Please select a rating between 1 and 10.");
            return;
        }

        setReviewLoading(true);
        setError("");

        try {
            const isEditing = editingReview !== null;
            const url = isEditing
                ? `/api/reviews/${editingReview}`
                : "/api/reviews";

            const response = await fetch(url, {
                method: isEditing ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    gameId,
                    rating,
                    reviewText,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to save review");
            }

            setMessage(data.message || "Review saved!");
            setReviewRatings((previous) => ({
                ...previous,
                [gameId]: "",
            }));
            setReviewTexts((previous) => ({
                ...previous,
                [gameId]: "",
            }));
            setEditingReview(null);

            await loadReviews(gameId);
        } catch (err) {
            setError(err.message);
        } finally {
            setReviewLoading(false);
        }
    }

    function handleEditReview(review) {
        setReviewRatings((previous) => ({
            ...previous,
            [review.game_id]: String(review.rating),
        }));

        setReviewTexts((previous) => ({
            ...previous,
            [review.game_id]: review.review_text || "",
        }));

        setEditingReview(review.id);
        setSelectedGame(review.game_id);
    }

    async function handleDeleteReview(reviewId, gameId) {
        if (!window.confirm("Are you sure you want to delete this review?")) {
            return;
        }

        setReviewLoading(true);
        setError("");

        try {
            const response = await fetch(`/api/reviews/${reviewId}`, {
                method: "DELETE",
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to delete review");
            }

            setMessage(data.message || "Review deleted!");
            await loadReviews(gameId);
        } catch (err) {
            setError(err.message);
        } finally {
            setReviewLoading(false);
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

            <section className="results-section" id="collection">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">YOUR LIBRARY</p>
                        <h2>My Collection</h2>
                        <p>Manage your games and track your gaming progress.</p>
                    </div>
                </div>

                {error && <p className="error-message">{error}</p>}
                {message && <p className="message">{message}</p>}

                {!user && !collectionLoading && (
                    <div className="empty-state">
                        <h3>Please log in to view your collection</h3>
                        <p>
                            <a href="/login">Log in</a> to access your saved games.
                        </p>
                    </div>
                )}

                {collectionLoading ? (
                    <p className="message">Loading your collection...</p>
                ) : user && collection.length === 0 ? (
                    <div className="empty-state">
                        <h3>Your collection is empty</h3>
                        <p>Discover games and add them to your collection!</p>
                        <a href="/">Discover Games</a>
                    </div>
                ) : (
                    user && (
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

                                        <p>Genre: {item.genre || "Unknown"}</p>
                                        <p>Platform: {item.platform || "Unknown"}</p>

                                        <label>Status:</label>

                                        <select
                                            value={item.status}
                                            onChange={(event) =>
                                                handleStatusChange(item.id, event.target.value)
                                            }
                                        >
                                            <option value="Want to Play">Want to Play</option>
                                            <option value="Currently Playing">
                                                Currently Playing
                                            </option>
                                            <option value="Completed">Completed</option>
                                            <option value="On Hold">On Hold</option>
                                            <option value="Dropped">Dropped</option>
                                        </select>

                                        <button onClick={() => handleRemove(item.id)}>
                                            Remove
                                        </button>

                                        <button onClick={() => loadReviews(item.game_id)}>
                                            View Reviews
                                        </button>

                                        {selectedGame === item.game_id && (
                                            <div className="review-section">
                                                <button
                                                    onClick={() => {
                                                        setSelectedGame(null);
                                                        setEditingReview(null);
                                                    }}
                                                >
                                                    Close Reviews
                                                </button>

                                                <h4>Reviews</h4>

                                                {reviewLoading && <p>Loading reviews...</p>}

                                                {reviews[item.game_id]?.length > 0 ? (
                                                    reviews[item.game_id].map((review) => (
                                                        <div className="review-card" key={review.id}>
                                                            <p>
                                                                <strong>{review.username}</strong>
                                                                {" "}— {review.rating}/10
                                                            </p>

                                                            <p>{review.review_text}</p>

                                                            {user &&
                                                                review.user_id === user.id && (
                                                                    <div>
                                                                        <button
                                                                            onClick={() => handleEditReview(review)}
                                                                        >
                                                                            Edit
                                                                        </button>

                                                                        <button
                                                                            onClick={() =>
                                                                                handleDeleteReview(
                                                                                    review.id,
                                                                                    item.game_id
                                                                                )
                                                                            }
                                                                        >
                                                                            Delete
                                                                        </button>
                                                                    </div>
                                                                )}
                                                        </div>
                                                    ))
                                                ) : (
                                                    !reviewLoading && <p>No reviews yet.</p>
                                                )}

                                                {user && (
                                                    <div className="review-form">
                                                        <h4>
                                                            {editingReview
                                                                ? "Edit Your Review"
                                                                : "Write a Review"}
                                                        </h4>

                                                        <label>Rating (1–10)</label>

                                                        <select
                                                            value={reviewRatings[item.game_id] || ""}
                                                            onChange={(event) =>
                                                                setReviewRatings((previous) => ({
                                                                    ...previous,
                                                                    [item.game_id]: event.target.value,
                                                                }))
                                                            }
                                                        >
                                                            <option value="">Select a rating</option>

                                                            {Array.from(
                                                                { length: 10 },
                                                                (_, index) => index + 1
                                                            ).map((rating) => (
                                                                <option key={rating} value={rating}>
                                                                    {rating}
                                                                </option>
                                                            ))}
                                                        </select>

                                                        <textarea
                                                            placeholder="Write your review..."
                                                            value={reviewTexts[item.game_id] || ""}
                                                            onChange={(event) =>
                                                                setReviewTexts((previous) => ({
                                                                    ...previous,
                                                                    [item.game_id]: event.target.value,
                                                                }))
                                                            }
                                                        />

                                                        <button
                                                            onClick={() =>
                                                                handleReviewSubmit(item.game_id)
                                                            }
                                                            disabled={reviewLoading}
                                                        >
                                                            {reviewLoading
                                                                ? "Saving..."
                                                                : editingReview
                                                                    ? "Update Review"
                                                                    : "Submit Review"}
                                                        </button>

                                                        {editingReview && (
                                                            <button
                                                                onClick={() => {
                                                                    setEditingReview(null);
                                                                    setReviewRatings((previous) => ({
                                                                        ...previous,
                                                                        [item.game_id]: "",
                                                                    }));
                                                                    setReviewTexts((previous) => ({
                                                                        ...previous,
                                                                        [item.game_id]: "",
                                                                    }));
                                                                }}
                                                            >
                                                                Cancel
                                                            </button>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </article>
                            ))}
                        </div>
                    )
                )}
            </section>

            <footer>
                <p>GAMECOLLECTION © 2026 — YOUR GAMES, YOUR COLLECTION.</p>
            </footer>
        </main>
    );
}