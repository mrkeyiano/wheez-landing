import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Support chat
export default function SupportChat({ $ }) {
  return (
    <div
      data-screen-label="Support chat"
      style={{
        position: 'absolute',
        top: '30px',
        left: '0',
        right: '0',
        bottom: '0',
        zIndex: '45',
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
          onClick={$.closeSupport}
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
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '20px', fontWeight: '800' }}>Wheez support</span>
          <span style={{ fontSize: '13px', color: '#17803D', fontWeight: '700' }}>
            Usually replies in 2 min
          </span>
        </div>
      </div>
      <div style={{ flex: '1', overflowY: 'auto', minHeight: '0', background: '#FAF6F2' }}>
        <div
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          {each($.sup, (m, i24) => (
            <Fragment key={i24}>
              <div
                style={{
                  alignSelf: m?.align ?? '',
                  maxWidth: '80%',
                  background: m?.bg ?? '',
                  color: m?.fg ?? '',
                  borderRadius: '18px',
                  padding: '10px 14px',
                  fontSize: '15px',
                  lineHeight: '1.45',
                }}
              >
                {t(m?.text)}
              </div>
            </Fragment>
          ))}
        </div>
      </div>
      <div
        style={{
          flex: 'none',
          display: 'flex',
          gap: '8px',
          padding: '10px 12px',
          borderTop: '1px solid #F2EBE5',
        }}
      >
        <input
          value={$.supText ?? ''}
          onChange={$.onSupText}
          placeholder="Type a message"
          style={{
            flex: '1',
            minWidth: '0',
            height: '56px',
            border: '2px solid #EDE3DB',
            borderRadius: '16px',
            padding: '0 14px',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
        <button
          onClick={$.sendSup}
          style={{
            height: '56px',
            padding: '0 18px',
            border: 'none',
            borderRadius: '16px',
            background: '#F2622E',
            color: '#fff',
            fontSize: '16px',
            fontWeight: '800',
            cursor: 'pointer',
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
