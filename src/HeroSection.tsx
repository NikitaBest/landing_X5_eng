import { useEffect, useState } from 'react'
import Button from './Button'
import './HeroSection.css'

const HERO_SCREEN_SLIDES = ['/1.jpg', '/2.jpg', '/3.jpg', '/4.jpg'] as const

const SLIDE_HOLD_MS = 2000

type HeroSectionProps = {
  onOpenScanModal: () => void
  onOpenScanModalWeb: () => void
}

function HeroSection({ onOpenScanModal, onOpenScanModalWeb }: HeroSectionProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isFrameReady, setIsFrameReady] = useState(false)
  const [areSlidesReady, setAreSlidesReady] = useState(false)
  const [isHeroMediaVisible, setIsHeroMediaVisible] = useState(false)
  const [areHeroCardsVisible, setAreHeroCardsVisible] = useState(false)
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)

  useEffect(() => {
    let isCancelled = false

    const frameImage = new Image()
    const markFrameReady = () => {
      if (!isCancelled) {
        setIsFrameReady(true)
      }
    }

    frameImage.src = '/iPhone.png'
    if (frameImage.complete) {
      markFrameReady()
    } else {
      frameImage.onload = markFrameReady
      frameImage.onerror = markFrameReady
    }

    const preloadSlides = async () => {
      await Promise.all(
        HERO_SCREEN_SLIDES.map(
          (src) =>
            new Promise<void>((resolve) => {
              const img = new Image()
              img.onload = () => resolve()
              img.onerror = () => resolve()
              img.src = src
            }),
        ),
      )
      if (!isCancelled) {
        setAreSlidesReady(true)
      }
    }

    void preloadSlides()

    const fallbackTimer = window.setTimeout(() => {
      if (!isCancelled) {
        setIsHeroMediaVisible(true)
      }
    }, 2800)

    return () => {
      isCancelled = true
      window.clearTimeout(fallbackTimer)
    }
  }, [])

  useEffect(() => {
    if (isFrameReady && areSlidesReady) {
      setIsHeroMediaVisible(true)
    }
  }, [isFrameReady, areSlidesReady])

  useEffect(() => {
    if (!isHeroMediaVisible || !areSlidesReady) {
      return
    }

    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const id = window.setInterval(() => {
      setActiveSlideIndex((i) => (i + 1) % HERO_SCREEN_SLIDES.length)
    }, SLIDE_HOLD_MS)

    return () => window.clearInterval(id)
  }, [isHeroMediaVisible, areSlidesReady])

  useEffect(() => {
    if (!isHeroMediaVisible) {
      setAreHeroCardsVisible(false)
      return
    }

    const timer = window.setTimeout(() => setAreHeroCardsVisible(true), 260)
    return () => window.clearTimeout(timer)
  }, [isHeroMediaVisible])

  const handleOpenFaqMetrics = () => {
    window.dispatchEvent(new CustomEvent('open-faq-item', { detail: { id: 'metrics' } }))
    document.getElementById('faq-metrics')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <>
      <header className={`topbar ${isMobileMenuOpen ? 'topbar--menu-open' : ''}`}>
        <div className="section topbar__inner">
          <div className="brand">
            <img className="brand-icon" src="/iconlogj.svg" alt="NutriScan logo" />
            <span className="brand-name">NutriScan</span>
          </div>
          <nav className="menu" aria-label="Main navigation">
            <a href="#how-it-works">How it works</a>
            <a href="#signals">Technology</a>
            <a href="#faq">FAQ</a>
            <Button className="menu-scan-button" type="button" onClick={onOpenScanModalWeb}>
              Start checkup
            </Button>
          </nav>
          <button
            className="mobile-menu-toggle"
            type="button"
            onClick={() => setIsMobileMenuOpen((value) => !value)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {isMobileMenuOpen ? (
        <div className="mobile-menu" id="mobile-menu">
          <nav className="mobile-menu-nav" aria-label="Mobile menu">
            <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)}>
              How it works
            </a>
            <a href="#signals" onClick={() => setIsMobileMenuOpen(false)}>
              Technology
            </a>
            <a href="#faq" onClick={() => setIsMobileMenuOpen(false)}>
              FAQ
            </a>
            <Button
              className="mobile-menu-cta"
              type="button"
              onClick={onOpenScanModal}
              startIcon={<img src="/Iconscan.svg" alt="" aria-hidden="true" />}
            >
              Start scanning
            </Button>
          </nav>
        </div>
      ) : null}

      <main className="section hero" id="how">
        <div className="hero-content">
          <h1>
            <span className="text-accent">Personalized nutrition</span>
            <br />
            with AI support
          </h1>
          <p className="lead">
            A 60-second selfie video{' '}
            <br className="lead-break" />
            analyzes your health condition and goals, then creates{' '}
            <br className="lead-break" />
            a personalized nutrition plan
          </p>
          <div className="hero-tags">
            <button className="hero-tag hero-tag--button" type="button" onClick={handleOpenFaqMetrics}>
              <img src="/60.svg" alt="" aria-hidden="true" />
              20+ health indicators
            </button>
            <span className="hero-tag">
              <img src="/fon.svg" alt="" aria-hidden="true" />
              No app installation required
            </span>
          </div>
          <div className="actions">
            <Button
              variant="primary"
              className="hero-how-button"
              type="button"
              onClick={() => {
                document.getElementById('tech')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              startIcon={<img src="/Iconcac.svg" alt="" aria-hidden="true" />}
            >
              How it works
            </Button>
            <Button
              variant="secondary"
              className="hero-scan-button"
              type="button"
              onClick={onOpenScanModal}
              startIcon={<img src="/Iconscan-green.svg" alt="" aria-hidden="true" />}
            >
              Start checkup
            </Button>
          </div>
        </div>
        <div className="hero-image-wrap">
          <div className="hero-visual" aria-busy={!isHeroMediaVisible}>
            {isHeroMediaVisible ? (
              <>
                <div className="hero-phone">
                  <img src="/iPhone.png" alt="" className="hero-phone__frame" aria-hidden />
                  <div className="hero-phone__screen">
                    {!areSlidesReady ? <div className="hero-phone__loader" aria-hidden="true" /> : null}
                    <div className="hero-phone__slides" aria-label="Examples of NutriScan app screens">
                      {HERO_SCREEN_SLIDES.map((src, index) => (
                        <img
                          key={src}
                          className={`hero-phone__slide ${index === activeSlideIndex ? 'hero-phone__slide--active' : ''}`}
                          src={src}
                          alt=""
                          loading={index === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          draggable={false}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                {areHeroCardsVisible ? (
                  <>
                    <aside className="hero-bp-card" aria-hidden="true">
                      <div className="hero-bp-card__header">
                        <span className="hero-bp-card__icon">
                          <img src="/dav.svg" alt="" className="hero-bp-card__icon-img" aria-hidden />
                        </span>
                        <span className="hero-bp-card__label">Blood pressure</span>
                      </div>
                      <div className="hero-bp-card__value">145/95</div>
                      <div className="hero-bp-card__badge">Elevated</div>
                    </aside>
                    <aside className="hero-heart-card" aria-hidden="true">
                      <div className="hero-heart-card__title">Heart age</div>
                      <div className="hero-heart-card__value">48</div>
                      <div className="hero-heart-card__badge">Needs attention</div>
                      <div className="hero-heart-card__bar" role="presentation">
                        <span className="hero-heart-card__bar-seg hero-heart-card__bar-seg--low" />
                        <span className="hero-heart-card__bar-seg hero-heart-card__bar-seg--mid" />
                        <span className="hero-heart-card__bar-seg hero-heart-card__bar-seg--high" />
                      </div>
                      <div className="hero-heart-card__scale">
                        <span>up to 30</span>
                        <span>31–37</span>
                        <span>37+</span>
                      </div>
                    </aside>
                    <aside className="hero-nutrition-card" aria-hidden="true">
                      <div className="hero-nutrition-card__title">Nutrition facts</div>
                      <div className="hero-nutrition-card__calories">
                        <span className="hero-nutrition-card__calories-value">280</span>
                        <span className="hero-nutrition-card__calories-unit"> kcal</span>
                      </div>
                      <div className="hero-nutrition-card__bar" role="presentation">
                        <span className="hero-nutrition-card__bar-seg hero-nutrition-card__bar-seg--protein" />
                        <span className="hero-nutrition-card__bar-seg hero-nutrition-card__bar-seg--fat" />
                        <span className="hero-nutrition-card__bar-seg hero-nutrition-card__bar-seg--carb" />
                      </div>
                      <div className="hero-nutrition-card__legend">
                        <span className="hero-nutrition-card__legend-item hero-nutrition-card__legend-item--protein">
                          Protein 12g
                        </span>
                        <span className="hero-nutrition-card__legend-item hero-nutrition-card__legend-item--fat">
                          Fat 18g
                        </span>
                        <span className="hero-nutrition-card__legend-item hero-nutrition-card__legend-item--carb">
                          Carbs 45g
                        </span>
                      </div>
                    </aside>
                  </>
                ) : null}
              </>
            ) : (
              <div className="hero-media-placeholder" aria-hidden="true" />
            )}
          </div>
        </div>

      </main>
    </>
  )
}

export default HeroSection
