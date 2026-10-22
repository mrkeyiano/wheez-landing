import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Support chat
export default function SupportChat({ $ }) {
  return (
    <div
      data-screen-label="Support chat"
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
          borderBottom: '1px solid #EEEBE7',
        }}
      >
        <button
          onClick={$.backSupport}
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
        <span style={{ fontSize: '18px', fontWeight: '800' }}>wheez support</span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '14px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {each($.sup, (m, i44) => (
          <Fragment key={i44}>
            <div style={{ display: 'flex', justifyContent: m?.justify ?? '' }}>
              <div
                style={{
                  maxWidth: '270px',
                  background: m?.bg ?? '',
                  color: m?.fg ?? '',
                  borderRadius: '16px',
                  padding: '10px 14px',
                  fontSize: '15px',
                  lineHeight: '1.45',
                }}
              >
                {t(m?.text)}
              </div>
            </div>
          </Fragment>
        ))}
      </div>
      <div style={{ padding: '10px 18px 26px', display: 'flex', gap: '8px', borderTop: '1px solid #EEEBE7' }}>
        <input
          value={$.supText ?? ''}
          onChange={$.onSup}
          placeholder="Type a message"
          style={{
            flex: '1',
            height: '48px',
            borderRadius: '999px',
            border: '1.5px solid #E6E3DF',
            padding: '0 16px',
            fontSize: '15px',
            outline: 'none',
          }}
        />
        <button
          onClick={$.sendSup}
          style={{
            height: '48px',
            padding: '0 18px',
            border: 'none',
            borderRadius: '999px',
            background: '#1E1E1E',
            color: '#fff',
            fontSize: '15px',
            fontWeight: '700',
            cursor: 'pointer',
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
