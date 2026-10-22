import { t } from '../../../runtime/template';

// Screen: Pay with Nova Pay
export default function PayWithNovaPay({ $ }) {
  return (
    <div
      data-screen-label="Pay with Nova Pay"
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
        <span style={{ fontSize: '17px', fontWeight: '600', paddingRight: '16px' }}>Pay with Nova Pay</span>
      </div>
      {$.payActive ? (
        <>
          <div
            style={{
              flex: '1',
              padding: '12px 20px 0',
              display: 'flex',
              flexDirection: 'column',
              gap: '22px',
            }}
          >
            <div
              style={{
                background: '#FFC83D',
                borderRadius: '24px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <span style={{ fontSize: '14px', color: '#4A3B12' }}>Amount to pay</span>
              <button
                onClick={$.copyAmount}
                style={{
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  fontSize: '46px',
                  fontWeight: '700',
                  letterSpacing: '-.02em',
                  padding: '0',
                  lineHeight: '1',
                }}
              >
                {t($.cv?.ours)}
              </button>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 11px',
                  borderRadius: '999px',
                  background: '#fff',
                  fontSize: '12px',
                  fontWeight: '600',
                }}
              >
                <svg
                  width="12"
                  height="12"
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
                Secured by Nova Pay
              </span>
              <span style={{ fontSize: '13px', color: '#4A3B12' }}>
                {'Transfer within '}
                <span
                  style={{ fontFamily: "'Poppins',sans-serif", fontWeight: '500', color: $.timerColor ?? '' }}
                >
                  {t($.timer)}
                </span>
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ fontSize: '14px', fontWeight: '600' }}>
                Your Nova Pay account for this order
              </span>
              <div style={{ background: '#F7F6F3', borderRadius: '18px', padding: '4px 16px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '14px 0',
                    borderBottom: '1px solid #ECE9E5',
                  }}
                >
                  <span style={{ fontSize: '14px', color: '#8A8784' }}>Bank</span>
                  <span style={{ fontSize: '15px', fontWeight: '600' }}>Nova Pay</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 0',
                    borderBottom: '1px solid #ECE9E5',
                  }}
                >
                  <span style={{ fontSize: '14px', color: '#8A8784' }}>Account number</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ font: "500 17px/1 'Poppins',sans-serif", letterSpacing: '.01em' }}>
                      {t($.cv?.acct)}
                    </span>
                    <button
                      onClick={$.copyAcct}
                      style={{
                        height: '36px',
                        padding: '0 12px',
                        border: 'none',
                        borderRadius: '10px',
                        background: '#1E1E1E',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '12px',
                        fontWeight: '500',
                        cursor: 'pointer',
                      }}
                      className="scp1"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="8" y="8" width="12" height="12" rx="2.5"></rect>
                        <path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"></path>
                      </svg>
                      Copy
                    </button>
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '14px 0',
                  }}
                >
                  <span style={{ fontSize: '14px', color: '#8A8784' }}>Account name</span>
                  <span style={{ fontSize: '15px', fontWeight: '600' }}>
                    {'Wheez / '}
                    {t($.cv?.orderNo)}
                  </span>
                </div>
              </div>
              <span style={{ fontSize: '12.5px', lineHeight: '1.45', color: '#8A8784' }}>
                This Nova Pay account only works for this order and closes when the timer ends.
              </span>
            </div>
            {$.payWaiting ? (
              <>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    fontSize: '14px',
                    color: '#5C5955',
                  }}
                >
                  <span style={{ display: 'flex', gap: '5px' }}>
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        background: '#F2622E',
                        animation: 'wzpulse 1.2s ease-in-out infinite',
                      }}
                    ></span>
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        background: '#F2622E',
                        animation: 'wzpulse 1.2s ease-in-out .2s infinite',
                      }}
                    ></span>
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        background: '#F2622E',
                        animation: 'wzpulse 1.2s ease-in-out .4s infinite',
                      }}
                    ></span>
                  </span>
                  Waiting for your transfer…
                </div>
              </>
            ) : null}
          </div>
          <div style={{ padding: '0 20px 34px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {$.payWaiting ? (
              <>
                <button
                  onClick={$.iSent}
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
                  I've sent the money
                </button>
                <button
                  onClick={$.cancelOrder}
                  style={{
                    height: '48px',
                    width: '100%',
                    border: 'none',
                    background: 'none',
                    color: '#8A8784',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  Cancel order
                </button>
              </>
            ) : null}
            {$.payConfirming ? (
              <>
                <div
                  style={{
                    height: '56px',
                    borderRadius: '12px',
                    background: '#FDE3D8',
                    color: '#B8441A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    fontSize: '16px',
                    fontWeight: '600',
                    animation: 'wzFade .2s',
                  }}
                >
                  <span
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      border: '2.5px solid #F8C4AE',
                      borderTopColor: '#E0551F',
                      animation: 'wzspin .8s linear infinite',
                    }}
                  ></span>
                  Confirming with Nova Pay…
                </div>
                <div style={{ height: '48px' }}></div>
              </>
            ) : null}
          </div>
        </>
      ) : null}
      {$.payExpired ? (
        <>
          <div
            style={{
              flex: '1',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              padding: '0 32px',
              textAlign: 'center',
              animation: 'wzFade .3s',
            }}
          >
            <div
              style={{
                width: '76px',
                height: '76px',
                borderRadius: '50%',
                background: '#FDE3D8',
                color: '#E0551F',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9"></circle>
                <path d="M12 7.5v5.5M12 16.5v.01"></path>
              </svg>
            </div>
            <div style={{ fontSize: '26px', lineHeight: '1.2', fontWeight: '700', letterSpacing: '-.01em' }}>
              We didn't receive your transfer
            </div>
            <div style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784', textWrap: 'pretty' }}>
              The Nova Pay account has closed. If money left your account, your refund is being sent back via
              Nova Pay within 24 hours.
            </div>
          </div>
          <div style={{ padding: '0 20px 40px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <button
              onClick={$.retryPay}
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
            >
              Try again
            </button>
            <button
              onClick={$.goHome}
              style={{
                height: '52px',
                width: '100%',
                border: 'none',
                background: 'none',
                fontSize: '15px',
                fontWeight: '500',
                cursor: 'pointer',
              }}
            >
              Back to home
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}
