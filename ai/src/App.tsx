import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/page";
import Footer from "./components/Footer/page";
import SectionHeader from "./components/SectionHeader/page";
import Login from "./pages/Login/page";
import Signup from "./pages/Signup/page";
import Contact from "./pages/Contact/page";
import Pricing from "./pages/Pricing/page";
import Services from "./pages/Services/page";
import Dashboard from "./pages/Dashboard/page";
import photoJpg from "./assets/before.jpg";

import photoPng from "./assets/after.png";
function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-badge">✨ Powered by AI</div>
        <h1>
          Remove Backgrounds<br />
          <span className="highlight">Instantly & Freely</span>
        </h1>
        <p>
          Upload any image and our AI will cleanly remove the background in
          seconds. No design skills needed. Professional results every time.
        </p>
        <div className="hero-actions">
          <button
            className="lg-button"
            onClick={() => (window.location.href = "/services")}
          >
            ✨ Try It Free
          </button>
        </div>
        <img
          className="hero-image"
          src="/images/hero-demo.png"
          alt="AI Background Removal Demo"
          onError={(e) =>
            ((e.target as HTMLImageElement).style.display = "none")
          }
        />
      </section>

      <section className="page">
        <SectionHeader
          tag="Preview"
          title="Before & After"
          subtitle="See the magic of AI background removal."
        />
        <div className="card-container">
          <div className="card">
            <h3>Before</h3>
            <img src={photoJpg} alt="Before" />
          </div>
          <div className="card">
            <h3>After</h3>
            <img src={photoPng} alt="After" />
          </div>
        </div>
      </section>

      <section className="page">
        <SectionHeader
          tag="Why BgSnip"
          title="Everything You Need"
          subtitle="Fast, accurate, and completely free to start."
        />
        <div className="card-container">
          <div className="card">
            <img
              src="/images/icon-speed.png"
              alt="Speed"
              onError={(e) =>
                ((e.target as HTMLImageElement).style.display = "none")
              }
            />
            <h3>Lightning Fast</h3>
            <p>Background removed in under 3 seconds using our cutting-edge AI model.</p>
          </div>
          <div className="card">
            <img
              src="/images/icon-quality.png"
              alt="Quality"
              onError={(e) =>
                ((e.target as HTMLImageElement).style.display = "none")
              }
            />
            <h3>HD Quality</h3>
            <p>Export up to 4K resolution with pixel-perfect edges and fine hair detail.</p>
          </div>
          <div className="card">
            <img
              src="/images/icon-formats.png"
              alt="Formats"
              onError={(e) =>
                ((e.target as HTMLImageElement).style.display = "none")
              }
            />
            <h3>All Formats</h3>
            <p>Supports JPG, PNG, WebP, HEIC and more. Download as transparent PNG.</p>
          </div>
          <div className="card">
            <img
              src="/images/icon-batch.png"
              alt="Batch"
              onError={(e) =>
                ((e.target as HTMLImageElement).style.display = "none")
              }
            />
            <h3>Batch Processing</h3>
            <p>Remove backgrounds from hundreds of images at once with our Pro plan.</p>
          </div>
        </div>
      </section>

      <section className="page how-section">
        <SectionHeader tag="Steps" title="How It Works" />
        <div className="card-container">
          <div className="card">
            <h3>① Upload</h3>
            <p>Drag and drop your image or click to browse. Any format works.</p>
          </div>
          <div className="card">
            <h3>② Process</h3>
            <p>Our AI analyses and separates the subject from the background instantly.</p>
          </div>
          <div className="card">
            <h3>③ Download</h3>
            <p>Save your transparent PNG and use it anywhere — no watermarks.</p>
          </div>
        </div>
      </section>

      <section className="hero-section cta-section">
        <h2>Ready to Try It?</h2>
        <p>No account required for your first 3 images.</p>
        <div className="hero-actions">
          <button
            className="lg-button"
            onClick={() => (window.location.href = "/services")}
          >
            ✨ Start Now — It's Free
          </button>
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/services" element={<Services />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}