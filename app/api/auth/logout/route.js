import { logoutUser } from "@/controllers/authController";

export async function POST(request) {
    return logoutUser(request);
}