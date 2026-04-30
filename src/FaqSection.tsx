import { useEffect, useState } from 'react'
import './FaqSection.css'

type FaqItem = {
  id?: string
  question: string
  answer: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is this medical diagnostics or nutrition guidance?',
    answer:
      'This service is not intended for medical use. It analyzes your condition and generates personalized nutrition and lifestyle guidance for personal use only. We do not provide medical diagnoses. For medical conclusions, consult a physician.',
  },
  {
    question: 'Is it safe for my health?',
    answer:
      'Yes, it is fully safe.\nScanning is done through your smartphone camera - no contact and no additional equipment.',
  },
  {
    question: 'How accurate are the results?',
    answer:
      'The technology is based on blood-flow microsignal analysis (rPPG) and modern data processing algorithms. Results help assess your current condition and personalize recommendations. Under proper scanning conditions, average accuracy is over 90% across indicators.',
  },
  {
    question: 'How is the nutrition plan created?',
    answer:
      'The plan is built from your current condition, detected indicators, and goals.\nThe algorithm selects products and meals that help maintain balance and reduce potential risks.',
  },
  {
    question: 'How long does scanning take?',
    answer:
      'Scanning takes about 60 seconds.\nEverything happens as a selfie video through your smartphone camera.',
  },
  {
    question: 'Is my data stored?',
    answer:
      'We do NOT collect user biometrics and do NOT store or transfer photo/video images. We process and analyze ONLY reflected light properties from your facial skin, and this data is used ONLY to generate nutrition recommendations.',
  },
  {
    question: 'What device and software are required for scanning?',
    answer:
      'Use ONLY a smartphone with a camera. Scanning runs directly in a browser or app. Do NOT use desktop computers, laptops, or tablets for scanning.\n\nSupported software:\niOS (iPhone): iOS and Safari 16.7+\nAndroid: Google Chrome 113+\nIf your software is older, please update to the recommended versions above.',
  },
  {
    question: 'Is it free?',
    answer: 'Yes, it is free for users.',
  },
  {
    id: 'metrics',
    question: 'Which health indicators do we detect?',
    answer:
      'We analyze 20+ physiological indicators based on body signals captured through your phone camera.\n\nKey indicators in your results:\n • Pulse and breathing rate\n • Blood pressure (systolic and diastolic)\n • Baevsky stress index\n • Biological heart age\n • Cardiac load\n • Cardiovascular risk level\n\nIndicators with numeric values:\n • Hemoglobin\n • Glycated hemoglobin (HbA1c)\n\nRisk assessment for key parameters:\n • Cholesterol level\n • Fasting glucose\n • Low hemoglobin risk\n\nAdditional calculated metrics:\n • Mean arterial and pulse pressure\n • Pulse/respiration quotient (PRQ)\n\nAI also uses dozens of additional parameters (including SDNN, RRI, and others) to improve accuracy.\n\nYou only see clear, understandable indicators - complex analytics work behind the scenes.',
  },
  {
    question: 'Why does it work through the camera?',
    answer:
      'The technology is based on remote photoplethysmography (rPPG), a method that analyzes blood-flow micro-pulsations by tracking changes in reflected light from the skin surface. The camera captures these subtle signals, and AI processes them to estimate your condition. Everyday examples of PPG include fitness bands, smartwatches, and rings.',
  },
]

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  useEffect(() => {
    const onOpenFaqItem = (event: Event) => {
      const customEvent = event as CustomEvent<{ id?: string }>
      const targetId = customEvent.detail?.id
      if (!targetId) {
        return
      }

      const nextIndex = FAQ_ITEMS.findIndex((item) => item.id === targetId)
      if (nextIndex !== -1) {
        setOpenIndex(nextIndex)
      }
    }

    window.addEventListener('open-faq-item', onOpenFaqItem)
    return () => window.removeEventListener('open-faq-item', onOpenFaqItem)
  }, [])

  return (
    <section className="faq" id="faq">
      <div className="section faq__inner">
        <h2 className="faq__title">Frequently asked questions</h2>

        <div className="faq__grid">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index

            return (
              <article
                id={item.id ? `faq-${item.id}` : undefined}
                className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}
                key={item.question}
              >
                <button
                  className="faq__button"
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span className="faq__chevron" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M8 10L12 14L16 10" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </span>
                </button>

                {isOpen && <p className="faq__answer">{item.answer}</p>}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FaqSection
