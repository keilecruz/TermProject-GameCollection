import { registerUser } from "@/controllers/authController";

export async function POST(request) {
    return registerUser(request);
}