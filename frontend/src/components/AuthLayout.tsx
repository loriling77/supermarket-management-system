import type { ReactNode } from "react";
import supermarketLogo from "../assets/supermarket.svg";
import groceries from "../assets/grocery-tote.webp";
import "../styles/authLayout.css";

export default function AuthLayout({ children, register = false }: { children: ReactNode; register?: boolean }) {
    return (
        <div className={`auth-page${register ? " auth-page--register" : ""}`}>
            <header className="auth-brand">
                <img src={supermarketLogo} alt="" width={38} height={38} />
                <span>Supermarket</span>
            </header>
            <main className="auth-shell">
                <aside className="auth-story" aria-label="Shopping features">
                    <h2>Online shopping</h2>
                    <p>Welcome back, we are ready for you!</p>
                    <img className="auth-groceries" src={groceries} alt="" width={960} height={640} />
                </aside>
                <div className="auth-form-panel">{children}</div>
            </main>
        </div>
    );
}
