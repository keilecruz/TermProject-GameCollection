// This is the login page for the GameCollection application. 
// It allows users to log in to their existing accounts by providing their email and password. 
// The form includes validation to ensure that the fields are filled out correctly and handles errors that may occur during the login process. 
// Upon successful login, users are redirected to the home page.

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin(event) {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email,
                    password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Login failed");
            }

            router.push("/");
            router.refresh();

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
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
                    <a href="/register">Register</a>
                </div>
            </nav>

            <section className="hero">
                <p className="eyebrow">WELCOME BACK</p>

                <h1>
                    Login to <span>GameCollection.</span>
                </h1>

                <p className="hero-description">
                    Sign in to manage your gaming library.
                </p>
            </section>

            <section className="auth-section">
                <form className="auth-form" onSubmit={handleLogin}>
                    <h2>Login</h2>

                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>

                    <p>
                        Don't have an account?{" "}
                        <a href="/register">Register here</a>
                    </p>
                </form>
            </section>

            <footer>
                <p>GameCollection - Your Gaming Library</p>
            </footer>
        </main>
    );
}