import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Notifications
export default function Notifications({ $ }) {
  return (
    <div
      data-screen-label="Notifications"
      style={{ flex: '1', display: 'flex', flexDirection: 'column', minHeight: '0', animation: 'vFade .25s' }}
    >
      <div
        style={{
          height: '56px',
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '0 10px',
        }}
      >
        <button
          onClick={$.closeView}
          aria-label="Back"
          style={{
            width: '44px',
            height: '44px',
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 6-6 6 6 6"></path>
          </svg>
        </button>
        <span style={{ fontSize: '18px', fontWeight: '800' }}>Notifications</span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '0 18px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        {each($.inbox, (n, i45) => (
          <Fragment key={i45}>
            <div
              style={{
                background: '#F7F6F3',
                borderRadius: '14px',
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '3px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                <span style={{ fontSize: '15px', fontWeight: '700' }}>{t(n?.t)}</span>
                <span style={{ fontSize: '12px', color: '#8A8784', flex: 'none' }}>{t(n?.time)}</span>
              </div>
              <span style={{ fontSize: '13.5px', lineHeight: '1.45', color: '#5C5955' }}>{t(n?.b)}</span>
            </div>
          </Fragment>
        ))}
        {$.inboxEmpty ? (
          <>
            <span style={{ padding: '40px', textAlign: 'center', color: '#8A8784' }}>
              No notifications yet.
            </span>
          </>
        ) : null}
      </div>
    </div>
  );
}
