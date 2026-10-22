import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Application status
export default function ApplicationStatus({ $ }) {
  return (
    <div
      data-screen-label="Application status"
      style={{
        flex: '1',
        display: 'flex',
        flexDirection: 'column',
        padding: '28px 24px 40px',
        gap: '22px',
        animation: 'vFade .3s',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span
          style={{
            alignSelf: 'flex-start',
            height: '28px',
            padding: '0 12px',
            borderRadius: '999px',
            background: '#FFE7B3',
            color: '#7A4B00',
            display: 'flex',
            alignItems: 'center',
            fontSize: '12.5px',
            fontWeight: '700',
          }}
        >
          Not live yet
        </span>
        <span style={{ fontSize: '28px', lineHeight: '1.15', fontWeight: '800', letterSpacing: '-.02em' }}>
          Your application is under review
        </span>
        <span style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784' }}>
          Most stores go live within 3 working days.
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {each($.pendSteps, (p, i3) => (
          <Fragment key={i3}>
            <div style={{ display: 'flex', gap: '14px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '22px' }}>
                <div
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    background: p?.dotBg ?? '',
                    border: `2px solid ${p?.dotBd ?? ''}`,
                    boxSizing: 'border-box',
                    flex: 'none',
                  }}
                ></div>
                {p?.hasLine ? (
                  <>
                    <div
                      style={{ flex: '1', width: '2px', minHeight: '30px', background: p?.line ?? '' }}
                    ></div>
                  </>
                ) : null}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', paddingBottom: '18px' }}>
                <span style={{ fontSize: '16px', fontWeight: p?.w ?? '', color: p?.fg ?? '' }}>
                  {t(p?.label)}
                </span>
                <span style={{ fontSize: '13px', color: '#8A8784' }}>{t(p?.sub)}</span>
              </div>
            </div>
          </Fragment>
        ))}
      </div>
      <div style={{ flex: '1' }}></div>
      <button
        onClick={$.pendCall}
        style={{
          height: '56px',
          border: 'none',
          borderRadius: '14px',
          background: '#F2622E',
          color: '#fff',
          fontSize: '17px',
          fontWeight: '700',
          cursor: 'pointer',
        }}
      >
        Call onboarding team
      </button>
      <button
        onClick={$.pendLogout}
        style={{
          height: '48px',
          border: 'none',
          background: 'none',
          fontSize: '15px',
          fontWeight: '500',
          color: '#8A8784',
          cursor: 'pointer',
        }}
      >
        Log out
      </button>
    </div>
  );
}
