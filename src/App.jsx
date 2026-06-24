import { useMemo, useState, useEffect } from 'react'

const LogoIcon = ({ size = 20 }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M4.5 19.5C3 18 3 15.5 4.5 14L14 4.5C15.5 3 18 3 19.5 4.5C21 6 21 8.5 19.5 10L10 19.5C8.5 21 6 21 4.5 19.5Z" />
    <path d="M8.5 15.5L15.5 8.5" />
  </svg>
)

const productTabs = {
  retail: {
    title: 'Retail Billing Software',
    subtitle: 'Built for modern pharmacies that need faster checkout, stronger stock control, and accurate billing.',
    features: [
      'Barcode-based billing with instant prescription workflows',
      'Batch-aware inventory and expiry alerts',
      'Smarter GST-ready invoices and fast reconciliation',
    ],
  },
  wholesale: {
    title: 'Wholesale Distribution Software',
    subtitle: 'Designed for distributors managing bulk orders, multi-warehouse movement, and ledger accuracy.',
    features: [
      'Bulk invoicing with real-time ledger visibility',
      'Warehouse coordination for fast dispatch and replenishment',
      'Centralized control for stock, pricing, and distributor accounts',
    ],
  },
}

const valuePillars = [
  {
    title: 'Compliance-first operations',
    text: 'Stay audit-ready with structured billing, inventory records, and secure reports.',
  },
  {
    title: 'Smart stock management',
    text: 'Track batches, expiry dates, and reorder levels in real time across every location.',
  },
  {
    title: 'Reliable offline use',
    text: 'Keep your store running even in low-connectivity environments with stable workflows.',
  },
  {
    title: 'Faster team productivity',
    text: 'Reduce manual effort and allow your team to focus on service, sales, and growth.',
  },
]

function App() {
  const [activeTab, setActiveTab] = useState('retail')
  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    businessType: 'Retailer',
    phone: '',
    email: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  // Dark/Light Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('mediledger-theme') || 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('mediledger-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const activeProduct = useMemo(() => productTabs[activeTab], [activeTab])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setSubmitted(false)
  }

  const validate = () => {
    const nextErrors = {}
    if (!formData.fullName.trim()) nextErrors.fullName = 'Full name is required.'
    if (!formData.businessName.trim()) nextErrors.businessName = 'Business name is required.'
    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone number is required.'
    } else if (!/^\d{10}$/.test(formData.phone)) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.'
    }
    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmitted(false)
      return
    }
    setErrors({})
    setSubmitted(true)
  }

  return (
    <div className="page-shell">
      {/* Decorative blurry backgrounds */}
      <div className="mesh-decorator-1" aria-hidden="true" />
      <div className="mesh-decorator-2" aria-hidden="true" />

      <header className="topbar">
        <a href="#home" className="brand">
          <span className="brand-badge">
            <LogoIcon size={20} />
          </span>
          <span>MediLedger</span>
        </a>
        <nav className="nav-links">
          <a href="#about">Why us</a>
          <a href="#products">Solutions</a>
          <a href="#contact">Book demo</a>
        </nav>
        <div className="nav-actions">
          <button 
            type="button" 
            className="theme-toggle-btn" 
            onClick={toggleTheme} 
            aria-label="Toggle visual theme"
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="theme-toggle-icon">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="theme-toggle-icon">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </button>
        </div>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Pharma billing software for modern businesses</p>
            <h1>Next-gen billing software that helps <span className="glass-highlight">pharmacies</span> grow faster with secure, compliant operations.</h1>
            <p className="hero-text">
              We build trusted software for retail pharmacies and wholesale distributors to simplify billing, strengthen inventory control, and support long-term growth.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">Book a Free Demo</a>
              <a href="#products" className="btn btn-secondary">Explore Solutions</a>
            </div>
            <div className="hero-badges">
              <span>✅ GST ready</span>
              <span>✅ Expiry alerts</span>
              <span>✅ Offline billing</span>
            </div>
            <div className="hero-metrics">
              <div>
                <strong>10k+</strong>
                <span>Pharmacies supported</span>
              </div>
              <div>
                <strong>99.9%</strong>
                <span>Reliable uptime</span>
              </div>
              <div>
                <strong>30%</strong>
                <span>Faster checkout</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="dashboard-card">
              <div className="dashboard-top">
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
              </div>
              <div className="dashboard-shell">
                <div className="dashboard-main">
                  <div className="dashboard-head">
                    <div>
                      <p className="small-label">Live pharmacy overview</p>
                      <h3>Revenue & stock health</h3>
                    </div>
                    <span className="status-pill">
                      <span className="dot" style={{ width: 6, height: 6, margin: 0 }} /> Online
                    </span>
                  </div>
                  <div className="chart-area">
                    <div className="bar-group">
                      <span style={{ height: '65%' }} />
                      <span style={{ height: '82%' }} />
                      <span style={{ height: '74%' }} />
                      <span style={{ height: '90%' }} />
                      <span style={{ height: '100%' }} />
                    </div>
                    <div className="ring-card">
                      <strong>94%</strong>
                      <span>Stock accuracy</span>
                    </div>
                  </div>
                </div>
                <div className="dashboard-side">
                  <div className="mini-card accent">
                    <p>Today’s billing</p>
                    <strong>₹12.4L</strong>
                  </div>
                  <div className="mini-card">
                    <p>Low stock alerts</p>
                    <strong>9 items</strong>
                  </div>
                  <div className="mini-card">
                    <p>Expiry risk</p>
                    <strong>2 batches</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="section-heading">
            <p className="eyebrow">About MediLedger</p>
            <h2>We simplify <span className="glass-highlight">pharma compliance</span> and billing accuracy without slowing your business down.</h2>
          </div>
          <p className="section-copy">
            Our mission is to make pharmacy operations simpler, safer, and more reliable through accurate invoicing, real-time inventory visibility, and automation that supports growth at every stage.
          </p>
          <div className="pillars-grid">
            {valuePillars.map((pillar) => (
              <article key={pillar.title} className="pillar-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="products" className="products-section">
          <div className="section-heading">
            <p className="eyebrow">Product showcase</p>
            <h2>Choose the workflow that fits your pharmacy or distribution business.</h2>
          </div>

          <div className="tabs-container">
            <div className="tabs">
              <button className={`tab ${activeTab === 'retail' ? 'active' : ''}`} onClick={() => setActiveTab('retail')}>Retail Pharmacy</button>
              <button className={`tab ${activeTab === 'wholesale' ? 'active' : ''}`} onClick={() => setActiveTab('wholesale')}>Wholesale Distribution</button>
            </div>
          </div>

          <div className="product-card">
            <div>
              <p className="eyebrow" style={{ display: 'inline-block', marginBottom: 12 }}>Featured solution</p>
              <h3>{activeProduct.title}</h3>
              <p>{activeProduct.subtitle}</p>
            </div>
            <ul>
              {activeProduct.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-wrapper">
            <div className="contact-intro">
              <p className="eyebrow" style={{ display: 'inline-block', marginBottom: 12 }}>Lead generation</p>
              <h2>Book a tailored demo for your pharmacy or distribution team.</h2>
              <p>Share a few details and our team will reach out with a personalized walkthrough of the platform.</p>
              <ul className="contact-highlights">
                <li>Personalized onboarding plan</li>
                <li>Compliance-focused guidance</li>
                <li>Fast response within 24 hours</li>
              </ul>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <label>
                  <span>Full Name</span>
                  <input name="fullName" placeholder="Enter your full name" value={formData.fullName} onChange={handleChange} />
                  {errors.fullName && <small>{errors.fullName}</small>}
                </label>
                <label>
                  <span>Business / Pharmacy Name</span>
                  <input name="businessName" placeholder="Your pharmacy or company name" value={formData.businessName} onChange={handleChange} />
                  {errors.businessName && <small>{errors.businessName}</small>}
                </label>
                <label>
                  <span>Business Type</span>
                  <select name="businessType" value={formData.businessType} onChange={handleChange}>
                    <option value="Retailer">Retail Pharmacy</option>
                    <option value="Wholesaler">Wholesale Distributor</option>
                  </select>
                </label>
                <label>
                  <span>Phone Number</span>
                  <input name="phone" placeholder="10-digit phone number" value={formData.phone} onChange={handleChange} />
                  {errors.phone && <small>{errors.phone}</small>}
                </label>
                <label className="full-width">
                  <span>Email Address</span>
                  <input name="email" type="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} />
                  {errors.email && <small>{errors.email}</small>}
                </label>
              </div>
              <button type="submit" className="btn btn-primary submit-btn">Request a Consultation</button>
              {submitted && <p className="success-message">Thanks! Your pharmacy demo request is on the way.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <span style={{ color: 'var(--color-primary)', display: 'inline-flex' }}>
            <LogoIcon size={22} />
          </span>
          <strong style={{ marginLeft: 6 }}>MediLedger</strong>
        </div>
        <div className="footer-nav">
          <a href="#home">Home</a>
          <a href="#about">Why us</a>
          <a href="#products">Solutions</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="copyright">
          &copy; {new Date().getFullYear()} MediLedger. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default App
