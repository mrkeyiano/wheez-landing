import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Connect app
export default function ConnectApp({ $ }) {
  return (
    <div
      data-screen-label="Connect app"
      style={{
        position: 'absolute',
        inset: '0',
        display: 'flex',
        flexDirection: 'column',
        background: '#fff',
        paddingTop: '50px',
        boxSizing: 'border-box',
        animation: $.anim ?? '',
      }}
    >
      <div style={{ height: '52px', flex: 'none', display: 'flex', alignItems: 'center', padding: '0 12px' }}>
        <button
          onClick={$.back}
          style={{
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            height: '44px',
            padding: '0 8px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '16px',
            fontWeight: '500',
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 6-6 6 6 6"></path>
          </svg>
          Back
        </button>
      </div>
      <div
        style={{ flex: '1', padding: '8px 20px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        <div
          style={{
            fontSize: '30px',
            lineHeight: '1.12',
            fontWeight: '700',
            letterSpacing: '-.02em',
            padding: '0 4px 12px',
          }}
        >
          {'Connect a '}
          <span style={{ color: '#F2622E' }}>food app</span>
        </div>
        {each($.platforms, (p, i3) => (
          <Fragment key={i3}>
            <button
              onClick={p?.open}
              style={{
                border: 'none',
                background: '#F7F6F3',
                borderRadius: '18px',
                padding: '14px 16px',
                display: 'flex',
                gap: '14px',
                alignItems: 'center',
                cursor: 'pointer',
                textAlign: 'left',
              }}
              className="scp5"
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  flex: 'none',
                  borderRadius: '14px',
                  background: p?.logoBg ?? '',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  role="img"
                  aria-label={p?.name}
                  style={{
                    position: 'absolute',
                    width: p?.lw ?? '',
                    left: p?.ll ?? '',
                    top: p?.lt ?? '',
                    aspectRatio: p?.ar ?? '',
                    backgroundImage: p?.bgImg ?? '',
                    backgroundSize: '100% 100%',
                    clipPath: p?.clip ?? '',
                  }}
                ></div>
              </div>
              <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                <span style={{ fontSize: '17px', fontWeight: '600' }}>{t(p?.name)}</span>
                <span style={{ fontSize: '13px', color: '#8A8784' }}>{t(p?.desc)}</span>
              </div>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  padding: '8px 13px',
                  borderRadius: '999px',
                  background: p?.pillBg ?? '',
                  color: p?.pillFg ?? '',
                }}
              >
                {t(p?.pill)}
              </span>
            </button>
          </Fragment>
        ))}
        <div style={{ fontSize: '13px', lineHeight: '1.5', color: '#8A8784', padding: '8px 4px' }}>
          We only read your cart. We never order or pay on your behalf.
        </div>
      </div>
    </div>
  );
}
