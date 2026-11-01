import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Notifications
export default function Notifications({ $ }) {
  return (
    <div
      data-screen-label="Notifications"
      style={{
        position: 'absolute',
        top: '30px',
        left: '0',
        right: '0',
        bottom: '0',
        zIndex: '27',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        animation: 'vFade .2s',
      }}
    >
      <div
        style={{
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '8px 12px',
          borderBottom: '1px solid #F2EBE5',
        }}
      >
        <button
          onClick={$.closeView}
          aria-label="Back"
          style={{
            width: '56px',
            height: '56px',
            border: 'none',
            borderRadius: '16px',
            background: '#F6F1EC',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6"></path>
          </svg>
        </button>
        <span style={{ fontSize: '22px', fontWeight: '800' }}>Notifications</span>
      </div>
      <div style={{ flex: '1', overflowY: 'auto', minHeight: '0' }}>
        <div
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            padding: '6px 16px 20px',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {each($.inbox, (n, i23) => (
            <Fragment key={i23}>
              <div
                style={{ display: 'flex', gap: '12px', padding: '14px 0', borderBottom: '1px solid #F2EBE5' }}
              >
                <span
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: n?.dot ?? '',
                    marginTop: '7px',
                    flex: 'none',
                  }}
                ></span>
                <div
                  style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}
                >
                  <span style={{ fontSize: '16px', fontWeight: '800' }}>{t(n?.t)}</span>
                  <span style={{ fontSize: '14px', lineHeight: '1.45', color: '#5E4C41' }}>{t(n?.b)}</span>
                </div>
                <span style={{ fontSize: '12px', color: '#8F8279', whiteSpace: 'nowrap' }}>{t(n?.time)}</span>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
