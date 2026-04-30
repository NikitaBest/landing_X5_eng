import './NutritionistSection.css'

function NutritionistSection() {
  return (
    <section className="nutritionist" id="nutritionist">
      <div className="section nutritionist__inner">
        <div className="nutritionist__content">
          <h2 className="nutritionist__title">
            <span className="nutritionist__title-line">AI algorithms trained by a</span>{' '}
            <span className="nutritionist__title-accent">nutrition expert</span>
          </h2>

          <p className="nutritionist__subtitle">
            An advanced LLM powers our nutrition recommendations. We trained it on a large health dataset
            to analyze your biomarkers with expert-level precision.
          </p>

          <figure className="nutritionist__quote" aria-label="Expert quote">
            <img
              className="nutritionist__quote-mark"
              src="/gridicons_quote.svg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />

            <blockquote className="nutritionist__quote-text">
              My goal is to ensure the algorithms interpret your scan results with high accuracy and account
              for millions of biological connections to create a truly personal nutrition plan.
            </blockquote>

            <figcaption className="nutritionist__person">
              <img
                className="nutritionist__avatar"
                src="/fotn.png"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
              />
              <div className="nutritionist__person-meta">
                <div className="nutritionist__person-name">Natalia Kuznetsova</div>
                <div className="nutritionist__person-role">Clinical nutritionist,</div>
                <div className="nutritionist__person-role nutritionist__person-role--accent">
                  project medical advisor
                </div>
              </div>
            </figcaption>
          </figure>
        </div>

        <div className="nutritionist__media" aria-hidden="true">
          <img className="nutritionist__mobile-image" src="/mobii.png" alt="" loading="lazy" decoding="async" />

          <img
            className="nutritionist__badge nutritionist__badge--behind-left-bottom"
            src="/blocii-3.png"
            alt=""
            loading="lazy"
            decoding="async"
          />
          <img className="nutritionist__image" src="/fotnutr.png" alt="" loading="lazy" decoding="async" />
          <img
            className="nutritionist__badge nutritionist__badge--left"
            src="/blocii-2.png"
            alt=""
            loading="lazy"
            decoding="async"
          />
          <img
            className="nutritionist__badge nutritionist__badge--right"
            src="/blocii-1.png"
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}

export default NutritionistSection

