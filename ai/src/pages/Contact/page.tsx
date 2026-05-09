import { useState } from "react";
import HeroSection from "../../components/HeroSection/page";
import SectionHeader from "../../components/SectionHeader/page";
import AlertBox from "../../components/AlertBox/page";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return showAlert("⚠️ Name required.", "error");
    if (!validateEmail(form.email))
      return showAlert("⚠️ Invalid email.", "error");
    if (form.message.length < 10)
      return showAlert("⚠️ Message too short.", "error");
    showAlert("✅ Message sent!", "success");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      <HeroSection
        tag="Get In Touch"
        title="Contact Us"
        subtitle="Have a question or need help? We reply within 24 hours."
        extraClassName="contact-hero"
      />

      <section className="page contact-page">
        <div className="form-container contact-form-box">
          <SectionHeader  title="Send a Message" tag={""}  />

          {alert && <AlertBox message={alert.msg} type={alert.type} />}

          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="contact-name">Your Name</label>
              <input
                type="text"
                id="contact-name"
                name="name"
                placeholder="Jane Doe"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label htmlFor="contact-email">Email Address</label>
              <input
                type="email"
                id="contact-email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label htmlFor="contact-subject">Subject</label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="How can we help?"
                value={form.subject}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Describe your issue or question..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <button type="submit" className="lg-button full-width">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}