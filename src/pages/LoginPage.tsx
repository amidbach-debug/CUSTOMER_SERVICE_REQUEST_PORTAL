import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AuthFormLayout } from '../components/AuthFormLayout'
import { useAuth } from '../contexts/AuthContext'
import { loginSchema, type LoginSchema } from '../utils/authSchemas'
import { AuthServiceError } from '../types/auth'

const defaultValues: LoginSchema = {
  email: '',
  password: '',
  rememberMe: true,
}

export function LoginPage() {
  const { login, isAuthenticated, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const fromPath = (
    location.state as { from?: { pathname?: string } } | null
  )?.from?.pathname

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isValid, isSubmitting },
  } = useForm<LoginSchema>({
    defaultValues,
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
  })

  useEffect(() => {
    if (fromPath === '/login' || fromPath === '/register') {
      navigate('/requests', { replace: true })
    }
  }, [fromPath, navigate])


  
  


  if (loading) {
    return (
      <div className="auth-page auth-page--loading" role="status" aria-live="polite">
        <p>Checking session.....</p>
      </div>
    )
  }

  
  if (isAuthenticated) {
    return <Navigate to="/requests" replace />
  }

  const onSubmit = handleSubmit(async (values) => {
    try {
      await login(values)
      navigate('/requests', { replace: true })
    } catch (error) {
      if (error instanceof AuthServiceError) {
        setError('root', { type: error.code, message: error.message })
        return
      }

      setError('root', {
        type: 'unknown',
        message: 'Sign in failed. Try again in a moment.',
      })
    }
  })

  return (
    <AuthFormLayout
      eyebrow="Customer Service Request Portal"
      title="Sign in"
      subtitle="Use the mock portal session to access requests without a backend."
      footer={
        <div className="auth-footer__content">
          <p>Demo account: demo@portal.local / Password123</p>
          <p>
            New here? <Link to="/register">Create an account</Link>
          </p>
        </div>
      }
    >
      <form className="auth-form" onSubmit={onSubmit} noValidate>
        {errors.root?.message ? (
          <div className="auth-form__error" role="alert">
            {errors.root.message}
          </div>
        ) : null}

        <label className="auth-field">
          <span>Email</span>
          <input
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'login-email-error' : undefined}
            {...register('email')}
          />
          {errors.email?.message ? (
            <small id="login-email-error" className="auth-field__error" role="alert">
              {errors.email.message}
            </small>
          ) : null}
        </label>

        <label className="auth-field">
          <span>Password</span>
          <input
            type="password"
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'login-password-error' : undefined}
            {...register('password')}
          />
          {errors.password?.message ? (
            <small id="login-password-error" className="auth-field__error" role="alert">
              {errors.password.message}
            </small>
          ) : null}
        </label>

        <label className="auth-check">
          <input type="checkbox" {...register('rememberMe')} />
          <span>Keep me signed in on this device</span>
        </label>

        <button type="submit" className="auth-submit" disabled={!isValid || isSubmitting}>
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </AuthFormLayout>
  )
}
