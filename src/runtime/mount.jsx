import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { DesignHost } from './DesignHost';

// Loads a surface's data (mock JSON or live API), then mounts its logic + view.
// The design logic manages its own timers, so StrictMode's double mount is not used.
export function mountDesign({ logic, view, load, props = {}, wrap }) {
  function Boot() {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
      let alive = true;
      setError(null);
      Promise.resolve(load ? load() : {})
        .then((d) => alive && setData(d))
        .catch((e) => alive && setError(e));
      return () => {
        alive = false;
      };
    }, [attempt]);

    if (error) return <LoadError error={error} retry={() => setAttempt((n) => n + 1)} />;
    if (!data) return null;
    const host = <DesignHost logic={logic} view={view} data={data} {...props} />;
    return wrap ? wrap(host) : host;
  }

  createRoot(document.getElementById('root')).render(<Boot />);
}

function LoadError({ error, retry }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
        padding: 24,
        boxSizing: 'border-box',
        textAlign: 'center',
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div style={{ fontSize: 18, fontWeight: 600 }}>We couldn't load this page</div>
      <div style={{ fontSize: 14, color: '#8A8784', maxWidth: 360 }}>{error?.message || 'Please try again.'}</div>
      <button
        onClick={retry}
        style={{
          height: 44,
          padding: '0 22px',
          border: 'none',
          borderRadius: 12,
          background: '#FF0000',
          color: '#fff',
          fontSize: 15,
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        Try again
      </button>
    </div>
  );
}
