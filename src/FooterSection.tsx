import './FooterSection.css'

function FooterSection() {
  return (
    <footer className="footer">
      <div className="section footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__brand-row">
              <span className="footer__logo" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="1.5" y="1.5" width="21" height="21" rx="7" fill="#37A145" />
                  <path
                    d="M8 13.5C8 10.74 10.24 8.5 13 8.5H16.2C15.88 11.76 13.16 14.3 9.86 14.3H8V13.5Z"
                    stroke="#E9F7EC"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="footer__name">NutriScan</span>
            </div>
            <p>Personal nutrition plans based on AI analysis of your body.</p>
          </div>

          <nav className="footer__col" aria-label="Navigation">
            <h3>Navigation</h3>
            <a href="#how-it-works">How it works</a>
            <a href="#nutritionist">Technology</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="footer__col">
            <h3>Documents</h3>
            <a
              href="https://docs.google.com/document/d/195F-F1FnvYhJrSAv6yNNh8ZR10khf6tpu-MWxeL9st0/edit?tab=t.0"
              target="_blank"
              rel="noreferrer"
            >
              Privacy Policy
            </a>
            <a
              href="https://docs.google.com/document/d/1TOT0pCYPori4p4MS2s5xxgu9e_DGkbw612-G5HDkIjM/edit?tab=t.0"
              target="_blank"
              rel="noreferrer"
            >
              Terms of Use
            </a>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading-as-link">
              <a href="https://mobilemed.ai/" target="_blank" rel="noreferrer">
                MobileMed.AI
              </a>
            </h3>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 MobileMed.AI. All rights reserved.</span>
          <span>
            NutriScan, developed by{' '}
            <a href="https://mobilemed.ai/" target="_blank" rel="noreferrer">
              MobileMed.AI
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}

export default FooterSection
