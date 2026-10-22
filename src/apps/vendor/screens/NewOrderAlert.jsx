import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: New order alert
export default function NewOrderAlert({ $ }) {
  return (
    <div
      data-screen-label="New order alert"
      style={{
        position: 'absolute',
        inset: '0',
        zIndex: '50',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        animation: 'vFade .2s',
      }}
    >
      <div
        style={{
          padding: '52px 20px 18px',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          animation: 'vFlash 1s steps(1) infinite',
          background: '#F2622E',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '13px',
              fontWeight: '800',
              letterSpacing: '.1em',
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ animation: 'vRing .8s infinite' }}
            >
              <path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"></path>
            </svg>
            NEW ORDER
          </span>
          <button
            onClick={$.laterAlert}
            style={{
              height: '32px',
              padding: '0 12px',
              borderRadius: '999px',
              border: '1.5px solid rgba(255,255,255,.6)',
              background: 'none',
              color: '#fff',
              fontSize: '12.5px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Minimise
          </button>
        </div>
        <span style={{ fontSize: '36px', fontWeight: '800', letterSpacing: '-.01em' }}>#{t($.al?.id)}</span>
        <span style={{ fontSize: '15px', fontWeight: '500' }}>
          {t($.al?.name)}
          {' · '}
          {t($.al?.count)}
        </span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ position: 'relative', width: '92px', height: '92px', flex: 'none' }}>
            <svg width="92" height="92" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" fill="none" stroke="#F3F1EE" strokeWidth="11"></circle>
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke={$.al?.ringColor}
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray="339.3"
                strokeDashoffset={$.al?.offset}
                transform="rotate(-90 60 60)"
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
                fontSize: '20px',
                fontWeight: '800',
              }}
            >
              {t($.al?.timer)}
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '14px', color: '#8A8784' }}>Accept within</span>
            <span style={{ fontSize: '30px', fontWeight: '800' }}>{t($.al?.timer)}</span>
          </div>
        </div>
        {$.al?.rx ? (
          <>
            <button
              onClick={$.openRx}
              style={{
                border: 'none',
                background: '#FDE3D8',
                borderRadius: '14px',
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <span
                style={{
                  height: '26px',
                  padding: '0 8px',
                  borderRadius: '6px',
                  background: '#D9452B',
                  color: '#fff',
                  fontSize: '13px',
                  fontWeight: '800',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                Rx
              </span>
              <span style={{ flex: '1', fontSize: '14px', fontWeight: '600', color: '#8E2A17' }}>
                Prescription items. Check the prescription before you accept.
              </span>
              <span style={{ fontSize: '14px', fontWeight: '700', color: '#8E2A17' }}>Review</span>
            </button>
          </>
        ) : null}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {each($.al?.items, (it, i47) => (
            <Fragment key={i47}>
              <div
                style={{ display: 'flex', gap: '12px', padding: '12px 0', borderBottom: '1px solid #F1EFEC' }}
              >
                <span style={{ fontSize: '22px', fontWeight: '800', minWidth: '38px' }}>{t(it?.q)}×</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '19px', fontWeight: '600' }}>{t(it?.n)}</span>
                  {it?.hasAdd ? (
                    <>
                      <span style={{ fontSize: '14.5px', color: '#5C5955' }}>{t(it?.add)}</span>
                    </>
                  ) : null}
                  {it?.hasNote ? (
                    <>
                      <span
                        style={{
                          alignSelf: 'flex-start',
                          background: '#FFE7B3',
                          color: '#5C3A00',
                          borderRadius: '8px',
                          padding: '3px 10px',
                          fontSize: '14px',
                          fontWeight: '700',
                        }}
                      >
                        {t(it?.note)}
                      </span>
                    </>
                  ) : null}
                </div>
              </div>
            </Fragment>
          ))}
        </div>
        <div
          style={{
            background: '#E6F3EB',
            borderRadius: '16px',
            padding: '14px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '13.5px', color: '#1F7A45', fontWeight: '600' }}>You'll receive</span>
            <span style={{ fontSize: '28px', fontWeight: '800' }}>{t($.al?.recv)}</span>
          </div>
          <button
            onClick={$.openBreakdown}
            style={{
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '700',
              color: '#1F7A45',
              textDecoration: 'underline',
            }}
          >
            See breakdown
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '14px', fontWeight: '700' }}>Prep time</span>
          <div style={{ display: 'flex', gap: '6px' }}>
            {each($.prepChips, (p, i48) => (
              <Fragment key={i48}>
                <button
                  onClick={p?.pick}
                  style={{
                    flex: '1',
                    height: '46px',
                    borderRadius: '12px',
                    border: `1.5px solid ${p?.bd ?? ''}`,
                    background: p?.bg ?? '',
                    color: p?.fg ?? '',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    padding: '0',
                  }}
                >
                  {t(p?.label)}
                </button>
              </Fragment>
            ))}
          </div>
          {$.busy ? (
            <>
              <span style={{ fontSize: '12.5px', color: '#B06A00', fontWeight: '600' }}>
                Busy mode: +15 min will be added
              </span>
            </>
          ) : null}
        </div>
      </div>
      <div
        style={{
          padding: '12px 20px 30px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          borderTop: '1px solid #F1EFEC',
        }}
      >
        <button
          onClick={$.acceptAll}
          style={{
            height: '66px',
            border: 'none',
            borderRadius: '16px',
            background: '#2F9E5B',
            color: '#fff',
            fontSize: '21px',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
          }}
          className="scp3"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m5 12.5 4.5 4.5L19 7.5"></path>
          </svg>
          Accept all
        </button>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={$.goMissing}
            style={{
              flex: '2',
              height: '54px',
              border: '2px solid #F0A43A',
              borderRadius: '14px',
              background: '#FFE7B3',
              color: '#5C3A00',
              fontSize: '16px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            Something's missing
          </button>
          <button
            onClick={$.askDecline}
            style={{
              flex: '1',
              height: '54px',
              border: '2px solid #F4C7BC',
              borderRadius: '14px',
              background: '#fff',
              color: '#D9452B',
              fontSize: '15px',
              fontWeight: '700',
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
