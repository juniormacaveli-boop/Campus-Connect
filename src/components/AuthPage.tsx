import { useState, type FormEvent } from 'react';
import { registerStudent, signInStudent } from '../services/authStorage';
import type { SessionUser } from '../types/auth';

interface AuthPageProps {
  onAuthSuccess: (user: SessionUser) => void;
}

export function AuthPage({ onAuthSuccess }: AuthPageProps) {
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [indexNumber, setIndexNumber] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  function switchMode(next: 'signin' | 'register') {
    setMode(next);
    setError(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const result =
      mode === 'register'
        ? registerStudent({ fullName, email, indexNumber, password })
        : signInStudent({ identifier, password });

    if (!result.ok || !result.user) {
      setError(result.error ?? 'Authentication failed.');
      return;
    }

    onAuthSuccess(result.user);
  }

  return (
    <main className="auth-shell">
      <section className="auth-card" aria-labelledby="auth-heading">
        <div className="brand-header">
          <span className="brand-badge">TTU · CampusConnect</span>
          <h1 id="auth-heading">
            {mode === 'signin' ? 'Sign in to CampusConnect' : 'Create your student account'}
          </h1>
          <p className="brand-subtitle">
            One campus hub for announcements, events, lost &amp; found, marketplace, study groups, and services.
          </p>
        </div>

        <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signin'}
            className={mode === 'signin' ? 'tab active' : 'tab'}
            onClick={() => switchMode('signin')}
          >
            Sign In
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'register'}
            className={mode === 'register' ? 'tab active' : 'tab'}
            onClick={() => switchMode('register')}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          {mode === 'register' ? (
            <>
              <label className="field">
                <span>Full Name</span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Anthony Maclean"
                  required
                />
              </label>

              <label className="field">
                <span>Student Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. anthony@ttu.edu.gh"
                  required
                />
              </label>

              <label className="field">
                <span>Index Number</span>
                <input
                  type="text"
                  value={indexNumber}
                  onChange={(e) => setIndexNumber(e.target.value)}
                  placeholder="e.g. BC/ITS/24/155"
                  required
                />
              </label>
            </>
          ) : (
            <label className="field">
              <span>Student Email or Index Number</span>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="e.g. BC/ITS/24/155 or email"
                required
              />
            </label>
          )}

          <label className="field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              required
            />
          </label>

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="primary-btn">
            {mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </section>
    </main>
  );
}
