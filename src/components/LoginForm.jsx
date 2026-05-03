import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { loginRequest } from '../api/auth'
import './LoginForm.css'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const mutation = useMutation({
    mutationFn: loginRequest,

    onSuccess: (data) => {
      alert(`Добро пожаловать ${data.user.email}`)
    },

    onError: (err) => {
      setError(err.message)
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()

    setError('')

    if (!email || !password) {
      setError('Fill all fields')
      return
    }

    mutation.mutate({ email, password })
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Sign in</h1>

        <p className="subtitle">
          Enter your credentials to continue
        </p>

        <div className="input-group">
          <label>Email</label>

          <input
            type="email"
            placeholder="test@test.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>

          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <div className="error">{error}</div>}

        <button
          type="submit"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? 'Loading...' : 'Login'}
        </button>
      </form>
    </div>
  )
}