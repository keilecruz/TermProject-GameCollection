import {
    editReview,
    removeReview,
} from "@/controllers/reviewController";

// PUT: Update a review
export async function PUT(request, { params }) {
    const { id } = await params;
    return editReview(request, id);
}

// DELETE: Delete a review
export async function DELETE(request, { params }) {
    const { id } = await params;
    return removeReview(request, id);
}