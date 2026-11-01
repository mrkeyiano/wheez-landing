import { useEffect, useState } from 'react';
import { adminApi } from '../../lib/api/admin';

// Sign-in for the operations dashboard. The design has no login screen, so
// this one reuses the dashboard's tokens: Poppins 13px, #F7F7F8 canvas, white
// cards with #E7E7EA borders, 10px inputs, #F2622E primary.
//
// Email -> emailed sign-in link -> the link opens /admin/?token=… -> verify,
// asking for the authenticator code when the account has one.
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

// Reads the sign-in link token from the address bar once, then removes it.
function takeLinkToken() {
  const url = new URL(window.location.href);
  const t = url.searchParams.get('token');
  if (t) {
    url.searchParams.delete('token');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  }
  return t;
}

export default function Login({ onSignedIn }) {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  // The link token from the address bar, whether the link was sent, and whether
  // the account needs an authenticator code.
  const [linkToken, setLinkToken] = useState(takeLinkToken);
  const [sent, setSent] = useState(false);
  const [needCode, setNeedCode] = useState(false);
  const askEmail = !linkToken && !needCode;
  const askSecret = needCode;

  const emailErr =
    askEmail && tried && !email.trim()
      ? 'Enter your work email'
      : askEmail && tried && !emailOk(email)
        ? 'Enter a valid email address'
        : '';
  const codeErr = askSecret && tried && !/^\d{6}$/.test(code) ? 'Enter the 6-digit code' : '';

  async function verify(totp) {
    setBusy(true);
    setError('');
    try {
      const res = await adminApi.verifyMagicLink({ token: linkToken, totp });
      if (res.totpRequired) {
        setNeedCode(true);
        setBusy(false);
        return;
      }
      onSignedIn(res);
    } catch (err) {
      setError(err?.message || 'This sign-in link has expired or was already used. Request a new one.');
      // A bad link (not a wrong code) goes back to asking for the email.
      if (!totp) {
        setLinkToken(null);
        setNeedCode(false);
      }
      setBusy(false);
    }
  }

  // Opened from the emailed link: sign in straight away.
  useEffect(() => {
    if (linkToken) verify();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function submit(e) {
    e.preventDefault();
    setTried(true);
    setError('');
    if (busy) return;
    if (needCode) {
      if (/^\d{6}$/.test(code)) verify(code);
      return;
    }
    if (!email.trim() || !emailOk(email)) return;
    setBusy(true);
    try {
      await adminApi.requestMagicLink({ email: email.trim().toLowerCase() });
      setSent(true);
      setBusy(false);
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
            <div style={{ color: C.muted }}>
              {needCode
                ? 'Enter the code from your authenticator app.'
                : linkToken
                  ? 'Signing you in…'
                  : "We'll email you a sign-in link."}
            </div>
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

          {sent ? (
            <div
              role="status"
              style={{
                background: '#F4F4F5',
                border: '1px solid ' + C.line,
                color: C.ink,
                borderRadius: '10px',
                padding: '10px 12px',
                fontWeight: '500',
                animation: 'adFade .15s',
              }}
            >
              Check your inbox. We sent a sign-in link to {email.trim().toLowerCase()}.
            </div>
          ) : null}

          {askEmail ? (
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
          ) : null}

          {askSecret ? (
            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span style={{ fontSize: '12px', fontWeight: '500', color: '#3F3F46' }}>Authenticator code</span>
              <input
                type="text"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                  setError('');
                }}
                placeholder="6-digit code"
                inputMode="numeric"
                autoFocus
                autoComplete="one-time-code"
                aria-invalid={!!codeErr}
                style={input(!!codeErr)}
              />
              {codeErr ? <span style={{ fontSize: '12px', color: C.red }}>{codeErr}</span> : null}
            </label>
          ) : null}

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
            {busy
              ? linkToken || needCode
                ? 'Signing in…'
                : 'Sending…'
              : linkToken || needCode
                ? 'Sign in'
                : sent
                  ? 'Resend link'
                  : 'Email me a sign-in link'}
          </button>
        </form>

        <div style={{ textAlign: 'center', color: C.muted, fontSize: '12px' }}>
          The link works once. Lost access to your authenticator? Ask an Admin on your team.
        </div>
      </div>
    </div>
  );
}
