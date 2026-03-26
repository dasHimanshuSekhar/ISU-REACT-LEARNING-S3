import { useState } from "react";
import "../styles/form/form.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const loginCheck = () => {
        if (email === "" && password === "") {
            alert("Please fill in both fields!");
        } else if (email === "") {
            alert("Please enter your email!");
        } else if (password === "") {
            alert("Please enter your password!");
        } else {
            alert("Login successful!");
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-header">
                    <h1>Sign in to your account</h1>
                </div>
                <form id="login-form">
                    <div className="field-group">
                        <label htmlFor="email">Email Id</label>
                        <input
                            type="text"
                            id="email"
                            name="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="field-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button onClick={loginCheck} type="submit">
                        Sign In <span>→</span>
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;