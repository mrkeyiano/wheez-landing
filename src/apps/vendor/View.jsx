import { Fragment } from 'react';
import { t, each } from '../../runtime/template';
import VendorApp from './screens/VendorApp';

// Generated from the design template (Wheez Vendor.dc.html, lean redesign). Each screen lives in ./screens.
export default function View($) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#E9E3DD',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '32px',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '32px 20px',
        boxSizing: 'border-box',
      }}
    >
      <VendorApp $={$} />
      {$.demoTools ? (
        <>
          <div
            style={{
              width: '320px',
              maxWidth: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              flex: 'none',
            }}
          >
            <div
              style={{
                background: '#fff',
                borderRadius: '22px',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.08em', color: '#F2622E' }}>
                WHEEZ FOR STORES · PROTOTYPE
              </span>
              <span style={{ fontSize: '14px', lineHeight: '1.5', color: '#5E4C41' }}>
                Mama Tee's Kitchen, Yaba. Orders, rider handover and payouts only. Menus and stock stay on the
                delivery apps.
              </span>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
                  gap: '4px',
                  background: '#F4EDE7',
                  padding: '4px',
                  borderRadius: '14px',
                }}
              >
                {each($.devOpts, (o, i35) => (
                  <Fragment key={i35}>
                    <button
                      onClick={o?.on}
                      style={{
                        height: '44px',
                        border: 'none',
                        borderRadius: '10px',
                        background: o?.bg ?? '',
                        fontSize: '14px',
                        fontWeight: '700',
                        cursor: 'pointer',
                      }}
                    >
                      {t(o?.label)}
                    </button>
                  </Fragment>
                ))}
              </div>
            </div>
            <div
              style={{
                background: '#fff',
                borderRadius: '22px',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.08em', color: '#7D6B60' }}>
                HERO FLOW
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {each($.heroSteps, (s, i36) => (
                  <Fragment key={i36}>
                    <button
                      onClick={s?.on}
                      style={{
                        minHeight: '36px',
                        borderRadius: '10px',
                        border: `2px solid ${s?.bd ?? ''}`,
                        background: s?.bg ?? '',
                        color: s?.fg ?? '',
                        fontSize: '13px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        padding: '4px 10px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <span style={{ fontSize: '11px', fontWeight: '800', opacity: '.7' }}>{t(s?.n)}</span>
                      {t(s?.label)}
                    </button>
                  </Fragment>
                ))}
              </div>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: '800',
                  letterSpacing: '.08em',
                  color: '#7D6B60',
                  marginTop: '6px',
                }}
              >
                PROBLEM FLOW
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {each($.probSteps, (s, i37) => (
                  <Fragment key={i37}>
                    <button
                      onClick={s?.on}
                      style={{
                        minHeight: '36px',
                        borderRadius: '10px',
                        border: `2px solid ${s?.bd ?? ''}`,
                        background: s?.bg ?? '',
                        color: s?.fg ?? '',
                        fontSize: '13px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        padding: '4px 10px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <span style={{ fontSize: '11px', fontWeight: '800', opacity: '.7' }}>{t(s?.n)}</span>
                      {t(s?.label)}
                    </button>
                  </Fragment>
                ))}
              </div>
            </div>
            <div
              style={{
                background: '#fff',
                borderRadius: '22px',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <button
                onClick={$.toggleDemo}
                style={{
                  height: '48px',
                  border: 'none',
                  borderRadius: '14px',
                  background: '#3A2419',
                  color: '#fff',
                  fontSize: '15px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 16px',
                }}
              >
                <span>Demo</span>
                <span>{t($.demoArrow)}</span>
              </button>
              {$.demoOpen ? (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {each($.demoActs, (a, i38) => (
                      <Fragment key={i38}>
                        <button
                          onClick={a?.on}
                          style={{
                            minHeight: '38px',
                            border: 'none',
                            borderRadius: '10px',
                            background: '#F6F1EC',
                            fontSize: '13.5px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            textAlign: 'left',
                            padding: '6px 12px',
                          }}
                          className="scp0"
                        >
                          {t(a?.label)}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
