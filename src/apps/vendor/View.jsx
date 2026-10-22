import { Fragment } from 'react';
import { t, each } from '../../runtime/template';
import VendorApp from './screens/VendorApp';

// Generated from the design template. Each screen lives in ./screens.
export default function View($) {
  return (
    <>
      <div
        style={{
          minHeight: '100vh',
          background: '#EDEBE8',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          boxSizing: 'border-box',
        }}
      >
        <VendorApp $={$} />
        {$.demoTools ? (
          <div
            style={{
              position: 'fixed',
              right: '20px',
              bottom: '20px',
              zIndex: '100',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: '10px',
            }}
          >
            {$.demoOpen ? (
              <>
                <div
                  style={{
                    width: '240px',
                    maxHeight: '70vh',
                    overflow: 'auto',
                    background: '#fff',
                    borderRadius: '18px',
                    boxShadow: '0 16px 40px rgba(0,0,0,.18)',
                    padding: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    animation: 'vFade .2s',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: '800',
                      letterSpacing: '.08em',
                      color: '#8A8784',
                      padding: '0 4px 4px',
                    }}
                  >
                    DEMO CONTROLS
                  </span>
                  {each($.demo, (d, i54) => (
                    <Fragment key={i54}>
                      <button
                        onClick={d?.go}
                        style={{
                          height: '38px',
                          border: 'none',
                          borderRadius: '10px',
                          background: '#F7F6F3',
                          fontSize: '13.5px',
                          fontWeight: '600',
                          cursor: 'pointer',
                          textAlign: 'left',
                          padding: '0 12px',
                        }}
                        className="scp0"
                      >
                        {t(d?.label)}
                      </button>
                    </Fragment>
                  ))}
                </div>
              </>
            ) : null}
            <button
              onClick={$.toggleDemo}
              style={{
                height: '44px',
                padding: '0 18px',
                borderRadius: '999px',
                border: 'none',
                background: '#1E1E1E',
                color: '#fff',
                fontSize: '14px',
                fontWeight: '700',
                cursor: 'pointer',
                boxShadow: '0 8px 20px rgba(0,0,0,.2)',
              }}
            >
              Demo controls
            </button>
          </div>
        ) : null}
      </div>
    </>
  );
}
