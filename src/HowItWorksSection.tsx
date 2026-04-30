import { useEffect, useState } from 'react'
import './HowItWorksSection.css'

function HowItWorksSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  useEffect(() => {
    if (!isVideoOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsVideoOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isVideoOpen])

  return (
    <section className="how-it-works" id="how-it-works">
      <div className="section how-it-works__inner">
        <h2 className="how-it-works__title">See how it works</h2>

        <div className="how-it-works__steps" aria-label="Process steps">
          <span className="how-it-works__chip">
            <img src="/bloc4-1.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" />
            Health checkup
          </span>
          <span className="how-it-works__arrow" aria-hidden="true">
            <img src="/strl2.svg" alt="" loading="lazy" decoding="async" />
          </span>
          <span className="how-it-works__chip">
            <img src="/bloc4-2.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <span className="how-it-works__chip-text how-it-works__chip-text--full">
              Health metrics
            </span>
            <span className="how-it-works__chip-text how-it-works__chip-text--short">
              Metrics
            </span>
          </span>
          <span className="how-it-works__arrow" aria-hidden="true">
            <img src="/strl2.svg" alt="" loading="lazy" decoding="async" />
          </span>
          <span className="how-it-works__chip">
            <img src="/bloc4-3.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" />
            Nutrition plan
          </span>
        </div>

        <button
          className="how-it-works__video"
          type="button"
          aria-label="Watch video"
          onClick={() => setIsVideoOpen(true)}
        >
          <span className="how-it-works__play" aria-hidden="true">
            <svg viewBox="0 0 48 48" role="presentation" focusable="false">
              <path d="M16 11 L36 24 L16 37 Z" />
            </svg>
          </span>
        </button>

        <div className="how-it-works__meta">
          <span>60 sec</span>
          <span>No registration</span>
          <span>Full confidentiality</span>
        </div>
      </div>

      {isVideoOpen ? (
        <div
          className="how-it-works__modal"
          role="dialog"
          aria-modal="true"
          aria-label="Video: how it works"
          onClick={() => setIsVideoOpen(false)}
        >
          <div className="how-it-works__modal-inner" onClick={(e) => e.stopPropagation()}>
            <div className="how-it-works__modal-header">
              <button
                className="how-it-works__modal-close"
                type="button"
                aria-label="Close video"
                onClick={() => setIsVideoOpen(false)}
              >
                ✕
              </button>
            </div>

            <button
              className="how-it-works__modal-close how-it-works__modal-close--floating"
              type="button"
              aria-label="Close video"
              onClick={() => setIsVideoOpen(false)}
            >
              ✕
            </button>
            <div className="how-it-works__modal-body">
              <video className="how-it-works__modal-video" src="/video.mov" controls autoPlay playsInline />
            </div>

            <div className="how-it-works__modal-footer">
              <button
                className="how-it-works__modal-footer-close"
                type="button"
                aria-label="Close video"
                onClick={() => setIsVideoOpen(false)}
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}

export default HowItWorksSection
