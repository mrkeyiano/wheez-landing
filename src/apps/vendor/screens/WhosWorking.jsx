import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: 01 Log in · Who's working
export default function WhosWorking({ $ }) {
  return (
    <div
      data-screen-label="01 Log in · Who's working"
      style={{
        flex: '1',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 22px 28px',
        gap: '18px',
        animation: 'vFade .3s',
        maxWidth: '480px',
        width: '100%',
        margin: '0 auto',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <span style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '.08em', color: '#F2622E' }}>
          {t($.storeNameUp)}
        </span>
        <span style={{ fontSize: '28px', lineHeight: '1.15', fontWeight: '800', letterSpacing: '-.02em' }}>
          Who's working?
        </span>
        <span style={{ fontSize: '15px', lineHeight: '1.5', color: '#7D6B60' }}>
          Staff see orders. The owner also sees money and settings.
        </span>
      </div>
      {each($.whoList, (w, i1) => (
        <Fragment key={i1}>
          <button
            onClick={w?.pick}
            style={{
              minHeight: '72px',
              border: '2px solid #EDE3DB',
              borderRadius: '18px',
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '0 16px',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <span
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                background: w?.bg ?? '',
                color: '#fff',
                fontSize: '18px',
                fontWeight: '800',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              {t(w?.init)}
            </span>
            <span style={{ display: 'flex', flexDirection: 'column', flex: '1' }}>
              <span style={{ fontSize: '18px', fontWeight: '800' }}>{t(w?.name)}</span>
              <span style={{ fontSize: '14px', color: '#7D6B60' }}>{t(w?.role)}</span>
            </span>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#B5A69C"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6"></path>
            </svg>
          </button>
        </Fragment>
      ))}
    </div>
  );
}
