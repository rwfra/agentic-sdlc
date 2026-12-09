import './App.css'

const steps = [
  {
    number: '01',
    time: 'First, when you’re ready',
    title: 'Find the right support',
    items: [
      'If the death was unexpected or someone needs urgent help, call 911. If it was expected at home, follow the care team’s instructions.',
      'Let a family member, friend, or someone you trust know what has happened. You do not have to make every decision alone.',
      'If your loved one was in a hospital or care facility, ask the staff what happens next.',
    ],
    link: {
      href: 'https://myhealth.alberta.ca/palliative-care/resources/final-days/when-death-happens',
      text: 'Read about an expected death at home',
    },
  },
  {
    number: '02',
    time: 'In the coming days',
    title: 'Make arrangements',
    items: [
      'Contact a funeral home or cremation provider. They can help with transportation, paperwork, and the next decisions.',
      'Look for any written wishes or prepaid arrangements. Ask about burial or cremation, a gathering, and any cultural or spiritual traditions you want to honour.',
      'Ask for an itemized estimate before agreeing to services. Take the time you need to ask questions or compare options.',
    ],
    link: {
      href: 'https://open.alberta.ca/publications/guide-to-completing-alss-funeral-benefits-application',
      text: 'Explore Alberta funeral benefits',
    },
    note: 'If paying for a funeral is difficult, ask about eligibility for financial help before making arrangements.',
  },
  {
    number: '03',
    time: 'When you feel able',
    title: 'Take care of paperwork',
    items: [
      'Ask the funeral provider about registering the death and getting proof of death. Different organizations may ask for different documents.',
      'Find the will and identify the person responsible for the estate. Keep important documents and funeral receipts together.',
      'Notify government programs, banks, insurers, and other organizations as appropriate. Some benefits may need to be stopped or applied for.',
    ],
    link: {
      href: 'https://www.canada.ca/en/services/life-events/death.html',
      text: 'See the Government of Canada’s guide',
    },
  },
]

function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true">✳</span>
            <span>Here for you <small>Alberta</small></span>
          </a>
          <a className="header-link" href="#support">Find support <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-copy">
            <p className="eyebrow">A GENTLE GUIDE FOR ALBERTANS</p>
            <h1>You don’t have to do this alone.</h1>
            <p className="hero-description">
              If someone close to you has died, we’re so sorry. There is a lot to take in.
              We’re here to help you find your next step, at your own pace.
            </p>
            <a className="primary-link" href="#next-steps">See the next steps <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-aside">
            <span className="aside-symbol" aria-hidden="true">✳</span>
            <p>One step at a time.</p>
            <span>There is no need to do everything today.</span>
          </div>
        </section>

        <section className="guide" id="next-steps" aria-labelledby="guide-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A PLACE TO BEGIN</p>
              <h2 id="guide-title">What to do next</h2>
            </div>
            <p>Every situation is different. Start wherever feels right, and ask someone you trust to help.</p>
          </div>

          <div className="step-list">
            {steps.map((step) => (
              <article className="step-card" key={step.number}>
                <div className="step-number" aria-hidden="true">{step.number}</div>
                <div className="step-content">
                  <p className="step-time">{step.time}</p>
                  <h3>{step.title}</h3>
                  <ul>
                    {step.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  {step.note && <p className="step-note">{step.note}</p>}
                  <a className="resource-link" href={step.link.href}>
                    {step.link.text} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="support" id="support" aria-labelledby="support-title">
          <div>
            <p className="eyebrow">YOU MATTER, TOO</p>
            <h2 id="support-title">Support is here for you.</h2>
            <p>Grief can feel different for everyone. Reach out to someone you trust, or connect with local services for help finding support.</p>
          </div>
          <div className="support-action">
            <p>Not sure who to call?</p>
            <p>Call <a href="tel:211">211</a> for help finding community and social services in Alberta.</p>
            <a className="resource-link" href="https://ab.211.ca/">Explore 211 Alberta <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>

      <footer>
        <p>Made with care for Alberta families.</p>
        <p>This guide is general information, not legal or medical advice. For an emergency, call 911.</p>
      </footer>
    </>
  )
}

export default App
