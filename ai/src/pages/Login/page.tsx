import { useState } from "react";
import SectionHeader from "../../components/SectionHeader/page";
import AlertBox from "../../components/AlertBox/page";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [alert, setAlert] = useState<{
    msg: string;
    type: "success" | "error" | "info";
  } | null>(null);

  const showAlert = (msg: string, type: "success" | "error" | "info") => {
    setAlert({ msg, type });
    setTimeout(() => setAlert(null), 4000);
  };

  const validateEmail = (val: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email))
      return showAlert("⚠️ Please enter a valid email.", "error");
    if (!password.trim())
      return showAlert("⚠️ Password cannot be empty.", "error");
    showAlert("✅ Logging you in...", "success");
  };

  return (
    <section className="page login-page">
      <SectionHeader
        tag="Welcome Back"
        title="Login to BgSnip"
        subtitle="Continue removing backgrounds with AI."
      />

      <div className="form-container">
        {alert && <AlertBox message={alert.msg} type={alert.type} />}

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="login-email">Email Address</label>
            <input
              type="email"
              id="login-email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="login-password">Password</label>
            <input
              type="password"
              id="login-password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="forgot-password-row">
            <button type="button" className="link-button">
              Forgot password?
            </button>
          </div>

          <div>
            <button type="submit" className="lg-button full-width">
              Login
            </button>
          </div>

          <div className="signup-text">
            <p>
              Don't have an account? <a href="/signup">Sign up free</a>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}