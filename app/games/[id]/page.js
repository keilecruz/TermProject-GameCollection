import { Suspense } from "react";
import GameDetailsClient from "./GameDetailsClient";

export default function GameDetailsPage() {
    return (
        <Suspense fallback={<p>Loading game details...</p>}>
            <GameDetailsClient />
        </Suspense>
    );
}