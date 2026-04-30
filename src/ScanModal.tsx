import { useCallback, useEffect, useRef, useState } from 'react'
import QRCode from 'qrcode'
import './ScanModal.css'
import { buildScanAppUrl } from './scanAppUrl'
import { readStoredAuthId } from './authSession'

type ScanModalProps = {
  isOpen: boolean
  onClose: () => void
}

async function copyTextToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text)
    return
  } catch {
    // fallback (HTTP, старые браузеры)
  }
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.style.position = 'fixed'
  textarea.style.left = '-9999px'
  textarea.setAttribute('readonly', '')
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}

function ScanModal({ isOpen, onClose }: ScanModalProps) {
  const [copyNotice, setCopyNotice] = useState(false)
  const [qrDataUrl, setQrDataUrl] = useState<string>('/qrcode.png')
  const noticeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const scanAppUrl = buildScanAppUrl(readStoredAuthId())

  const handleCopyLink = useCallback(async () => {
    await copyTextToClipboard(scanAppUrl)
    if (noticeTimeoutRef.current) {
      clearTimeout(noticeTimeoutRef.current)
    }
    setCopyNotice(true)
    noticeTimeoutRef.current = setTimeout(() => {
      setCopyNotice(false)
      noticeTimeoutRef.current = null
    }, 2600)
  }, [scanAppUrl])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    let isDisposed = false
    void QRCode.toDataURL(scanAppUrl, {
      width: 212,
      margin: 1,
      color: {
        dark: '#22352e',
        light: '#ffffff',
      },
    })
      .then((dataUrl) => {
        if (!isDisposed) {
          setQrDataUrl(dataUrl)
        }
      })
      .catch(() => {
        if (!isDisposed) {
          setQrDataUrl('/qrcode.png')
        }
      })

    return () => {
      isDisposed = true
    }
  }, [isOpen, scanAppUrl])

  if (!isOpen) {
    return null
  }

  return (
    <div className="scan-modal" role="dialog" aria-modal="true" aria-label="Scanning">
      <div className="scan-modal__backdrop" onClick={onClose} />
      <div className="scan-modal__card">
        <button className="scan-modal__close" type="button" onClick={onClose} aria-label="Close">
          ×
        </button>

        <h3 className="scan-modal__title">
          Scanning is available
          <br />
          ONLY on smartphones
        </h3>
        <p className="scan-modal__subtitle">Scan the QR code with your phone camera</p>

        <div className="scan-modal__qr-wrap">
          <img
            className="scan-modal__qr"
            src={qrDataUrl}
            alt="QR code to open NutriScan on your phone"
            loading="lazy"
            decoding="async"
          />
        </div>

        <button
          className="scan-modal__send"
          type="button"
          onClick={() => {
            void handleCopyLink()
          }}
        >
          <img src="/tele.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          Send link
        </button>

        <div className="scan-modal__notice-wrap" aria-live="polite" aria-atomic="true">
          {copyNotice ? <p className="scan-modal__notice">Link copied</p> : null}
        </div>

        <button className="scan-modal__text-close" type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}

export default ScanModal
