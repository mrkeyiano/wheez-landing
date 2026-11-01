import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Rx check
export default function RxCheck({ $ }) {
  return (
    <div
      data-screen-label="Rx check"
      style={{
        position: 'absolute',
        top: '30px',
        left: '0',
        right: '0',
        bottom: '0',
        zIndex: '34',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        animation: 'vFade .2s',
      }}
    >
      <div
        style={{
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '8px 12px',
          borderBottom: '1px solid #F2EBE5',
        }}
      >
        <button
          onClick={$.closeRx}
          aria-label="Back"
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
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#C62E22' }}>
            PRESCRIPTION CHECK
          </span>
          <span style={{ fontSize: '20px', fontWeight: '800' }}>
            {t($.rx?.id)} · {t($.rx?.item)}
          </span>
        </div>
      </div>
      <div style={{ flex: '1', overflowY: 'auto', minHeight: '0' }}>
        <div
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div
            style={{
              height: '220px',
              borderRadius: '18px',
              background: 'repeating-linear-gradient(135deg,#F4EDE7 0 12px,#EEE5DC 12px 24px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              color: '#7D6B60',
              textAlign: 'center',
              padding: '12px',
              boxSizing: 'border-box',
            }}
          >
            <span style={{ fontSize: '15px', fontWeight: '800' }}>Prescription photo from customer</span>
            <span style={{ fontSize: '13px' }}>Tap to zoom</span>
          </div>
          <div
            style={{
              background: '#F6F1EC',
              borderRadius: '14px',
              padding: '12px 14px',
              fontSize: '15px',
              lineHeight: '1.5',
            }}
          >
            <b>Name on order:</b> {t($.rx?.name)}
            <br />
            <b>Item:</b> {t($.rx?.itemLine)}
          </div>
          {each($.rx?.checks, (c, i31) => (
            <Fragment key={i31}>
              <button
                onClick={c?.toggle}
                style={{
                  minHeight: '56px',
                  border: '2px solid #EDE3DB',
                  borderRadius: '14px',
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '0 14px',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '8px',
                    border: `2.5px solid ${c?.bd ?? ''}`,
                    background: c?.bg ?? '',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
                    boxSizing: 'border-box',
                  }}
                >
                  {c?.on ? (
                    <>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12l5 5 9-10"></path>
                      </svg>
                    </>
                  ) : null}
                </span>
                <span style={{ fontSize: '16px', fontWeight: '700' }}>{t(c?.label)}</span>
              </button>
            </Fragment>
          ))}
          <button
            onClick={$.rx?.approve}
            style={{
              height: '64px',
              border: 'none',
              borderRadius: '18px',
              background: $.rx?.okBg ?? '',
              color: '#fff',
              fontSize: '18px',
              fontWeight: '800',
              cursor: 'pointer',
              marginTop: '4px',
            }}
          >
            Prescription is OK
          </button>
          <button
            onClick={$.rx?.reject}
            style={{
              height: '56px',
              border: '2px solid #C62E22',
              borderRadius: '16px',
              background: '#fff',
              color: '#C62E22',
              fontSize: '16px',
              fontWeight: '800',
              cursor: 'pointer',
            }}
          >
            Reject Rx
          </button>
        </div>
      </div>
    </div>
  );
}
