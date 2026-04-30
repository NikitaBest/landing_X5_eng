import Button from './Button'
import './FinalCtaSection.css'

type FinalCtaSectionProps = {
  onOpenScanModal: () => void
}

function FinalCtaSection({ onOpenScanModal }: FinalCtaSectionProps) {
  return (
    <section className="final-cta" id="final-cta">
      <div className="section final-cta__inner">
        <img
          className="final-cta__berry"
          src="/Frame 2147236741.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
        <img
          className="final-cta__seeds"
          src="/Semkibloc3.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
        <img
          className="final-cta__avocado"
          src="/bloc3-2.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />

        <h2 className="final-cta__title">
          Your <span className="final-cta__title-accent">personal nutrition plan</span> from one <br />
          <span>look into your smartphone camera</span>
        </h2>

        <p className="final-cta__subtitle">
          AI analyzes 20+ health indicators and creates your nutrition plan in 60 seconds.
        </p>

        <Button
          className="final-cta__button"
          startIcon={
            <img src="/Iconscan.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          }
          type="button"
          onClick={onOpenScanModal}
        >
          Start checkup
        </Button>

        <div className="final-cta__meta">
          <span>60 sec</span>
          <span>Mobile only</span>
          <span>No registration</span>
        </div>
      </div>
    </section>
  )
}

export default FinalCtaSection
