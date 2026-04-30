import { useEffect, useRef, useState } from 'react'
import './FoodImpactSection.css'

function FoodImpactSection() {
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
      className={`food-impact ${isVisible ? 'food-impact--visible' : ''}`}
      id="food-impact"
    >
      <div className="section food-impact__inner">
        <h2 className="food-impact__title food-impact__anim food-impact__anim--d1">
          How food <span className="food-impact__title-accent">affects you</span>
        </h2>
        <p className="food-impact__subtitle food-impact__anim food-impact__anim--d2">
          Your plan is designed to improve your metrics, reach your goals, and lower risks
        </p>

        <div className="food-impact__scene-wrap">
          <div className="food-impact__scene">
            <img
              className="food-impact__plate food-impact__anim food-impact__anim--d4"
              src="/Tarelka.png"
              alt="Avocado and egg toast"
              loading="lazy"
              decoding="async"
            />

            <img
              className="food-impact__pepper food-impact__anim food-impact__anim--d6"
              src="/bloc3-1.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <img
              className="food-impact__avocado food-impact__anim food-impact__anim--d6"
              src="/bloc3-2.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <img
              className="food-impact__salt food-impact__anim food-impact__anim--d5"
              src="/bloc3-3.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <div className="food-impact__nutrition food-impact__anim food-impact__anim--d7">
              <h3>Nutrition facts</h3>
              <p className="food-impact__kcal">
                <strong>280</strong> kcal
              </p>
              <div className="food-impact__bars" aria-hidden="true">
                <span className="food-impact__bar food-impact__bar--protein"></span>
                <span className="food-impact__bar food-impact__bar--fat"></span>
                <span className="food-impact__bar food-impact__bar--carbs"></span>
              </div>
              <div className="food-impact__meta">
                <span>
                  <i className="food-impact__dot food-impact__dot--protein"></i>
                  Protein 12g
                </span>
                <span>
                  <i className="food-impact__dot food-impact__dot--fat"></i>
                  Fat 18g
                </span>
                <span>
                  <i className="food-impact__dot food-impact__dot--carbs"></i>
                  Carbs 45g
                </span>
              </div>
            </div>
            <img
              className="food-impact__nuts food-impact__anim food-impact__anim--d3"
              src="/Orehibloc3.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <div className="food-impact__toast-tag food-impact__anim food-impact__anim--d5">
              <h3>Avocado and egg toast</h3>
              <p>Slow carbs, stable blood sugar</p>
            </div>

            <img
              className="food-impact__arrow-left food-impact__anim food-impact__anim--d5"
              src="/bloc3-6.svg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <img
              className="food-impact__arrow-right food-impact__anim food-impact__anim--d6"
              src="/bloc3-6.svg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <img
              className="food-impact__seeds food-impact__anim food-impact__anim--d7"
              src="/Semkibloc3.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />

            <div className="food-impact__ingredients food-impact__anim food-impact__anim--d6">
              <h3>Ingredients</h3>
              <p>Whole-grain bread, avocado, egg, olive oil, salt, pepper.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FoodImpactSection
