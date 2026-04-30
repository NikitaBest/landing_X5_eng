import './SignalsSection.css'

function SignalsSection() {
  return (
    <section className="signals" id="signals">
      <div className="section signals__inner">
        <div className="signals__media">
          <img
            src="/bloc5.png"
            alt="Facial microsignal scanning"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="signals__content">
          <div className="signals__intro">
            <h2>
              AI sees what
              <br />
              <span>the eye cannot see</span>
            </h2>

            <p className="signals__lead">
              The camera reads microsignals and light reflection from facial skin, capturing blood flow
              fluctuations and vessel properties with remote photoplethysmography (rPPG). AI then analyzes
              these signals and turns them into insights about your health condition.
            </p>
          </div>

          <div className="signals__list">
            <article className="signals__item">
              <span className="signals__icon" aria-hidden="true">
                <img src="/bloc5-1.svg" alt="" loading="lazy" decoding="async" />
              </span>
              <div>
                <h3>Scientifically validated method</h3>
                <p>
                  Photoplethysmography, already used in medicine and wearables (smartwatches, rings, and
                  bracelets), now works through your smartphone camera.
                </p>
              </div>
            </article>

            <article className="signals__item">
              <span className="signals__icon" aria-hidden="true">
                <img src="/bloc5-2.svg" alt="" loading="lazy" decoding="async" />
              </span>
              <div>
                <h3>Personalization</h3>
                <p>
                  The algorithm builds a model of your specific profile and condition instead of giving
                  identical advice to everyone.
                </p>
              </div>
            </article>

            <article className="signals__item">
              <span className="signals__icon" aria-hidden="true">
                <img src="/bloc5-3.svg" alt="" loading="lazy" decoding="async" />
              </span>
              <div>
                <h3>Recommendations ≠ diagnosis</h3>
                <p>
                  You receive personalized nutrition recommendations based on your condition, without a
                  medical conclusion or diagnosis.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SignalsSection
