import { useEffect, useRef } from 'react'
import { navigate } from '../prefs.js'

export default function About() {
  const headingRef = useRef(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <main id="main-content" role="main" className="page-shell">
      <article className="tactile-card contact-card" aria-labelledby="about-heading">
        <div className="mcq-top-row">
          <span className="step-badge">About Us</span>
          <span className="branch-badge">Lions Services Inc.</span>
        </div>

        <h1 id="about-heading" ref={headingRef} tabIndex={-1} className="contact-title">
          Empowering Blind &amp; Low-Vision Individuals
        </h1>

        <p className="intro readable">
          Lions Services Inc. builds adaptive, self-guided assistive technology evaluations that replace paper-heavy, 3-hour clinical intakes with a comfortable experience you can complete in under 40 minutes.
        </p>

        <section className="contact-info-panel" aria-labelledby="about-steps-heading">
          <h2 id="about-steps-heading" className="panel-subheading">How the Evaluation Works</h2>
          <dl className="contact-dl">
            <div>
              <dt>1. Visual Comfort Calibration</dt>
              <dd>
                We begin with a quick 20/70 acuity triage and customize text size, high-contrast dark or light themes, and cursor visibility to match your needs.
              </dd>
            </div>
            <div>
              <dt>2. Adaptive Branching Assessment</dt>
              <dd>
                Choose between the Personal Independence track (daily tasks, kitchen, mail, mobility) or the Career &amp; Employment track (office assistive software and Lions Services tactile manufacturing pathways).
              </dd>
            </div>
            <div>
              <dt>3. Tailored Recommendations &amp; Staff Handoff</dt>
              <dd>
                Review your matched assistive tools, share quick feedback, and send your evaluation summary to our Charlotte, NC specialists for an in-person trial.
              </dd>
            </div>
          </dl>
        </section>

        <div className="actions">
          <button type="button" className="tactile-btn secondary-btn" onClick={() => navigate('/')}>
            ← Back to Home
          </button>
          <button type="button" className="tactile-btn primary-btn" onClick={() => navigate('/contact')}>
            Contact Us &amp; Schedule Review →
          </button>
        </div>
      </article>
    </main>
  )
}
