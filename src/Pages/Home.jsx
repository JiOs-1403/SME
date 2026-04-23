import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate()
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">BUSINESS MANAGEMENT PLATFORM</span>
          <h1>SME App — Empowering Small & Medium Enterprises</h1>
          <p>
            Introducing SME App, your all-in-one business management platform
            designed to streamline operations for small and medium-sized
            enterprises.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Get Started</button>
            <button
              className="btn-outline-hero"
              onClick={() => navigate("/about")}
            >
              Learn More
            </button>
          </div>
        </div>

        <div className="hero-card">
          <div className="card-header">
            <span className="card-label">BUSINESS OVERVIEW</span>
            <span className="card-live">LIVE</span>
          </div>
          <div className="card-stat-main">
            <h2>₦4.8M</h2>
            <p>Total Revenue</p>
            <span className="card-growth">+12.5%</span>
          </div>
          <div className="card-divider"></div>
          <div className="card-stats-row">
            <div className="card-stat">
              <span className="stat-value">1,240</span>
              <span className="stat-label">Active Users</span>
            </div>
            <div className="card-stat">
              <span className="stat-value">98%</span>
              <span className="stat-label">Uptime</span>
            </div>
            <div className="card-stat">
              <span className="stat-value">36</span>
              <span className="stat-label">States</span>
            </div>
          </div>
        </div>
      </section>

      <section className="hero-metrics">
        <div className="metric">
          <h3>99.5%</h3>
          <p>Uptime Guarantee</p>
        </div>
        <div className="metric">
          <h3>₦2B+</h3>
          <p>Transactions Processed</p>
        </div>
        <div className="metric">
          <h3>99.9%</h3>
          <p>System Reliability</p>
        </div>
        <div className="metric">
          <h3> {"<"}5s</h3>
          <p>Report Generation</p>
        </div>
      </section>

      <section className="problems">
        <div className="section-header">
          <span className="section-badge">THE MARKET PROBLEM</span>
          <h2>Disconnected Operations Stifle Growth</h2>
          <p>
            Small and medium-sized enterprises today face a critical challenge:
            a fragmented technology landscape. They often rely on numerous
            disconnected tools, leading to significant inefficiencies and
            inflated operational overhead.
          </p>
        </div>

        <div className="problems-grid">
          <div className="problem-card">
            <div className="problem-icon">🧩</div>
            <h3>Fragmented Tools</h3>
            <p>
              SMEs juggle multiple disparate software solutions for different
              functions, creating costly data silos across their business.
            </p>
            <div className="solution-tag">✓ Unified platform</div>
          </div>
          <div className="problem-card">
            <div className="problem-icon">⏳</div>
            <h3>Inefficiency & High Overhead</h3>
            <p>
              Lack of integration leads to wasted time and resources, inflating
              operational overhead and slowing down teams.
            </p>
            <div className="solution-tag">✓ Streamlined operations</div>
          </div>
          <div className="problem-card">
            <div className="problem-icon">🔄</div>
            <h3>Complex Workflows</h3>
            <p>
              Manual data transfer and reconciliation slow down operations,
              burying teams in repetitive tasks instead of driving growth.
            </p>
            <div className="solution-tag">✓ Automated workflows</div>
          </div>
          <div className="problem-card">
            <div className="problem-icon">💸</div>
            <h3>Affordable Solution Gap</h3>
            <p>
              Emerging markets lack integrated, cost-effective options tailored
              to the unique needs of growing SMEs.
            </p>
            <div className="solution-tag">✓ Built for SMEs</div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="section-header">
          <span className="section-badge">CORE FEATURES</span>
          <h2>Empowering Every Aspect of Your Business</h2>
          <p>
            From managing financial transactions to tracking customer
            interactions and overseeing your workforce — all in one platform.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🧾</div>
            <h3>Accounting & Billing</h3>
            <p>
              Manage invoices, track expenses, and generate comprehensive
              financial reports with ease.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📦</div>
            <h3>Inventory Management</h3>
            <p>
              Monitor stock levels, manage supplier relationships, and receive
              automated low-stock alerts.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Customer Relationship Management</h3>
            <p>
              Maintain detailed customer records, track interactions, and
              process payments efficiently.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Staff & Task Management</h3>
            <p>
              Assign role-based permissions, track employee activities, and
              manage tasks effectively.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Security & Compliance</h3>
            <p>
              AES-256 encryption, 2FA, role-based access control, and GDPR-style
              data protection built in.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💳</div>
            <h3>Payment Integrations</h3>
            <p>
              Securely process transactions via Paystack and Flutterwave with
              multi-currency support.
            </p>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <div className="section-header">
          <span className="section-badge">HOW IT WORKS</span>
          <h2>Up and Running in 4 Simple Steps</h2>
          <p>
            Most tasks on SME App are completed in four steps or fewer —
            designed for speed, simplicity, and efficiency.
          </p>
        </div>

        <div className="steps">
          <div className="step">
            <div className="step-number">01</div>
            <div className="step-content">
              <h3>Create Your Account</h3>
              <p>
                Sign up in minutes and set up your business profile. Choose
                between our web dashboard or mobile app — both sync in real
                time.
              </p>
            </div>
          </div>
          <div className="step-connector"></div>
          <div className="step">
            <div className="step-number">02</div>
            <div className="step-content">
              <h3>Configure Your Modules</h3>
              <p>
                Select the tools your business needs — Accounting, Inventory,
                CRM, or Staff Management. Add your team and assign role-based
                permissions.
              </p>
            </div>
          </div>
          <div className="step-connector"></div>
          <div className="step">
            <div className="step-number">03</div>
            <div className="step-content">
              <h3>Integrate & Connect</h3>
              <p>
                Connect your payment gateways like Paystack and Flutterwave, set
                up notifications, and import your existing data seamlessly.
              </p>
            </div>
          </div>
          <div className="step-connector"></div>
          <div className="step">
            <div className="step-number">04</div>
            <div className="step-content">
              <h3>Grow Your Business</h3>
              <p>
                Monitor real-time analytics, generate reports, manage your team,
                and make data-driven decisions — all from one unified platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="section-header">
          <span className="section-badge">TESTIMONIALS</span>
          <h2>Trusted by Businesses Across Nigeria</h2>
          <p>
            See what small and medium enterprise owners are saying about SME
            App.
          </p>
        </div>

        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="quote-mark">"</div>
            <p>
              SME App completely transformed how we manage our inventory. What
              used to take hours now takes minutes. The real-time sync between
              web and mobile is a game changer.
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">AO</div>
              <div>
                <h4>Adeola Okafor</h4>
                <span>Owner, Okafor Supermart — Lagos</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card featured">
            <div className="quote-mark">"</div>
            <p>
              Before SME App, we were juggling 5 different tools. Now everything
              — accounting, staff management, customer records — lives in one
              place. Our overhead dropped significantly.
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">BM</div>
              <div>
                <h4>Babatunde Mustapha</h4>
                <span>CEO, BM Logistics Ltd — Abuja</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="quote-mark">"</div>
            <p>
              The Paystack integration made collecting payments seamless. Our
              customers love the experience and we love the real-time financial
              reports. Highly recommended for any SME.
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">CN</div>
              <div>
                <h4>Chioma Nwosu</h4>
                <span>Founder, CN Fashion Hub — Enugu</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="cta-content">
          <h2>Ready to Streamline Your Business?</h2>
          <p>
            Join hundreds of Nigerian SMEs already growing with SME App. Start
            free, scale as you grow.
          </p>
          <div className="cta-buttons">
            <button className="btn-primary cta-btn">
              Get Started for Free
            </button>
            <button className="btn-outline-hero cta-btn">Book a Demo</button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
