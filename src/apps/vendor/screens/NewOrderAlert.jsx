import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: 03 New order alert
export default function NewOrderAlert({ $ }) {
  return (
    <div
      data-screen-label="03 New order alert"
      style={{
        position: 'absolute',
        top: '30px',
        left: '0',
        right: '0',
        bottom: '0',
        zIndex: '30',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          flex: 'none',
          animation: 'vFlash 1s infinite',
          color: '#fff',
          padding: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <span
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 'none',
          }}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ animation: 'vRing 1s infinite' }}
          >
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
          </svg>
        </span>
        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', minWidth: '0' }}>
          <span style={{ fontSize: '14px', fontWeight: '800', letterSpacing: '.08em' }}>NEW ORDER</span>
          <span style={{ fontSize: '30px', fontWeight: '800', lineHeight: '1.05' }}>{t($.al?.id)}</span>
        </div>
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"></path>
        </svg>
      </div>
      <div style={{ flex: '1', overflowY: 'auto', minHeight: '0' }}>
        <div
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ position: 'relative', width: '92px', height: '92px', flex: 'none' }}>
              <svg width="92" height="92" viewBox="0 0 92 92" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="46" cy="46" r="40" fill="none" stroke="#F4EDE7" strokeWidth="9"></circle>
                <circle
                  cx="46"
                  cy="46"
                  r="40"
                  fill="none"
                  stroke={$.al?.ringC ?? ''}
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray="251.3"
                  strokeDashoffset={$.al?.dash ?? ''}
                  style={{ transition: 'stroke-dashoffset 1s linear' }}
                ></circle>
              </svg>
              <span
                style={{
                  position: 'absolute',
                  inset: '0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '22px',
                  fontWeight: '800',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {t($.al?.left)}
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '0' }}>
              <span style={{ fontSize: '22px', fontWeight: '800', lineHeight: '1.15' }}>
                Accept in {t($.al?.left)}
              </span>
              <span style={{ fontSize: '15px', color: '#5E4C41' }}>
                For {t($.al?.name)} · {t($.al?.count)}
              </span>
            </div>
          </div>
          <div
            style={{
              background: '#F6F1EC',
              borderRadius: '14px',
              padding: '10px 12px',
              fontSize: '14px',
              fontWeight: '600',
              lineHeight: '1.4',
              color: '#5E4C41',
            }}
          >
            We've also sent this order to your WhatsApp.
          </div>
          {$.al?.rxNeed ? (
            <>
              <div
                style={{
                  border: '3px solid #C62E22',
                  borderRadius: '18px',
                  padding: '14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '17px',
                    fontWeight: '800',
                    color: '#C62E22',
                  }}
                >
                  <span
                    style={{
                      background: '#C62E22',
                      color: '#fff',
                      fontSize: '13px',
                      borderRadius: '6px',
                      padding: '2px 7px',
                    }}
                  >
                    Rx
                  </span>
                  Prescription item. Check it before you accept.
                </span>
                <button
                  onClick={$.al?.openRx}
                  style={{
                    height: '56px',
                    border: 'none',
                    borderRadius: '14px',
                    background: '#C62E22',
                    color: '#fff',
                    fontSize: '16px',
                    fontWeight: '800',
                    cursor: 'pointer',
                  }}
                >
                  View prescription
                </button>
              </div>
            </>
          ) : null}
          {$.al?.rxDone ? (
            <>
              <div
                style={{
                  background: '#E2F5E8',
                  color: '#0F5A2A',
                  borderRadius: '14px',
                  padding: '12px 14px',
                  fontSize: '15px',
                  fontWeight: '800',
                }}
              >
                Prescription checked: valid, name matches, in date.
              </div>
            </>
          ) : null}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {each($.al?.items, (it, i25) => (
              <Fragment key={i25}>
                <div
                  style={{
                    borderBottom: '1px solid #F2EBE5',
                    padding: '6px 0 10px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span style={{ fontSize: '22px', fontWeight: '800', lineHeight: '1.2' }}>
                    {t(it?.label)}
                  </span>
                  {it?.hasAdd ? (
                    <>
                      <span style={{ fontSize: '15px', color: '#7D6B60' }}>{t(it?.add)}</span>
                    </>
                  ) : null}
                  {it?.hasNote ? (
                    <>
                      <span
                        style={{
                          alignSelf: 'flex-start',
                          background: '#FFE58A',
                          borderRadius: '8px',
                          padding: '4px 10px',
                          fontSize: '17px',
                          fontWeight: '800',
                        }}
                      >
                        Note: {t(it?.note)}
                      </span>
                    </>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </div>
          <div
            style={{
              background: '#FFC72C',
              borderRadius: '18px',
              padding: '14px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span style={{ fontSize: '16px', fontWeight: '700' }}>You'll receive</span>
            <span style={{ fontSize: '28px', fontWeight: '800' }}>{t($.al?.recv)}</span>
          </div>
        </div>
      </div>
      <div
        style={{
          flex: 'none',
          padding: '12px 16px 16px',
          borderTop: '1px solid #F2EBE5',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          maxWidth: '600px',
          width: '100%',
          margin: '0 auto',
          boxSizing: 'border-box',
        }}
      >
        <button
          onClick={$.al?.accept}
          style={{
            height: '68px',
            border: 'none',
            borderRadius: '18px',
            background: $.al?.accBg ?? '',
            color: '#fff',
            fontSize: '22px',
            fontWeight: '800',
            letterSpacing: '.05em',
            cursor: 'pointer',
          }}
        >
          ACCEPT
        </button>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,1fr)', gap: '8px' }}>
          <button
            onClick={$.al?.missing}
            style={{
              height: '56px',
              border: 'none',
              borderRadius: '16px',
              background: '#F2A007',
              color: '#3A2419',
              fontSize: '15px',
              fontWeight: '800',
              cursor: 'pointer',
            }}
          >
            SOMETHING'S MISSING
          </button>
          <button
            onClick={$.al?.decline}
            style={{
              height: '56px',
              border: '2px solid #C62E22',
              borderRadius: '16px',
              background: '#fff',
              color: '#C62E22',
              fontSize: '15px',
              fontWeight: '800',
              cursor: 'pointer',
            }}
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
}
