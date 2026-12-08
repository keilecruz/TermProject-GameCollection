import {
    addReview,
    listGameReviews,
} from "@/controllers/reviewController";

// GET: Retrieve reviews for a game
export async function GET(request) {
    return listGameReviews(request);
}

// POST: Add a review
export async function POST(request) {
    return addReview(request);
}