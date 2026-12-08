import {
    createReview,
    getGameReviews,
} from "@/models/reviewModel";

// POST: Create a review
export async function addReview(request) {
    try {
        const { userId, gameId, rating, reviewText } = await request.json();

        if (!userId || !gameId || !rating) {
            return Response.json(
                { error: "User ID, game ID, and rating are required" },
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
            userId,
            gameId,
            rating,
            reviewText || ""
        );

        return Response.json(
            {
                message: "Review added successfully!",
                review,
            },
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