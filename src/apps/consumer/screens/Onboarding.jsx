import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Onboarding
export default function Onboarding({ $ }) {
  return (
    <div
      data-screen-label="Onboarding"
      style={{
        position: 'absolute',
        inset: '0',
        display: 'flex',
        flexDirection: 'column',
        background: $.obBg ?? '',
        transition: 'background .45s ease',
        paddingTop: '56px',
        boxSizing: 'border-box',
        animation: $.anim ?? '',
      }}
    >
      <div style={{ display: 'flex', gap: '8px', padding: '8px 24px 0' }}>
        {each($.segs, (g, i1) => (
          <Fragment key={i1}>
            <div
              style={{
                flex: '1',
                height: '3px',
                borderRadius: '2px',
                background: g?.bg ?? '',
                transition: 'background .3s',
              }}
            ></div>
          </Fragment>
        ))}
      </div>
      <div style={{ height: '20px' }}></div>
      <div
        onPointerDown={$.sDown}
        onPointerMove={$.sMove}
        onPointerUp={$.sUp}
        onPointerLeave={$.sUp}
        style={{ flex: '1', overflow: 'hidden', touchAction: 'pan-y', cursor: 'grab', userSelect: 'none' }}
      >
        <div
          style={{
            display: 'flex',
            width: '300%',
            height: '100%',
            transform: $.slideX ?? '',
            transition: $.slideTrans ?? '',
          }}
        >
          <div
            style={{
              width: '33.3333%',
              height: '100%',
              padding: '0 24px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              gap: '40px',
              paddingBottom: '36px',
            }}
          >
            <div
              style={{
                background: '#fff',
                borderRadius: '22px',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                boxShadow: '0 18px 40px rgba(120,80,0,.18)',
                transform: 'rotate(-2deg)',
              }}
            >
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <img
                  src="/assets/yakojeun.png"
                  alt="Yakojeun"
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '14px',
                    objectFit: 'cover',
                    flex: 'none',
                  }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <span style={{ fontSize: '17px', fontWeight: '600' }}>Yakojeun</span>
                  <span style={{ fontSize: '13px', color: '#8A8784' }}>Korean · 4 items</span>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: '#F7F6F3',
                  borderRadius: '14px',
                  padding: '12px 14px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  <span style={{ fontSize: '26px', fontWeight: '700', color: '#F2622E' }}>₦10,600</span>
                  <span style={{ fontSize: '14px', color: '#A8A4A0', textDecoration: 'line-through' }}>
                    ₦12,450
                  </span>
                </div>
                <span
                  style={{
                    background: '#5DAA7D',
                    color: '#fff',
                    fontSize: '12px',
                    fontWeight: '600',
                    padding: '6px 10px',
                    borderRadius: '999px',
                  }}
                >
                  −₦1,850
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div
                style={{ fontSize: '40px', lineHeight: '1.05', fontWeight: '700', letterSpacing: '-.025em' }}
              >
                Same food.
                <br />
                Lower price.
              </div>
              <div
                style={{
                  fontSize: '16px',
                  lineHeight: '1.5',
                  color: 'rgba(30,30,30,.75)',
                  textWrap: 'pretty',
                }}
              >
                Order from the restaurants you already love and pay less for the exact same cart.
              </div>
            </div>
          </div>
          <div
            style={{
              width: '33.3333%',
              height: '100%',
              padding: '0 24px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              gap: '40px',
              paddingBottom: '36px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div
                style={{
                  background: '#fff',
                  borderRadius: '20px',
                  padding: '16px',
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'center',
                  boxShadow: '0 12px 30px rgba(120,80,0,.14)',
                }}
              >
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '14px',
                    background: '#FFF1C7',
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
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"></path>
                    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"></path>
                  </svg>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <span style={{ fontSize: '16px', fontWeight: '600' }}>Connect a food app</span>
                  <span style={{ fontSize: '13px', color: '#8A8784' }}>Your carts show up automatically</span>
                </div>
              </div>
              <div
                style={{
                  background: '#fff',
                  borderRadius: '20px',
                  padding: '16px',
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'center',
                  boxShadow: '0 12px 30px rgba(120,80,0,.14)',
                  marginLeft: '28px',
                }}
              >
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '14px',
                    background: '#FFF1C7',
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
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="3"></rect>
                    <circle cx="9" cy="10" r="1.6"></circle>
                    <path d="m21 16-5-5-9 9"></path>
                  </svg>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <span style={{ fontSize: '16px', fontWeight: '600' }}>Upload a screenshot</span>
                  <span style={{ fontSize: '13px', color: '#8A8784' }}>Works with any food app</span>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div
                style={{ fontSize: '40px', lineHeight: '1.05', fontWeight: '700', letterSpacing: '-.025em' }}
              >
                Bring your cart from anywhere.
              </div>
              <div
                style={{
                  fontSize: '16px',
                  lineHeight: '1.5',
                  color: 'rgba(30,30,30,.75)',
                  textWrap: 'pretty',
                }}
              >
                Link your food app, or just upload a screenshot of your cart.
              </div>
            </div>
          </div>
          <div
            style={{
              width: '33.3333%',
              height: '100%',
              padding: '0 24px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              gap: '40px',
              paddingBottom: '36px',
            }}
          >
            <div
              style={{
                background: '#fff',
                borderRadius: '22px',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                boxShadow: '0 18px 40px rgba(120,80,0,.18)',
                transform: 'rotate(2deg)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', color: '#8A8784' }}>Nova Pay account</span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '5px 9px',
                    borderRadius: '999px',
                    background: '#E6F3EB',
                    fontSize: '11px',
                    fontWeight: '600',
                    color: '#2F7A50',
                  }}
                >
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                    <path d="M8 11V8a4 4 0 0 1 8 0v3"></path>
                  </svg>
                  Secured
                </span>
              </div>
              <span style={{ font: "500 22px/1 'Poppins',sans-serif", letterSpacing: '.02em' }}>
                901 248 2130
              </span>
              <span style={{ fontSize: '13px', color: '#8A8784' }}>One account, just for this order</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div
                style={{ fontSize: '40px', lineHeight: '1.05', fontWeight: '700', letterSpacing: '-.025em' }}
              >
                Pay safely with Nova Pay.
              </div>
              <div
                style={{
                  fontSize: '16px',
                  lineHeight: '1.5',
                  color: 'rgba(30,30,30,.75)',
                  textWrap: 'pretty',
                }}
              >
                Every order gets its own Nova Pay account. Transfer, and we handle the rest.
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ padding: '0 24px 40px', display: 'flex', gap: '10px' }}>
        <button
          onClick={$.skipOnboard}
          style={{
            height: '54px',
            padding: '0 22px',
            borderRadius: '12px',
            border: '1.5px solid rgba(30,30,30,.25)',
            background: 'transparent',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '500',
          }}
          className="scp0"
        >
          Skip
        </button>
        <button
          onClick={$.nextSlide}
          style={{
            flex: '1',
            height: '54px',
            border: 'none',
            borderRadius: '12px',
            background: '#1E1E1E',
            color: '#fff',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
          }}
          className="scp1 scp2"
        >
          {t($.slideCta)}
        </button>
      </div>
    </div>
  );
}
