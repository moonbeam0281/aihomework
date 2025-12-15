import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function ChatWithAiBooksPage() {
    const { token, user, API_URL } = useAuth();
    const [prompt, setPrompt] = useState("");
    const [response, setResponse] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSend = async e => {
        e.preventDefault();
        setError("");
        setResponse("");

        if (!prompt.trim()) return;

        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/api/chatai/books`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ prompt })
            });

            const data = await res.json();

            if (!res.ok || data.status !== "ok") {
                throw new Error(data.error || "AI error");
            }

            setResponse(data.response);
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }

    if (user.role === "admin") {
        return (<>
            <h2>You are admin and can't use this chat.</h2>
        </>);
    }

    return (
        <div className="page chat-page">
            <h2>Chat with AI about books</h2>

            <form onSubmit={handleSend} className="chat-form">
                <textarea
                    rows="6"
                    value={prompt}
                    onChange={e => setPrompt(e.target.value)}
                    placeholder="Ask the AI about it's current librarry..."
                />
                <button type="submit" disabled={loading}>
                    {loading ? "Asking..." : "Send"}
                </button>
            </form>

            {error && <p className="error-text">{error}</p>}

            {response && (
                <div className="chat-response">
                    <h3>AI response:</h3>
                    <p>{response}</p>
                </div>
            )}
        </div>
    );
}