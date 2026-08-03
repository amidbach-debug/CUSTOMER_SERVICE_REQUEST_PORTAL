import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AuthFormLayout } from '../components/AuthFormLayout'
import { useAuth } from '../contexts/AuthContext'
import { registerSchema, type RegisterSchema } from '../utils/authSchemas'
import { AuthServiceError } from '../types/auth'

const defaultValues: RegisterSchema = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
}

export function RegisterPage() {
  const { register: createAccount, isAuthenticated, loading } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isValid, isSubmitting },
  } = useForm<RegisterSchema>({
    defaultValues,
    resolver: zodResolver(registerSchema),
    mode: 'onChange',
  })

  useEffect(() => {
    if (isAuthenticated && !loading) {
      navigate('/requests', { replace: true })
    }
  }, [isAuthenticated, loading, navigate])

  if (loading) {
    return (
      <div className="auth-page auth-page--loading" role="status" aria-live="polite">
        <p>Checking session...</p>
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to="/requests" replace />
  }

  const onSubmit = handleSubmit(async (values) => {
    try {
      await createAccount(values)
      navigate('/requests', { replace: true })
    } catch (error) {
      if (error instanceof AuthServiceError) {
        setError('root', { type: error.code, message: error.message })
        return
      }

      setError('root', {
        type: 'unknown',
        message: 'Registration failed. Try again in a moment.',
      })
    }
  })

  return (
    <AuthFormLayout
      eyebrow="Customer Service Request Portal"
      title="Create account"
      subtitle="Use the mock portal session to create access without a backend."
      footer={
        <div className="auth-footer__content">
          <p>
            Passwords must match and be at least 8 characters long.
          </p>
          <p>
            Already have an account? <Link to="/login">Sign in</Link>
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
          <span>Full name</span>
          <input
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'register-name-error' : undefined}
            {...register('fullName')}
          />
          {errors.fullName?.message ? (
            <small id="register-name-error" className="auth-field__error" role="alert">
              {errors.fullName.message}
            </small>
          ) : null}
        </label>

        <label className="auth-field">
          <span>Email</span>
          <input
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'register-email-error' : undefined}
            {...register('email')}
          />
          {errors.email?.message ? (
            <small id="register-email-error" className="auth-field__error" role="alert">
              {errors.email.message}
            </small>
          ) : null}
        </label>

        <label className="auth-field">
          <span>Password</span>
          <input
            type="password"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'register-password-error' : undefined}
            {...register('password')}
          />
          {errors.password?.message ? (
            <small id="register-password-error" className="auth-field__error" role="alert">
              {errors.password.message}
            </small>
          ) : null}
        </label>

        <label className="auth-field">
          <span>Confirm password</span>
          <input
            type="password"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={errors.confirmPassword ? 'register-confirm-error' : undefined}
            {...register('confirmPassword')}
          />
          {errors.confirmPassword?.message ? (
            <small id="register-confirm-error" className="auth-field__error" role="alert">
              {errors.confirmPassword.message}
            </small>
          ) : null}
        </label>

        <button type="submit" className="auth-submit" disabled={!isValid || isSubmitting}>
          {isSubmitting ? 'Creating account...' : 'Create account'}
        </button>
      </form>
    </AuthFormLayout>
  )
}