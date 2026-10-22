import { useState } from 'react';
import { adminApi } from '../../lib/api/admin';

// Sign-in for the operations dashboard. The design has no login screen, so
// this one reuses the dashboard's tokens: Poppins 13px, #F7F7F8 canvas, white
// cards with #E7E7EA borders, 10px inputs, #F2622E primary.
const C = {
  ink: '#18181B',
  muted: '#71717A',
  line: '#E7E7EA',
  field: '#E4E4E7',
  orange: '#F2622E',
  orangeSoft: '#F5B8A0',
  red: '#B91C1C',
  redBg: '#FDECEC',
  redLine: '#F8CACA',
};

const emailOk = (x) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x.trim());

export default function Login({ onSignedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const emailErr = tried && !email.trim() ? 'Enter your work email' : tried && !emailOk(email) ? 'Enter a valid email address' : '';
  const passErr = tried && !password ? 'Enter your password' : '';

  async function submit(e) {
    e.preventDefault();
    setTried(true);
    setError('');
    if (!email.trim() || !emailOk(email) || !password || busy) return;
    setBusy(true);
    try {
      const res = await adminApi.login({ email: email.trim().toLowerCase(), password });
      onSignedIn(res);
    } catch (err) {
      setError(err?.message || 'Could not sign in. Try again.');
      setBusy(false);
    }
  }

  const input = (bad) => ({
    width: '100%',
    height: '42px',
    border: '1px solid ' + (bad ? C.red : C.field),
    borderRadius: '10px',
    padding: '0 12px',
    fontSize: '13px',
    outline: 'none',
    boxSizing: 'border-box',
    background: '#FAFAFA',
  });

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F7F7F8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ width: '100%', maxWidth: '380px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              fontFamily: "'Nunito',sans-serif",
              fontWeight: '900',
              fontSize: '30px',
              lineHeight: '.8',
              letterSpacing: '-.035em',
              color: '#111',
            }}
          >
            <img src="/assets/wheez-w-red.png" alt="w" style={{ height: '24px', width: 'auto', marginBottom: '1px' }} />
            heez
          </div>
          <span
            style={{
              fontSize: '11px',
              fontWeight: '600',
              color: C.muted,
              background: '#F4F4F5',
              padding: '3px 7px',
              borderRadius: '6px',
            }}
          >
            Admin
          </span>
        </div>

        <form
          onSubmit={submit}
          noValidate
          style={{
            background: '#fff',
            border: '1px solid ' + C.line,
            borderRadius: '14px',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            boxShadow: '0 1px 2px rgba(0,0,0,.04)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ fontSize: '18px', fontWeight: '600', color: C.ink }}>Sign in</div>
            <div style={{ color: C.muted }}>Use your wheez team account.</div>
          </div>

          {error ? (
            <div
              role="alert"
              style={{
                background: C.redBg,
                border: '1px solid ' + C.redLine,
                color: C.red,
                borderRadius: '10px',
                padding: '10px 12px',
                fontWeight: '500',
                animation: 'adFade .15s',
              }}
            >
              {error}
            </div>
          ) : null}

          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '12px', fontWeight: '500', color: '#3F3F46' }}>Work email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              placeholder="you@wheez.ng"
              autoComplete="username"
              autoFocus
              aria-invalid={!!emailErr}
              style={input(!!emailErr)}
            />
            {emailErr ? <span style={{ fontSize: '12px', color: C.red }}>{emailErr}</span> : null}
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '12px', fontWeight: '500', color: '#3F3F46' }}>Password</span>
            <span style={{ position: 'relative', display: 'block' }}>
              <input
                type={show ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="Your password"
                autoComplete="current-password"
                aria-invalid={!!passErr}
                style={{ ...input(!!passErr), paddingRight: '64px' }}
              />
              <button
                type="button"
                onClick={() => setShow((v) => !v)}
                aria-label={show ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute',
                  right: '6px',
                  top: '6px',
                  height: '30px',
                  padding: '0 8px',
                  border: 'none',
                  borderRadius: '8px',
                  background: 'none',
                  color: C.muted,
                  fontSize: '12px',
                  fontWeight: '500',
                  cursor: 'pointer',
                }}
                className="wz-ghost"
              >
                {show ? 'Hide' : 'Show'}
              </button>
            </span>
            {passErr ? <span style={{ fontSize: '12px', color: C.red }}>{passErr}</span> : null}
          </label>

          <button
            type="submit"
            disabled={busy}
            style={{
              height: '42px',
              border: 'none',
              borderRadius: '10px',
              background: busy ? C.orangeSoft : C.orange,
              color: '#fff',
              fontSize: '13px',
              fontWeight: '600',
              cursor: busy ? 'default' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            {busy ? (
              <span
                style={{
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  border: '2px solid rgba(255,255,255,.45)',
                  borderTopColor: '#fff',
                  animation: 'adSpin .8s linear infinite',
                }}
              ></span>
            ) : null}
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div style={{ textAlign: 'center', color: C.muted, fontSize: '12px' }}>
          Forgot your password? Ask an Admin on your team to reset it.
        </div>
      </div>
    </div>
  );
}
