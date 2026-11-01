import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: 01 Log in · Not live yet
export default function NotLiveYet({ $ }) {
  return (
    <div
      data-screen-label="01 Log in · Not live yet"
      style={{
        flex: '1',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px 22px 28px',
        gap: '18px',
        animation: 'vFade .3s',
        maxWidth: '480px',
        width: '100%',
        margin: '0 auto',
        boxSizing: 'border-box',
        overflowY: 'auto',
      }}
    >
      <button
        onClick={$.backPhone}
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
          flex: 'none',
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
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <span style={{ fontSize: '28px', lineHeight: '1.15', fontWeight: '800', letterSpacing: '-.02em' }}>
          Your store is almost live
        </span>
        <span style={{ fontSize: '15px', lineHeight: '1.5', color: '#7D6B60' }}>
          {t($.pendStore)} · Your Wheez agent handles each step with you.
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          border: '2px solid #EDE3DB',
          borderRadius: '20px',
          padding: '6px 16px',
        }}
      >
        {each($.pendSteps, (p, i2) => (
          <Fragment key={i2}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                minHeight: '58px',
                borderBottom: '1px solid #F2EBE5',
              }}
            >
              <span
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  background: p?.bg ?? '',
                  border: `2px solid ${p?.bd ?? ''}`,
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flex: 'none',
                  boxSizing: 'border-box',
                  fontSize: '14px',
                  fontWeight: '800',
                }}
              >
                {t(p?.mark)}
              </span>
              <span style={{ flex: '1', fontSize: '16px', fontWeight: p?.fw ?? '' }}>{t(p?.label)}</span>
              <span style={{ fontSize: '13px', fontWeight: '700', color: p?.fg ?? '' }}>{t(p?.state)}</span>
            </div>
          </Fragment>
        ))}
      </div>
      <div style={{ flex: '1' }}></div>
      <button
        onClick={$.talkAgent}
        style={{
          height: '60px',
          border: 'none',
          borderRadius: '16px',
          background: '#F2622E',
          color: '#fff',
          fontSize: '17px',
          fontWeight: '800',
          cursor: 'pointer',
          flex: 'none',
        }}
      >
        Talk to your Wheez agent
      </button>
    </div>
  );
}
