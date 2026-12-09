import { useEffect, useState } from 'react'
import { SECTIONS, ALL_STEP_IDS } from './steps.js'
import './App.css'

const STORAGE_KEY = 'gentle-steps-done'

function loadDone() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved.filter((id) => ALL_STEP_IDS.includes(id)) : []
  } catch {
    return []
  }
}

function App() {
  const [done, setDone] = useState(loadDone)
  const [activeTab, setActiveTab] = useState('after-a-death')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(done))
    } catch {
      // Progress simply will not be remembered if storage is unavailable.
    }
  }, [done])

  const toggle = (id) =>
    setDone((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    )

  const nextStep = SECTIONS.flatMap((s) => s.steps).find((s) => !done.includes(s.id))

  return (
    <main className="app">
      <nav className="support-tabs" aria-label="Support topics">
        <button
          type="button"
          aria-pressed={activeTab === 'after-a-death'}
          onClick={() => setActiveTab('after-a-death')}
        >
          After a death
        </button>
        <button
          type="button"
          aria-pressed={activeTab === 'wildfire'}
          onClick={() => setActiveTab('wildfire')}
        >
          Wildfire help
        </button>
      </nav>

      {activeTab === 'wildfire' ? (
        <div className="wildfire">
          <header className="hero">
            <h1>Wildfire help in Alberta</h1>
            <p>Start here. Follow local emergency instructions.</p>
          </header>

          <section className="wildfire-emergency" aria-labelledby="wildfire-emergency-title">
            <p className="wildfire-label">Immediate danger</p>
            <h2 id="wildfire-emergency-title">
              Call <a href="tel:911">911</a> if you or someone else is in immediate danger.
            </h2>
          </section>

          <section className="wildfire-order" aria-labelledby="wildfire-order-title">
            <h2 id="wildfire-order-title">Under an evacuation order?</h2>
            <p>Leave now. Do not wait for another alert or for this page to update.</p>
            <a
              className="wildfire-button"
              href="https://www.emergencyalert.alberta.ca/"
              target="_blank"
              rel="noreferrer"
            >
              Check Alberta Emergency Alerts
            </a>
          </section>

          <section className="wildfire-map" aria-labelledby="wildfire-map-title">
            <h2 id="wildfire-map-title">Check current wildfire activity</h2>
            <p>View Alberta’s official map for wildfire locations and status.</p>
            <a
              href="https://experience.arcgis.com/experience/0e45bd0ef9814d5e9ec3f87900a4cfe9"
              target="_blank"
              rel="noreferrer"
            >
              Open the Alberta Wildfire map
            </a>
          </section>
          <p className="wildfire-note">
            Use instructions from local authorities if information differs.
          </p>
        </div>
      ) : (
        <>
          <header className="hero">
            <h1>We are so sorry for your loss.</h1>
            <p>
              You do not have to figure this out alone. Here is a calm, step-by-step
              guide for families in Alberta. Go at your own pace.
            </p>
          </header>

          <section className="next" aria-live="polite">
            {nextStep ? (
              <>
                <h2>Your next step</h2>
                <p className="next-title">{nextStep.title}</p>
                <p>{nextStep.help}</p>
                <button type="button" onClick={() => toggle(nextStep.id)}>
                  I have done this
                </button>
              </>
            ) : (
              <>
                <h2>You have done everything on this list.</h2>
                <p>Be gentle with yourself. Reach out to people who care about you.</p>
              </>
            )}
            <p className="progress">
              {done.length} of {ALL_STEP_IDS.length} steps complete
            </p>
          </section>

          {SECTIONS.map((section) => (
            <section key={section.id} className="section">
              <h2>{section.title}</h2>
              <p className="intro">{section.intro}</p>
              <ul>
                {section.steps.map((step) => (
                  <li key={step.id}>
                    <label>
                      <input
                        type="checkbox"
                        checked={done.includes(step.id)}
                        onChange={() => toggle(step.id)}
                      />
                      <span>{step.title}</span>
                    </label>
                    <details>
                      <summary>More help</summary>
                      <p>{step.help}</p>
                    </details>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <footer className="support">
            <p>
              Need someone to talk to? Call or text <strong>988</strong> (Canada&rsquo;s
              Suicide Crisis Helpline) or dial <strong>211</strong> for local support
              services in Alberta, any time.
            </p>
            <p className="disclaimer">
              This guide is general information, not legal advice. Confirm details with
              your funeral director, Service Canada or the Alberta government.
            </p>
          </footer>
        </>
      )}
    </main>
  )
}

export default App
