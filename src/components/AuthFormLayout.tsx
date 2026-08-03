import portalHero from '../assets/PortalHero.png'
import type { ReactNode } from 'react'

type AuthFormLayoutProps = {
  title: string
  subtitle: string
  eyebrow: string
  footer: ReactNode
  children: ReactNode
}

export function AuthFormLayout({
  title,
  subtitle,
  eyebrow,
  footer,
  children,
}: AuthFormLayoutProps) {
  return (
    <main className="auth-shell">
      <section className="auth-panel auth-panel--visual" aria-label="Portal preview">
        <div className="auth-visual">
          <img
            className="auth-visual__image"
            src={portalHero}
            alt="Customer service portal illustration"
          />
        </div>
      </section>

      <section className="auth-panel auth-panel--form" aria-label={`${title} form`}>
        <div className="auth-card auth-card--hero">
          <div className="auth-card__header">
            <p className="auth-eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="auth-subtitle">{subtitle}</p>
          </div>

          <div className="auth-card__body">{children}</div>

          <div className="auth-footer">{footer}</div>
        </div>
      </section>
    </main>
  )
}