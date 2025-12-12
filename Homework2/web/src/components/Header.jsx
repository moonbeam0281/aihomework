import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Header() {
    const { token, user, logout, loading } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    if (loading) {
        return (
            <header className="header">
                <div className="header-inner">
                    <span className="brand">AI Homework App</span>
                    <span>Loading...</span>
                </div>
            </header>
        );
    }

    return (
        <header className="header">
            <div className="header-inner">
                <span className="brand">
                    <Link to="/">AI Homework App</Link>
                </span>

                <nav className="nav">
                    {token && (
                        <>
                            <Link to="/chat">Chat with AI</Link>
                            <Link to="/chat/books">Chat about books</Link>
                            <Link to="/library">Library</Link>
                            <span className="user-label">Hello {user?.name || "User"}</span>
                            <button onClick={handleLogout} className="btn-ghost">Logout</button>
                        </>
                    )}

                    {!token && (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/signup">Signup</Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}
