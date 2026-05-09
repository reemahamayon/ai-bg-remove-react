import { useState } from "react";
import SectionHeader from "../../components/SectionHeader/page";
import AlertBox from "../../components/AlertBox/page";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim())
      return showAlert("⚠️ Full name is required.", "error");
    if (!validateEmail(form.email))
      return showAlert("⚠️ Invalid email.", "error");
    if (form.password.length < 8)
      return showAlert("⚠️ Min 8 characters required.", "error");
    if (form.password !== form.confirm)
      return showAlert("⚠️ Passwords do not match.", "error");
    showAlert("🎉 Account created!", "success");
    setTimeout(() => (window.location.href = "/login"), 1400);
  };

  return (
    <section className="page signup-page">
      <SectionHeader
        tag="Get Started Free"
        title="Create Your Account"
        subtitle="Join thousands removing backgrounds in seconds."
      />

      <div className="form-container">
        {alert && <AlertBox message={alert.msg} type={alert.type} />}

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="signup-name">Full Name</label>
            <input
              type="text"
              id="signup-name"
              name="name"
              placeholder="Jane Doe"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="signup-email">Email Address</label>
            <input
              type="email"
              id="signup-email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="signup-password">Password</label>
            <input
              type="password"
              id="signup-password"
              name="password"
              placeholder="Min. 8 characters"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="signup-confirm">Confirm Password</label>
            <input
              type="password"
              id="signup-confirm"
              name="confirm"
              placeholder="Repeat password"
              value={form.confirm}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <button type="submit" className="lg-button full-width">
              Create Account
            </button>
          </div>
          <div className="signup-footer-text">
            <p>
              Already have an account? <a href="/login">Log in</a>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}