import { useState } from "react";
import { useNavigate } from "react-router-dom";
import HeroSection from "../../components/HeroSection/page";
import SectionHeader from "../../components/SectionHeader/page";

export default function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const navigate = useNavigate();

  const prices = {
    free: { monthly: "$0", yearly: "$0" },
    pro: { monthly: "$12", yearly: "$115" },
    business: { monthly: "$39", yearly: "$374" },
  };

  const period = billing === "monthly" ? "/mo" : "/yr";

  return (
    <>
      <HeroSection
        tag="Transparent Pricing"
        title="Simple & Fair Plans"
        subtitle="Start free. Upgrade when you need more power."
        extraClassName="pricing-hero"
      >
        <div className="billing-toggle">
          <button
            className="pricing-tab border-button"
            onClick={() => setBilling("monthly")}
          >
            Monthly
          </button>
          <button
            className="pricing-tab border-button"
            onClick={() => setBilling("yearly")}
          >
            Yearly — Save 20%
          </button>
        </div>
      </HeroSection>

      <section className="page pricing-page">
        <div className="card-container pricing-container">

          <div className="pricing-card">
            <h3>Free</h3>
            <p>Perfect for trying out BgSnip.</p>
            <div className="pricing-price">
              <h1>{prices.free[billing]}</h1>
              <span className="price-period">{period}</span>
            </div>
            <ul className="pricing-feature-list">
              <li>✅ 3 images per day</li>
              <li>✅ Up to 1080p output</li>
              <li>✅ No watermark</li>
              <li>✅ PNG download</li>
              <li>❌ Batch processing</li>
              <li>❌ API access</li>
              <li>❌ Priority support</li>
            </ul>
            <button
              className="border-button full-width"
              onClick={() => navigate("/signup")}
            >
              Start Free
            </button>
          </div>

          <div className="pricing-card featured">
            <div className="pricing-header">
              <h3>Pro</h3>
              <span className="section-tag">Most Popular</span>
            </div>
            <p>For creators and professionals.</p>
            <div className="pricing-price">
              <h1>{prices.pro[billing]}</h1>
              <span className="price-period">{period}</span>
            </div>
            <ul className="pricing-feature-list">
              <li>✅ Unlimited images</li>
              <li>✅ Up to 4K output</li>
              <li>✅ No watermark</li>
              <li>✅ PNG download</li>
              <li>✅ Batch processing</li>
              <li>✅ Background replace</li>
              <li>❌ API access</li>
            </ul>
            <button
              className="lg-button full-width"
              onClick={() => navigate("/signup")}
            >
              Get Pro
            </button>
          </div>

          <div className="pricing-card">
            <h3>Business</h3>
            <p>For teams and high-volume use.</p>
            <div className="pricing-price">
              <h1>{prices.business[billing]}</h1>
              <span className="price-period">{period}</span>
            </div>
            <ul className="pricing-feature-list">
              <li>✅ Everything in Pro</li>
              <li>✅ Full API access</li>
              <li>✅ 10 team seats</li>
              <li>✅ Priority support</li>
              <li>✅ SLA guarantee</li>
              <li>✅ Custom integrations</li>
              <li>✅ Analytics dashboard</li>
            </ul>
            <button
              className="border-button full-width"
              onClick={() => navigate("/contact")}
            >
              Contact Sales
            </button>
          </div>

        </div>
      </section>

      <section className="page">
        <SectionHeader tag="FAQ" title="Common Questions" />
        <div className="table-container">
          <table className="faq-table">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Is the free plan really free?</td>
                <td>Yes, forever. No credit card needed.</td>
              </tr>
              <tr>
                <td>Can I cancel my subscription anytime?</td>
                <td>Yes, cancel anytime with no penalty.</td>
              </tr>
              <tr>
                <td>Do you store my images?</td>
                <td>Images are auto-deleted after 1 hour.</td>
              </tr>
              <tr>
                <td>What file types are supported?</td>
                <td>JPG, PNG, WebP, HEIC and more.</td>
              </tr>
              <tr>
                <td>Is there a free trial for Pro?</td>
                <td>Yes, 7-day free trial on Pro plan.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}