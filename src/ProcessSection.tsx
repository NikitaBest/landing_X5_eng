import { useEffect, useRef, useState } from 'react'
import './ProcessSection.css'

function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`process ${isVisible ? 'process--visible' : ''}`}
      id="tech"
    >
      <div className="section process__inner">
        <h2 className="process__title">
          From your current health <span className="process__title-accent">to your nutrition plan</span>
        </h2>
        <p className="process__subtitle">
          Just 3 steps to get a nutrition plan tailored to your goals and condition
        </p>

        <div className="process__grid">
          <article className="process-card process-card--reveal process-card--d1">
            <span className="process-card__icon" aria-hidden="true">
              <img src="/bloc2-1.svg" alt="" loading="lazy" decoding="async" />
            </span>
            <h3>Complete a checkup</h3>
            <p>Point your selfie camera - AI handles the rest.</p>
            <span className="process-card__badge">In 60 seconds</span>
          </article>

          <span className="process__arrow process-card--reveal process-card--d2" aria-hidden="true">
            <img src="/strl2.svg" alt="" loading="lazy" decoding="async" />
          </span>

          <article className="process-card process-card--active process-card--reveal process-card--d3">
            <span className="process-card__icon" aria-hidden="true">
              <img src="/bloc2-2.svg" alt="" loading="lazy" decoding="async" />
            </span>
            <h3>Health status</h3>
            <p>See 20+ biomarkers and understand what affects your body right now.</p>
            <span className="process-card__badge">20+ biomarkers</span>
          </article>

          <span className="process__arrow process-card--reveal process-card--d4" aria-hidden="true">
            <img src="/strl2.svg" alt="" loading="lazy" decoding="async" />
          </span>

          <article className="process-card process-card--reveal process-card--d5">
            <span className="process-card__icon" aria-hidden="true">
              <img src="/bloc2-3.svg" alt="" loading="lazy" decoding="async" />
            </span>
            <h3>Your plan is ready</h3>
            <p>Built around your condition to improve wellbeing and reduce health risks.</p>
            <span className="process-card__badge">For 7 days</span>
          </article>
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
