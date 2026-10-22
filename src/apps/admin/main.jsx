import '../../runtime/fullpage.css';
import './design.css';
import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { DesignHost } from '../../runtime/DesignHost';
import { adminSession } from '../../lib/auth/session';
import { adminApi } from '../../lib/api/admin';
import AdminLogic from './logic';
import View from './View';
import Login from './Login';

// Gate: no valid admin session -> Login. Expiry, a 401 from the API, or a
// sign-out in another tab clears the session and brings the Login back.
function AdminRoot() {
  const [session, setSession] = useState(() => adminSession.get());

  useEffect(() => adminSession.subscribe(setSession), []);

  // Check the stored token is still accepted (a 401 clears the session).
  useEffect(() => {
    if (session) adminApi.me().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.token]);

  // Sign out when the session expires while the page is open.
  useEffect(() => {
    if (!session?.expiresAt) return;
    const ms = session.expiresAt - Date.now();
    const id = setTimeout(() => adminSession.clear(), Math.max(0, Math.min(ms, 2147483647)));
    return () => clearTimeout(id);
  }, [session?.expiresAt]);

  if (!session) {
    return (
      <Login
        onSignedIn={({ token, user, expiresAt }) => adminSession.set({ token, user, expiresAt: expiresAt || null })}
      />
    );
  }
  return <Dashboard key={session.token} user={session.user} />;
}

function logout() {
  adminApi
    .logout()
    .catch(() => {})
    .finally(() => adminSession.clear());
}

function Dashboard({ user }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setError(null);
    adminApi
      .bootstrap()
      .then((d) => alive && setData(d))
      .catch((e) => alive && setError(e));
    return () => {
      alive = false;
    };
  }, [attempt]);

  if (error) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          padding: '24px',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '16px', fontWeight: '600' }}>Couldn't load the dashboard</div>
        <div style={{ color: '#71717A' }}>{error.message || 'Please try again.'}</div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setAttempt((n) => n + 1)}
            style={{
              height: '36px',
              padding: '0 14px',
              border: '1px solid #F2622E',
              borderRadius: '10px',
              background: '#F2622E',
              color: '#fff',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
          <button
            onClick={logout}
            style={{
              height: '36px',
              padding: '0 14px',
              border: '1px solid #E4E4E7',
              borderRadius: '10px',
              background: '#fff',
              fontWeight: '500',
              cursor: 'pointer',
            }}
          >
            Log out
          </button>
        </div>
      </div>
    );
  }
  if (!data) return null;
  return <DesignHost logic={AdminLogic} view={View} data={data} user={user} onLogout={logout} />;
}

createRoot(document.getElementById('root')).render(<AdminRoot />);
