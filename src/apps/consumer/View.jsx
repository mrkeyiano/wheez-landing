import { Fragment } from 'react';
import { t, each } from '../../runtime/template';
import Phone from './screens/Phone';

// Generated from the design template. Each screen lives in ./screens.
export default function View($) {
  return (
    <>
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '32px 16px',
          boxSizing: 'border-box',
        }}
      >
        <Phone $={$} />
      </div>
      {$.demoClosed ? (
        <>
          <button
            onClick={$.toggleDemo}
            style={{
              position: 'fixed',
              right: '20px',
              bottom: '20px',
              zIndex: '100',
              height: '40px',
              padding: '0 16px',
              borderRadius: '999px',
              border: 'none',
              background: '#1E1E1E',
              color: '#fff',
              fontSize: '13px',
              fontWeight: '500',
              cursor: 'pointer',
              boxShadow: '0 6px 20px rgba(0,0,0,.2)',
            }}
          >
            Demo controls
          </button>
        </>
      ) : null}
      {$.demoOpen ? (
        <>
          <div onClick={$.toggleDemo} style={{ position: 'fixed', inset: '0', zIndex: '99' }}></div>
          <div
            style={{
              position: 'fixed',
              right: '20px',
              bottom: '20px',
              zIndex: '100',
              width: '290px',
              maxHeight: 'calc(100vh - 40px)',
              overflow: 'auto',
              background: '#fff',
              borderRadius: '18px',
              boxShadow: '0 16px 50px rgba(0,0,0,.22)',
              padding: '16px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              animation: 'wzFade .2s',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '15px', fontWeight: '700' }}>Demo controls</span>
              <button
                onClick={$.toggleDemo}
                style={{
                  border: 'none',
                  background: '#F3F1EE',
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                ✕
              </button>
            </div>
            <button
              onClick={$.resetDemo}
              style={{
                height: '38px',
                border: 'none',
                borderRadius: '10px',
                background: '#F2622E',
                color: '#fff',
                fontSize: '13px',
                fontWeight: '500',
                cursor: 'pointer',
              }}
            >
              Reset prototype
            </button>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span
                style={{
                  font: "500 10.5px/1 'Poppins',sans-serif",
                  color: '#8A8784',
                  textTransform: 'uppercase',
                  letterSpacing: '.06em',
                }}
              >
                Screenshot result
              </span>
              <div
                style={{
                  display: 'flex',
                  gap: '4px',
                  background: '#F3F1EE',
                  padding: '3px',
                  borderRadius: '10px',
                }}
              >
                {each($.outcomeSegs, (g, i35) => (
                  <Fragment key={i35}>
                    <button
                      onClick={g?.onClick}
                      style={{
                        flex: '1',
                        border: 'none',
                        cursor: 'pointer',
                        height: '30px',
                        borderRadius: '8px',
                        fontSize: '11.5px',
                        fontWeight: '600',
                        background: g?.bg ?? '',
                        color: g?.fg ?? '',
                        boxShadow: g?.sh ?? '',
                      }}
                    >
                      {t(g?.label)}
                    </button>
                  </Fragment>
                ))}
              </div>
            </div>
            <button
              onClick={$.expireTimer}
              style={{
                height: '34px',
                border: '1px solid #E6E3DF',
                borderRadius: '10px',
                background: '#fff',
                fontSize: '12.5px',
                fontWeight: '500',
                cursor: 'pointer',
              }}
            >
              Expire payment timer (5s)
            </button>
            {each($.demoGroups, (grp, i36) => (
              <Fragment key={i36}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span
                    style={{
                      font: "500 10.5px/1 'Poppins',sans-serif",
                      color: '#8A8784',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                    }}
                  >
                    {t(grp?.title)}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {each(grp?.items, (j, i37) => (
                      <Fragment key={i37}>
                        <button
                          onClick={j?.go}
                          style={{
                            height: '30px',
                            padding: '0 10px',
                            border: 'none',
                            borderRadius: '8px',
                            background: '#F7F6F3',
                            fontSize: '12px',
                            fontWeight: '500',
                            cursor: 'pointer',
                          }}
                          className="scp5"
                        >
                          {t(j?.label)}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </Fragment>
            ))}
            <span style={{ fontSize: '11.5px', lineHeight: '1.45', color: '#8A8784' }}>
              Yakojeun: normal delivery. Yellow Chilli: 2 items unavailable. Chicken Republic (Glovo):
              declined.
            </span>
          </div>
        </>
      ) : null}
    </>
  );
}
