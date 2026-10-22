import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Promotions
export default function Promotions({ $ }) {
  return (
    <div
      data-screen-label="Promotions"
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
        <span style={{ fontSize: '18px', fontWeight: '800' }}>Promotions</span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '0 18px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <span style={{ fontSize: '13.5px', lineHeight: '1.45', color: '#5C5955' }}>
          Optional. Each campaign shows who pays for the extra discount.
        </span>
        {each($.promoList, (p, i33) => (
          <Fragment key={i33}>
            <div
              style={{
                border: '1.5px solid #EEEBE7',
                borderRadius: '18px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <span style={{ fontSize: '18px', fontWeight: '800' }}>{t(p?.title)}</span>
                <button
                  onClick={p?.toggle}
                  aria-label="Join"
                  style={{
                    width: '52px',
                    height: '32px',
                    borderRadius: '16px',
                    border: 'none',
                    background: p?.trackBg ?? '',
                    position: 'relative',
                    cursor: 'pointer',
                    flex: 'none',
                    transition: 'background .2s',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '3px',
                      left: p?.knob ?? '',
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      background: '#fff',
                      transition: 'left .2s',
                      boxShadow: '0 1px 3px rgba(0,0,0,.2)',
                    }}
                  ></span>
                </button>
              </div>
              <span style={{ fontSize: '14.5px' }}>{t(p?.desc)}</span>
              <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#B5461C' }}>{t(p?.fund)}</span>
              <span style={{ fontSize: '13px', color: '#8A8784' }}>
                {'Expected: '}
                {t(p?.impact)}
                {' · '}
                {t(p?.state)}
              </span>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
