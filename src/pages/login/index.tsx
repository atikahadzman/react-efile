import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import "./Login.css";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const { handleLogin, loading, error } = useAuth();

    const onSubmit = (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        handleLogin(username, password);
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header font-poppins">
                    <h1>e-File Management System</h1>
                    <p>Login to access your account</p>
                </div>

                <form onSubmit={onSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="username">
                            Username
                        </label>

                        <input
                            id="username"
                            type="text"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            className="w-full px-4 py-2.5 border border-[#E5E5E5] rounded-xl text-sm text-slate-700 placeholder-gray-500 
                            focus:outline-none focus:ring-1 pr-12 transition-all 
                            autofill:[-webkit-text-fill-color:#334155] autofill:shadow-[inset_0_0_0px_1000px_rgb(255,255,255)]"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2.5 border border-[#E5E5E5] rounded-xl text-sm text-slate-700 placeholder-gray-500 
                            focus:outline-none focus:ring-1 pr-12 transition-all 
                            autofill:[-webkit-text-fill-color:#334155] autofill:shadow-[inset_0_0_0px_1000px_rgb(255,255,255)]"
                        />
                    </div>

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="login-button"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
            </div>
        </div>
    );
}
