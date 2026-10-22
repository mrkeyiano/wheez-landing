import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Checkout
export default function Checkout({ $ }) {
  return (
    <div
      data-screen-label="Checkout"
      style={{
        position: 'absolute',
        inset: '0',
        display: 'flex',
        flexDirection: 'column',
        background: '#fff',
        paddingTop: '50px',
        boxSizing: 'border-box',
        animation: $.anim ?? '',
      }}
    >
      <div
        style={{
          height: '52px',
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 12px',
        }}
      >
        <button
          onClick={$.back}
          style={{
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            height: '44px',
            padding: '0 8px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '16px',
            fontWeight: '500',
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 6-6 6 6 6"></path>
          </svg>
          Back
        </button>
        <span style={{ fontSize: '17px', fontWeight: '600', paddingRight: '16px' }}>Checkout</span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '4px 20px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        {$.rain ? (
          <>
            <div
              style={{
                background: '#E8F1FB',
                borderRadius: '16px',
                padding: '12px 14px',
                display: 'flex',
                gap: '10px',
                alignItems: 'center',
                animation: 'wzFade .3s',
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2F6DB5"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ flex: 'none' }}
              >
                <path d="M7 15a4 4 0 0 1-.6-8A6 6 0 0 1 18 8a3.5 3.5 0 0 1-.5 7z"></path>
                <path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2"></path>
              </svg>
              <span style={{ fontSize: '13.5px', lineHeight: '1.4', color: '#1F4A7A' }}>
                <b style={{ fontWeight: '600' }}>Rainy day:</b>
                {' deliveries may take longer.'}
              </span>
            </div>
          </>
        ) : null}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '14px', fontWeight: '600' }}>Deliver to</span>
          <button
            onClick={$.openAddress}
            style={{
              border: 'none',
              background: '#F7F6F3',
              borderRadius: '18px',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              textAlign: 'left',
            }}
            className="scp8"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#F2622E"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"></path>
              <circle cx="12" cy="9" r="2.5"></circle>
            </svg>
            <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <span style={{ fontSize: '15px', fontWeight: '600' }}>{t($.addr?.label)}</span>
              <span style={{ fontSize: '13px', color: '#8A8784' }}>{t($.addr?.line)}</span>
            </div>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#F2622E' }}>Change</span>
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '14px', fontWeight: '600' }}>Payment</span>
          <button
            onClick={$.openNova}
            style={{
              border: '1.5px solid #1E1E1E',
              background: '#fff',
              borderRadius: '18px',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <div
              role="img"
              aria-label="Nova Pay"
              style={{
                width: '64px',
                height: '42px',
                borderRadius: '12px',
                background: '#F5F6F8 url(/assets/nova.png) center/88% auto no-repeat',
                flex: 'none',
                border: '1px solid #ECEEF2',
                boxSizing: 'border-box',
              }}
            ></div>
            <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <span style={{ fontSize: '15px', fontWeight: '600' }}>Nova Pay transfer</span>
              <span style={{ fontSize: '13px', color: '#8A8784' }}>One-time account for this order</span>
            </div>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#F2622E' }}>How it works</span>
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '14px', fontWeight: '600' }}>If an item isn't available</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {each($.prefs, (p, i12) => (
              <Fragment key={i12}>
                <button
                  onClick={p?.pick}
                  style={{
                    border: `1.5px solid ${p?.ring ?? ''}`,
                    background: '#fff',
                    borderRadius: '14px',
                    padding: '12px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <div
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      border: `2px solid ${p?.ring ?? ''}`,
                      boxSizing: 'border-box',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 'none',
                    }}
                  >
                    <div
                      style={{ width: '9px', height: '9px', borderRadius: '50%', background: p?.dot ?? '' }}
                    ></div>
                  </div>
                  <span style={{ fontSize: '14.5px', fontWeight: '500' }}>{t(p?.label)}</span>
                </button>
              </Fragment>
            ))}
          </div>
          <span style={{ fontSize: '12.5px', color: '#8A8784' }}>
            If we can't reach you in 5 minutes, we'll use this choice.
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: '#F7F6F3',
            borderRadius: '14px',
            padding: '12px 14px',
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1E1E1E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="9"></circle>
            <path d="M12 7v5l3 2"></path>
          </svg>
          <span style={{ flex: '1', fontSize: '14px', color: '#5C5955' }}>Estimated delivery</span>
          <span style={{ fontSize: '15px', fontWeight: '600' }}>{t($.eta)}</span>
        </div>
        <div
          style={{
            background: '#F7F6F3',
            borderRadius: '18px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            fontSize: '14px',
            color: '#5C5955',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              color: '#1E1E1E',
              fontWeight: '600',
              fontSize: '15px',
            }}
          >
            <span>{t($.cv?.name)}</span>
            <span>{t($.cv?.countText)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Subtotal</span>
            <span>{t($.cv?.subtotal)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button
              onClick={$.openFee}
              style={{
                border: 'none',
                background: 'none',
                padding: '0',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                font: 'inherit',
                color: 'inherit',
                cursor: 'pointer',
              }}
            >
              Delivery + service
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9"></circle>
                <path d="M12 11v5M12 8h.01"></path>
              </svg>
            </button>
            <span>{t($.cv?.fees)}</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              borderTop: '1px solid #E9E6E2',
              paddingTop: '12px',
              color: '#1E1E1E',
            }}
          >
            <span style={{ fontWeight: '600', fontSize: '16px' }}>Your total</span>
            <span style={{ fontSize: '28px', fontWeight: '700', color: '#F2622E' }}>{t($.cv?.ours)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#A8A4A0', textDecoration: 'line-through' }}>
              {t($.cv?.theirs)}
              {' on '}
              {t($.cv?.platformName)}
            </span>
            <span style={{ fontWeight: '600', color: '#2F7A50' }}>
              {'You save '}
              {t($.cv?.save)}
            </span>
          </div>
          <div style={{ fontSize: '11.5px', lineHeight: '1.4', color: '#A8A4A0' }}>{t($.cv?.disc)}</div>
        </div>
      </div>
      <div style={{ padding: '14px 20px 34px' }}>
        <button
          onClick={$.startPay}
          style={{
            height: '56px',
            width: '100%',
            border: 'none',
            borderRadius: '12px',
            background: '#F2622E',
            color: '#fff',
            fontSize: '17px',
            fontWeight: '500',
            cursor: 'pointer',
          }}
          className="scp3 scp2"
        >
          {'Pay '}
          {t($.cv?.ours)}
          {' with Nova Pay'}
        </button>
      </div>
    </div>
  );
}
