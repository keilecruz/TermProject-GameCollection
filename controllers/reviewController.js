// This is the reviewController.js file for the GameCollection application.

import {
    createReview,
    getGameReviews,
    updateReview,
    deleteReview,
} from "@/models/reviewModel";

import { getLoggedInUser } from "@/lib/session";

// POST: Create a review
export async function addReview(request) {
    try {
        const user = await getLoggedInUser(request);

        if (!user) {
            return Response.json(
                { error: "You must be logged in to add a review" },
                { status: 401 }
            );
        }

        const { gameId, rating, reviewText } = await request.json();

        if (!gameId || rating === undefined || rating === null) {
            return Response.json(
                { error: "Game ID and rating are required" },
                { status: 400 }
            );
        }

        if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
            return Response.json(
                { error: "Rating must be a whole number between 1 and 10" },
                { status: 400 }
            );
        }

        const review = await createReview(
            user.id,
            gameId,
            rating,
            reviewText || ""
        );

        return Response.json(
            { message: "Review added successfully!", review },
            { status: 201 }
        );

    } catch (error) {
        if (error.code === "23505") {
            return Response.json(
                { error: "You have already reviewed this game" },
                { status: 409 }
            );
        }

        console.error("Add review error:", error);

        return Response.json(
            { error: "Unable to add review" },
            { status: 500 }
        );
    }
}

// GET: Get reviews for a game
export async function listGameReviews(request) {
    try {
        const { searchParams } = new URL(request.url);
        const gameId = searchParams.get("gameId");

        if (!gameId) {
            return Response.json(
                { error: "Game ID is required" },
                { status: 400 }
            );
        }

        const reviews = await getGameReviews(gameId);

        return Response.json({ reviews });

    } catch (error) {
        console.error("Get reviews error:", error);

        return Response.json(
            { error: "Unable to retrieve reviews" },
            { status: 500 }
        );
    }
}

// PUT: Update a review
export async function editReview(request, reviewId) {
    try {
        const user = await getLoggedInUser(request);

        if (!user) {
            return Response.json(
                { error: "You must be logged in to edit a review" },
                { status: 401 }
            );
        }

        const { rating, reviewText } = await request.json();

        if (rating === undefined || rating === null) {
            return Response.json(
                { error: "Rating is required" },
                { status: 400 }
            );
        }

        if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
            return Response.json(
                { error: "Rating must be a whole number between 1 and 10" },
                { status: 400 }
            );
        }

        const review = await updateReview(
            reviewId,
            user.id,
            rating,
            reviewText || ""
        );

        if (!review) {
            return Response.json(
                { error: "Review not found" },
                { status: 404 }
            );
        }

        return Response.json({
            message: "Review updated successfully!",
            review,
        });

    } catch (error) {
        console.error("Update review error:", error);

        return Response.json(
            { error: "Unable to update review" },
            { status: 500 }
        );
    }
}

// DELETE: Delete a review
export async function removeReview(request, reviewId) {
    try {
        const user = await getLoggedInUser(request);

        if (!user) {
            return Response.json(
                { error: "You must be logged in to delete a review" },
                { status: 401 }
            );
        }

        const review = await deleteReview(reviewId, user.id);

        if (!review) {
            return Response.json(
                { error: "Review not found" },
                { status: 404 }
            );
        }

        return Response.json({
            message: "Review deleted successfully!",
        });

    } catch (error) {
        console.error("Delete review error:", error);

        return Response.json(
            { error: "Unable to delete review" },
            { status: 500 }
        );
    }
}