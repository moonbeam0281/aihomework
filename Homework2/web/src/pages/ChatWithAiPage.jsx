import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function ChatWithAiPage() {
    const { token, API_URL } = useAuth();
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
            const res = await fetch(`${API_URL}/api/chatai`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ prompt }),
            });

            const data = await res.json();

            if (!res.ok || data.status !== "ok") {
                throw new Error(data.error || "AI error");
            }

            setResponse(data.response);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page chat-page">
            <h2>Chat with AI</h2>

            <form onSubmit={handleSend} className="chat-form">
                <textarea
                    rows="6"
                    value={prompt}
                    onChange={e => setPrompt(e.target.value)}
                    placeholder="Type your question for the AI..."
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
