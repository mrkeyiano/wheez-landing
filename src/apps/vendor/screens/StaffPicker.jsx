import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Staff picker
export default function StaffPicker({ $ }) {
  return (
    <div
      data-screen-label="Staff picker"
      style={{
        flex: '1',
        display: 'flex',
        flexDirection: 'column',
        padding: '28px 24px 40px',
        gap: '20px',
        animation: 'vFade .3s',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <span style={{ fontSize: '28px', fontWeight: '800', letterSpacing: '-.02em' }}>Who's working?</span>
        <span style={{ fontSize: '15px', color: '#8A8784' }}>
          {t($.homeStore?.name)}
          {' · '}
          {t($.homeStore?.branch)}
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {each($.staffPick, (p, i2) => (
          <Fragment key={i2}>
            <button
              onClick={p?.pick}
              style={{
                border: 'none',
                background: '#F7F6F3',
                borderRadius: '18px',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                cursor: 'pointer',
                textAlign: 'left',
              }}
              className="scp0"
            >
              <span
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  background: '#FFC83D',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '17px',
                  fontWeight: '700',
                  flex: 'none',
                }}
              >
                {t(p?.initials)}
              </span>
              <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontSize: '18px', fontWeight: '700' }}>{t(p?.name)}</span>
                <span style={{ fontSize: '13.5px', color: '#8A8784' }}>{t(p?.role)}</span>
              </span>
            </button>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
