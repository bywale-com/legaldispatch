import { useState, type FormEvent } from 'react'
import './App.css'

type View = 'login' | 'home' | 'intake'

type IconProps = {
  className?: string
}

function PlusIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      stroke="currentColor"
      fill="none"
      strokeWidth={1.9}
      strokeLinecap="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}

function IntakeIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      stroke="currentColor"
      fill="none"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 9h16v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <path d="M9 5l3 3 3-3" />
      <path d="M12 8V3" />
    </svg>
  )
}

function AnalysisIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      stroke="currentColor"
      fill="none"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="5" />
      <path d="M15.5 15.5 20 20" />
    </svg>
  )
}

function CaseIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      stroke="currentColor"
      fill="none"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 7h4l-3 7a3 3 0 0 1-3-3z" />
      <path d="M19 7h-4l3 7a3 3 0 0 0 3-3z" />
      <path d="M4 4h16" />
      <path d="M12 4v16" />
    </svg>
  )
}

function OperationsIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      stroke="currentColor"
      fill="none"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 13.5 9.5 8 12 10.5 6.5 16z" />
      <path d="M14 6.5 16.5 4 20 7.5 17.5 10" />
      <path d="M4 20h16" />
    </svg>
  )
}

function AllToolsIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      stroke="currentColor"
      fill="none"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="4" width="6" height="6" rx="1" />
      <rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" />
      <rect x="14" y="14" width="6" height="6" rx="1" />
    </svg>
  )
}

function SettingsIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      stroke="currentColor"
      fill="none"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M4.9 12a7.1 7.1 0 0 1 .1-1l-1.7-1.3 1.6-2.7 2 0.5a7.1 7.1 0 0 1 1.3-0.8L8.7 3h3.1l0.5 2.7a7.1 7.1 0 0 1 1.3 0.8l2-0.5 1.6 2.7-1.7 1.3a7.1 7.1 0 0 1 0 2l1.7 1.3-1.6 2.7-2-0.5a7.1 7.1 0 0 1-1.3 0.8L11.8 21H8.7l-0.5-2.7a7.1 7.1 0 0 1-1.3-0.8l-2 0.5-1.6-2.7 1.7-1.3a7.1 7.1 0 0 1-0.1-1z" />
    </svg>
  )
}

function BellIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      stroke="currentColor"
      fill="none"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 18h6" />
      <path d="M6 10a6 6 0 0 1 12 0c0 4 1.5 6 1.5 6H4.5S6 14 6 10z" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </svg>
  )
}

function HelpIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      stroke="currentColor"
      fill="none"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="8" />
      <path d="M10.7 9.3a1.5 1.5 0 0 1 2.6 1c0 1-0.8 1.4-1.3 1.8-.4.3-.7.6-.7 1.2V14" />
      <path d="M12 17h.01" />
    </svg>
  )
}

function App() {
  const [view, setView] = useState<View>('login')

  if (view === 'home') {
    return <HomePage onNewIntake={() => setView('intake')} />
  }

  if (view === 'intake') {
    return <IntakePage onBack={() => setView('home')} />
  }

  return <LoginPage onLoggedIn={() => setView('home')} />
}

type LoginPageProps = {
  onLoggedIn: () => void
}

function LoginPage({ onLoggedIn }: LoginPageProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')
    const password = formData.get('password')

    // For now we just log the values; hook this up to real auth later.
    console.log('Login attempt', { email, password })
    onLoggedIn()
  }

  return (
    <div className="page">
      <div className="page-left">
        <header className="page-header">
          <div className="logo-mark">
            <img src="/email_logo.png" alt="LegalDispatch logo" />
          </div>
          <div className="app-chip">
            <span className="chip-label">You are signing into</span>
            <span className="chip-app">LegalDispatch</span>
          </div>
        </header>

        <main className="page-main">
          <div className="login-panel">
            <h1 className="login-title">Log into your account</h1>

            <form className="login-form" onSubmit={handleSubmit}>
              <label className="field">
                <span className="field-label">Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="field-input"
                />
              </label>

              <label className="field">
                <span className="field-label">Password</span>
                <input
                  type="password"
                  name="password"
                  required
                  placeholder="••••••••"
                  className="field-input"
                />
              </label>

              <button type="submit" className="primary-button">
                Log in
              </button>
            </form>

            <p className="support-text">
              Forgot your password?{' '}
              <a href="#" className="link">
                Reset it
              </a>
            </p>
          </div>
        </main>
      </div>

      <div className="page-right">
        <div className="hero-light" />
        <div className="hero-mark" />
      </div>
    </div>
  )
}

type HomePageProps = {
  onNewIntake: () => void
}

function HomePage({ onNewIntake }: HomePageProps) {
  const [isCreateOpen, setIsCreateOpen] = useState(false)

  return (
    <div className="app-shell">
      <aside className="side-nav">
        <div className="side-nav-top">
          <div className="side-logo">
            <img src="/email_logo.png" alt="LegalDispatch logo" />
          </div>

          <nav className="side-nav-items" aria-label="Main navigation">
            <button
              className="side-nav-item side-nav-item-primary"
              aria-label="Create new"
              type="button"
              onClick={() => setIsCreateOpen(true)}
            >
              <PlusIcon className="side-nav-icon" />
            </button>
            <button
              className="side-nav-item"
              aria-label="Intake & Engagement"
              type="button"
            >
              <IntakeIcon className="side-nav-icon" />
            </button>
            <button
              className="side-nav-item"
              aria-label="Analysis & Conflict"
              type="button"
            >
              <AnalysisIcon className="side-nav-icon" />
            </button>
            <button
              className="side-nav-item"
              aria-label="Case Acquisition"
              type="button"
            >
              <CaseIcon className="side-nav-icon" />
            </button>
            <button
              className="side-nav-item"
              aria-label="Operations & Compliance"
              type="button"
            >
              <OperationsIcon className="side-nav-icon" />
            </button>
          </nav>
        </div>

        <div className="side-nav-bottom" aria-label="Secondary navigation">
          <button
            className="side-nav-item"
            aria-label="Notifications"
            type="button"
          >
            <BellIcon className="side-nav-icon" />
          </button>
          <button
            className="side-nav-item"
            aria-label="Help & Support"
            type="button"
          >
            <HelpIcon className="side-nav-icon" />
          </button>
          <button
            className="side-nav-item"
            aria-label="Settings"
            type="button"
          >
            <SettingsIcon className="side-nav-icon" />
          </button>
        </div>
      </aside>

      <main className="app-main">
        <section className="tools-window" aria-label="All tools">
          <header className="tools-header">
            <div>
              <h1 className="tools-title">Legal Dispatch Command Center</h1>
              <p className="tools-subtitle">
                Search, manage, and access all intake, conflict check, and routing tools.
              </p>
            </div>

            <div className="tools-header-right">
              <div className="profile-circle">O</div>
              <button className="window-close" aria-label="Close tools window">
                ×
              </button>
            </div>
          </header>

          <div className="tools-search-row">
            <input
              type="search"
              className="tools-search"
              placeholder="Search all tools for keywords"
            />
          </div>

          <div className="tools-body">
            <section className="tools-column">
              <h2 className="tools-heading">
                <AllToolsIcon className="tools-heading-icon" />
                <span>All Tools</span>
              </h2>
              <div className="pill-row">
                <span className="pill">Intake Inbox</span>
                <span className="pill">Lead Triage Center</span>
                <span className="pill">Conflict Check Reports</span>
                <span className="pill">Intake Performance</span>
                <span className="pill">Trust &amp; Compliance</span>
              </div>

              <h2 className="tools-heading">
                <IntakeIcon className="tools-heading-icon" />
                <span>Intake &amp; Engagement</span>
              </h2>
              <ul className="tools-list">
                <li>Intake Inbox</li>
                <li>Case Planner</li>
                <li>Lead Triage Center</li>
                <li>Live Queue Dashboard</li>
                <li>Client Documents</li>
              </ul>

              <h2 className="tools-heading">
                <AnalysisIcon className="tools-heading-icon" />
                <span>Analysis &amp; Conflict</span>
              </h2>
              <ul className="tools-list">
                <li>Conflict Check Reports</li>
                <li>Conversion Insights</li>
                <li>Intake Performance</li>
                <li>Geographic Distribution</li>
              </ul>
            </section>

            <section className="tools-column">
              <h2 className="tools-heading">
                <CaseIcon className="tools-heading-icon" />
                <span>Case Acquisition</span>
              </h2>
              <p className="tools-link-line">Manage inflow across all lead sources.</p>
              <ul className="tools-list">
                <li>Lead Source Manager</li>
                <li>Intake Form Builder</li>
                <li>Campaign Tracking</li>
                <li>Partner Referral Hub</li>
              </ul>
            </section>

            <section className="tools-column">
              <h2 className="tools-heading">
                <OperationsIcon className="tools-heading-icon" />
                <span>Operations &amp; Compliance</span>
              </h2>
              <ul className="tools-list">
                <li>Trust &amp; Compliance</li>
                <li>Business Settings</li>
                <li>Billing &amp; Cost-per-Lead</li>
                <li>Brand Safety</li>
              </ul>

              <h2 className="tools-heading">Partner &amp; Referral</h2>
              <ul className="tools-list">
                <li>Partner Referral Hub</li>
                <li>External Partner Reporting</li>
              </ul>
            </section>
          </div>
        </section>
      </main>

      {isCreateOpen && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Create new"
          onClick={() => setIsCreateOpen(false)}
        >
          <div
            className="modal-card"
            onClick={(event) => event.stopPropagation()}
          >
            <header className="modal-header">
              <span className="modal-title">Create new</span>
              <button
                type="button"
                className="modal-close"
                aria-label="Close create modal"
                onClick={() => setIsCreateOpen(false)}
              >
                ×
              </button>
            </header>

            <div className="modal-body">
              <button
                type="button"
                className="modal-list-item"
                onClick={() => {
                  setIsCreateOpen(false)
                  onNewIntake()
                }}
              >
                New Intake
              </button>
              <button type="button" className="modal-list-item">
                New Case
              </button>
              <button type="button" className="modal-list-item">
                New Conflict Check
              </button>
              <button type="button" className="modal-list-item">
                New Partner Referral
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

type IntakePageProps = {
  onBack: () => void
}

function IntakePage({ onBack }: IntakePageProps) {
  const today = new Date()
  const todayLabel = today.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="intake-page">
      <header className="intake-topbar">
        <div className="intake-topbar-left">
          <button
            type="button"
            className="intake-back"
            onClick={onBack}
          >{`←`}</button>
          <span className="intake-brand">LegalDispatch</span>
        </div>
        <div className="intake-topbar-center">
          <input
            type="search"
            className="intake-search"
            placeholder="Search matters, contacts, or intakes"
          />
        </div>
        <div className="intake-topbar-right">
          <button type="button" className="intake-quick-intake">
            Quick Intake
          </button>
        </div>
      </header>

      <main className="intake-main">
        <header className="intake-header">
          <div className="intake-title-block">
            <div className="intake-matter-icon">
              <CaseIcon className="side-nav-icon" />
            </div>
            <div>
              <h1 className="intake-matter-title">Divorce (Colin Macintosh)</h1>
              <button type="button" className="intake-add-label">
                + Add label
              </button>
            </div>
          </div>

          <div className="intake-header-actions">
            <button type="button" className="intake-header-button">
              Matter Options ▾
            </button>
          </div>
        </header>

        <section className="intake-layout">
          <div className="intake-column intake-column-left">
            <section className="intake-card">
              <h2 className="intake-card-title">Matter Details</h2>
              <div className="intake-card-body">
                <div className="intake-field-group">
                  <div className="intake-field-header">
                    <input
                      type="text"
                      defaultValue="Divorce (Colin Macintosh)"
                      className="intake-matter-input"
                    />
                    <button className="intake-field-edit" type="button">
                      ✎
                    </button>
                  </div>
                </div>
                <div className="intake-field">
                  <span className="intake-field-caption">Matter type</span>
                  <select className="intake-select" defaultValue="">
                    <option value="" disabled>
                      Select matter type
                    </option>
                    <option value="pi">Personal Injury</option>
                    <option value="family">Family Law</option>
                    <option value="criminal">Criminal Defense</option>
                    <option value="immigration">Immigration</option>
                  </select>
                </div>
                <div className="intake-field">
                  <span className="intake-field-caption">Assigned to</span>
                  <span className="intake-field-value">Shola Omotayo</span>
                </div>
                <div className="intake-field">
                  <span className="intake-field-caption">Created on</span>
                  <span className="intake-field-value">{todayLabel}</span>
                </div>
                <div className="intake-field">
                  <span className="intake-field-caption">Description</span>
                  <input
                    type="text"
                    className="intake-text-input"
                    placeholder="Add description"
                  />
                </div>
                <div className="intake-field">
                  <span className="intake-field-caption">Location</span>
                  <span className="intake-field-value">Ontario</span>
                </div>
                <button type="button" className="intake-link">
                  + Add custom field
                </button>
              </div>
            </section>

            <section className="intake-card">
              <h2 className="intake-card-title">Contacts</h2>
              <div className="intake-card-body">
                <div className="intake-contact-header">
                  <div className="intake-contact-badge">CM</div>
                  <div className="intake-contact-meta">
                    <button type="button" className="intake-link-strong">
                      Colin Macintosh
                    </button>
                    <span className="intake-contact-tag">PRIMARY</span>
                  </div>
                </div>
                <div className="intake-field">
                  <span className="intake-field-caption">Type</span>
                  <span className="intake-field-value">Client</span>
                </div>
                <div className="intake-field">
                  <span className="intake-field-caption">Source</span>
                  <select className="intake-select" defaultValue="">
                    <option value="" disabled>
                      Select source
                    </option>
                    <option value="referral">Referral</option>
                    <option value="google">Google Search</option>
                    <option value="ads">Paid Ads</option>
                    <option value="tv">TV / Radio</option>
                  </select>
                </div>
                <div className="intake-field">
                  <span className="intake-field-caption">Created on</span>
                  <span className="intake-field-value">{todayLabel}</span>
                </div>
                <button type="button" className="intake-link">
                  Edit tags
                </button>
              </div>
            </section>
          </div>

          <div className="intake-column intake-column-right">
            <section className="intake-card">
              <div className="intake-tabs">
                <button className="intake-tab is-active" type="button">
                  Workflow
                </button>
                <button className="intake-tab" type="button">
                  Notes
                </button>
                <button className="intake-tab" type="button">
                  Emails
                </button>
              </div>

              <div className="intake-progress-bar">
                <div className="intake-progress-fill" />
                <span className="intake-progress-label">3/8 Complete</span>
              </div>

              <div className="intake-add-to-workflow">
                <input
                  type="text"
                  className="intake-add-input"
                  placeholder="Add a single item"
                />
                <span className="intake-add-separator">or</span>
                <input
                  type="text"
                  className="intake-add-input"
                  placeholder="Add a template or email campaign"
                />
              </div>

              <form
                className="intake-filters-form"
                onSubmit={(event) => event.preventDefault()}
              >
                <div className="intake-filters-field">
                  <label className="intake-filters-label">
                    Stage
                    <select className="intake-select" defaultValue="">
                      <option value="" disabled>
                        Any
                      </option>
                      <option value="pending">Pending</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="completed">Completed</option>
                    </select>
                  </label>
                </div>
                <div className="intake-filters-field">
                  <label className="intake-filters-label">
                    Owner
                    <input
                      type="text"
                      className="intake-text-input"
                      placeholder="e.g. Shola Omotayo"
                    />
                  </label>
                </div>
                <div className="intake-filters-field">
                  <label className="intake-filters-label">
                    Date range
                    <input
                      type="text"
                      className="intake-text-input"
                      placeholder="All time"
                    />
                  </label>
                </div>
                <button
                  type="submit"
                  className="primary-button intake-apply-button"
                >
                  Apply
                </button>
              </form>

            </section>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
