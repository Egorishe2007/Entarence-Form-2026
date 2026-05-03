import {
  Mail,
  Lock
} from 'lucide-react'
import { useState, useRef } from 'react'
import './App.css'

export default function App() {
  const [step, setStep] = useState('login')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [loginError, setLoginError] = useState('')

  const [code, setCode] = useState(['', '', '', '', '', ''])
  const [codeError, setCodeError] = useState('')
  const [expired, setExpired] = useState(false)

  const inputsRef = useRef([])

  // LOGIN
  const handleLogin = (e) => {
    e.preventDefault()

    setLoginError('')

    if (!email || !password) {
      setLoginError('Fill all fields')
      return
    }

    // mock login
    if (email !== 'test@test.com') {
      setLoginError('Invalid email')
      return
    }

    if (password !== '123456') {
      setLoginError('Invalid password')
      return
    }

    setStep('2fa')
  }

  // 2FA
  const handleCodeChange = (value, index) => {
    if (!/^\d?$/.test(value)) return

    const updated = [...code]
    updated[index] = value

    setCode(updated)

    if (value && index < 5) {
      inputsRef.current[index + 1].focus()
    }

    setCodeError('')
  }

  const handleContinue = () => {
    const finalCode = code.join('')

    // success
    if (finalCode === '131311') {
      alert('SUCCESS')
      return
    }

    // expired
    if (finalCode === '000000') {
      setExpired(true)
      return
    }

    // invalid
    setCodeError('Invalid code')
  }

  const handleResetCode = () => {
    setExpired(false)
    setCodeError('')
    setCode(['', '', '', '', '', ''])
  }

  return (
    <div className="page">
      {/* LOGIN */}
      {step === 'login' && (
        <form className="card" onSubmit={handleLogin}>
          <div className="logo">
            <div className="logo-dot"></div>
            <span>Company</span>
          </div>

          <h1>Sign in to your account to continue</h1>

          <div className="input-wrapper">
             <Mail size={14} className="input-icon" />

              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
          </div>

          <div className="input-wrapper">
            <Lock size={14} className="input-icon" />

            <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
           />
          </div>

          {loginError && (
            <div className="error-text">
              {loginError}
            </div>
          )}

          <button type="submit">
            Log in
          </button>
        </form>
      )}

      {/* 2FA */}
      {step === '2fa' && (
        <div className="card twofa-card">
          <button
            className="back-btn"
            onClick={() => setStep('login')}
          >
            ←
          </button>

          <div className="logo">
            <div className="logo-dot"></div>
            <span>Company</span>
          </div>

          <h2>Two-Factor Authentication</h2>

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
                  handleCodeChange(
                    e.target.value,
                    index
                  )
                }
                className={
                  codeError ? 'input-error' : ''
                }
              />
            ))}
          </div>

          {codeError && (
            <div className="error-text">
              {codeError}
            </div>
          )}

          {expired ? (
            <button onClick={handleResetCode}>
              Get new
            </button>
          ) : (
            <button
              onClick={handleContinue}
              disabled={code.join('').length !== 6}
            >
              Continue
            </button>
          )}
        </div>
      )}
    </div>
  )
}