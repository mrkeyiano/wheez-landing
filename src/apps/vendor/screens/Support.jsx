import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Support
export default function Support({ $ }) {
  return (
    <div
      data-screen-label="Support"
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
        <span style={{ fontSize: '18px', fontWeight: '800' }}>{'Help & support'}</span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '0 18px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <button
          onClick={$.supChat}
          style={{
            height: '58px',
            border: 'none',
            borderRadius: '14px',
            background: '#F2622E',
            color: '#fff',
            fontSize: '17px',
            fontWeight: '700',
            cursor: 'pointer',
          }}
        >
          Chat with wheez support
        </button>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={$.supWa}
            style={{
              flex: '1',
              height: '52px',
              border: '1.5px solid #E6E3DF',
              borderRadius: '14px',
              background: '#fff',
              fontSize: '15px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            WhatsApp
          </button>
          <button
            onClick={$.supCall}
            style={{
              flex: '1',
              height: '52px',
              border: '1.5px solid #E6E3DF',
              borderRadius: '14px',
              background: '#fff',
              fontSize: '15px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            Call us
          </button>
        </div>
        <span style={{ fontSize: '14px', fontWeight: '800', marginTop: '8px' }}>Help centre</span>
        {each($.helpTopics, (h, i43) => (
          <Fragment key={i43}>
            <button
              onClick={h?.go}
              style={{
                border: 'none',
                background: '#F7F6F3',
                borderRadius: '12px',
                padding: '14px',
                textAlign: 'left',
                fontSize: '15px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              {t(h?.t)}
            </button>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
