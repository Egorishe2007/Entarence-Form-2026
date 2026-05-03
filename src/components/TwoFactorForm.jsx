import { useRef, useState } from 'react'
import './TwoFactorForm.css'

export default function TwoFactorForm({ onBack }) {
  const [code, setCode] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [expired, setExpired] = useState(false)

  const inputsRef = useRef([])

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return

    const updated = [...code]
    updated[index] = value

    setCode(updated)

    if (value && index < 5) {
      inputsRef.current[index + 1].focus()
    }

    const finalCode = updated.join('')

    if (finalCode.length === 6) {
      validateCode(finalCode)
    }
  }

  const validateCode = (finalCode) => {
    setError('')

    // мок успешного кода
    if (finalCode === '131311') {
      alert('2FA success')
      return
    }

    // мок expired
    if (finalCode === '000000') {
      setExpired(true)
      return
    }

    // invalid
    setError('Invalid code')
  }

  const handleReset = () => {
    setExpired(false)
    setError('')
    setCode(['', '', '', '', '', ''])
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <button className="back-btn" onClick={onBack}>
          ←
        </button>

        <div className="logo">
          <div className="logo-dot"></div>
          <span>Company</span>
        </div>

        <h1>Two-Factor Authentication</h1>

        <p>
          Enter the 6-digit code from the Google
          Authenticator app
        </p>

        <div className="code-inputs">
          {code.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              value={digit}
              maxLength={1}
              onChange={(e) =>
                handleChange(e.target.value, index)
              }
              className={error ? 'input-error' : ''}
            />
          ))}
        </div>

        {error && (
          <div className="error-text">
            {error}
          </div>
        )}

        {expired && (
          <button
            className="primary-btn"
            onClick={handleReset}
          >
            Get new
          </button>
        )}

        {!expired && code.join('').length === 6 && !error && (
          <button className="primary-btn">
            Continue
          </button>
        )}
      </div>
    </div>
  )
}