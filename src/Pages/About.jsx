
import { useNavigate } from 'react-router-dom'
import './About.css'

function About() {
  const navigate = useNavigate()

  return (
    <main>
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="section-badge light">OUR STORY</span>
          <h1>Built for the Backbone of the Economy</h1>
          <p>SME App was born out of a simple observation — small and medium enterprises are the engine of emerging markets, yet they are consistently underserved by technology. We set out to change that.</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-mission">
        <div className="mission-card">
          <div className="mission-icon">🎯</div>
          <h3>Our Mission</h3>
          <p>To empower small and medium-sized enterprises with affordable, integrated digital tools that drive growth, efficiency, and visibility in emerging markets.</p>
        </div>
        <div className="mission-divider"></div>
        <div className="mission-card">
          <div className="mission-icon">🔭</div>
          <h3>Our Vision</h3>
          <p>A future where every SME — regardless of size or location — has access to enterprise-grade tools that help them compete, scale, and thrive.</p>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="about-values">
        <div className="section-header">
          <span className="section-badge">WHAT WE STAND FOR</span>
          <h2>Our Value Proposition</h2>
          <p>Everything we build is guided by what SMEs actually need to grow.</p>
        </div>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">📈</div>
            <h3>Digital Growth</h3>
            <p>Helping SMEs grow through powerful digital tools that were previously only available to large corporations.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">👁️</div>
            <h3>Visibility & Exposure</h3>
            <p>Giving businesses the platform and presence they need to be discovered, trusted, and chosen by more customers.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🏅</div>
            <h3>Credibility</h3>
            <p>Building trust through professional tools, verified records, and transparent operations that inspire customer confidence.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🔗</div>
            <h3>Supplier Connections</h3>
            <p>Connecting SMEs to reliable suppliers and business partners to reduce costs and strengthen supply chains.</p>
          </div>
        </div>
      </section>

      {/* Revenue Model */}
      <section className="about-model">
        <div className="about-model-content">
          <div className="section-header" style={{ textAlign: 'left', margin: '0 0 2.5rem' }}>
            <span className="section-badge">BUSINESS MODEL</span>
            <h2>How We Sustain & Scale</h2>
            <p>A fair, flexible model designed to grow with your business.</p>
          </div>
          <div className="model-list">
            <div className="model-item">
              <span className="model-tag">Free</span>
              <div>
                <h4>Freemium Model</h4>
                <p>Access core features at no cost — get started with zero risk.</p>
              </div>
            </div>
            <div className="model-item">
              <span className="model-tag">Paid</span>
              <div>
                <h4>Subscription Plans</h4>
                <p>Unlock advanced features with affordable paid tiers built for growing businesses.</p>
              </div>
            </div>
            <div className="model-item">
              <span className="model-tag">Network</span>
              <div>
                <h4>Supplier Connections</h4>
                <p>Connect to verified suppliers through our marketplace and reduce procurement costs.</p>
              </div>
            </div>
            <div className="model-item">
              <span className="model-tag">Revenue</span>
              <div>
                <h4>Transaction Fees & Partner Services</h4>
                <p>Small fees on transactions and partner commissions keep the platform sustainable.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="about-model-stats">
          <div className="model-stat">
            <h3>500+</h3>
            <p>Businesses Onboarded</p>
          </div>
          <div className="model-stat">
            <h3>36</h3>
            <p>States Covered</p>
          </div>
          <div className="model-stat">
            <h3>₦2B+</h3>
            <p>Transactions Processed</p>
          </div>
          <div className="model-stat">
            <h3>99.5%</h3>
            <p>Uptime Guarantee</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>Ready to Join the SME Revolution?</h2>
        <p>Start free today and see why hundreds of Nigerian businesses trust SME App.</p>
        <div className="cta-buttons">
          <button className="btn-primary cta-btn" onClick={() => navigate('/contact')}>Get in Touch</button>
          <button className="btn-outline-hero cta-btn" onClick={() => navigate('/')}>Learn More</button>
        </div>
      </section>
    </main>
  )
}

export default About