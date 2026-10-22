import { t } from '../../../runtime/template';

// Screen: Nova Pay top-up
export default function NovaPayTopUp({ $ }) {
  return (
    <div
      data-screen-label="Nova Pay top-up"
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
        <span style={{ fontSize: '17px', fontWeight: '600', paddingRight: '16px' }}>
          Top up with Nova Pay
        </span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '8px 22px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 0 4px',
            textAlign: 'center',
          }}
        >
          <span style={{ fontSize: '14px', color: '#8A8784' }}>Amount to send</span>
          <span style={{ fontSize: '42px', fontWeight: '700', letterSpacing: '-.02em' }}>
            {t($.tp?.amount)}
          </span>
          <span
            style={{
              height: '30px',
              padding: '0 12px',
              borderRadius: '999px',
              background: '#E6F3EB',
              color: '#2F7A50',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12.5px',
              fontWeight: '600',
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="11" width="14" height="10" rx="2"></rect>
              <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
            </svg>
            Secured by Nova Pay
          </span>
        </div>
        {$.tp?.waiting ? (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '6px',
                  fontSize: '14px',
                  color: '#5C5955',
                }}
              >
                {'Send within '}
                <b style={{ fontWeight: '700', color: $.tp?.timerColor ?? '' }}>{t($.tp?.timer)}</b>
              </div>
              <div
                style={{
                  background: '#F7F6F3',
                  borderRadius: '18px',
                  padding: '6px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  fontSize: '14px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '12px',
                    padding: '12px 0',
                    borderBottom: '1px solid #E9E6E2',
                  }}
                >
                  <span style={{ color: '#8A8784' }}>Bank</span>
                  <span style={{ fontWeight: '600' }}>Nova Pay MFB</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 0',
                    borderBottom: '1px solid #E9E6E2',
                  }}
                >
                  <span style={{ color: '#8A8784' }}>Account number</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '17px', fontWeight: '700', letterSpacing: '.04em' }}>
                      {t($.tp?.acct)}
                    </span>
                    <button
                      onClick={$.copyTopAcct}
                      style={{
                        height: '32px',
                        padding: '0 12px',
                        borderRadius: '999px',
                        border: 'none',
                        background: '#1E1E1E',
                        color: '#fff',
                        fontSize: '12.5px',
                        fontWeight: '600',
                        cursor: 'pointer',
                      }}
                    >
                      Copy
                    </button>
                  </span>
                </div>
                <div
                  style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', padding: '12px 0' }}
                >
                  <span style={{ color: '#8A8784' }}>Account name</span>
                  <span style={{ fontWeight: '600', textAlign: 'right' }}>
                    {'wheez · '}
                    {t($.tp?.key)}
                  </span>
                </div>
              </div>
              <span style={{ fontSize: '12.5px', lineHeight: '1.45', color: '#8A8784', textAlign: 'center' }}>
                This one-time account was generated for this top-up only.
              </span>
            </div>
          </>
        ) : null}
        {$.tp?.confirming ? (
          <>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '16px',
                padding: '30px 0',
                animation: 'wzFade .2s',
              }}
            >
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  border: '3px solid #FDE3D8',
                  borderTopColor: '#F2622E',
                  animation: 'wzspin .9s linear infinite',
                }}
              ></div>
              <span style={{ fontSize: '16px', color: '#5C5955' }}>Confirming with Nova Pay…</span>
            </div>
          </>
        ) : null}
        {$.tp?.received ? (
          <>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
                padding: '24px 0',
                textAlign: 'center',
                animation: 'wzFade .2s',
              }}
            >
              <div
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  background: '#5DAA7D',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                </svg>
              </div>
              <span style={{ fontSize: '22px', fontWeight: '700' }}>Top-up received</span>
              <span style={{ fontSize: '14px', color: '#8A8784' }}>
                {t($.tp?.amount)}
                {' via Nova Pay · Ref '}
                {t($.tp?.ref)}
              </span>
            </div>
          </>
        ) : null}
        {$.tp?.expired ? (
          <>
            <div
              style={{
                background: '#FFF1C7',
                borderRadius: '18px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                animation: 'wzFade .2s',
              }}
            >
              <span style={{ fontSize: '16px', fontWeight: '600' }}>We didn't receive the top-up.</span>
              <span style={{ fontSize: '14px', lineHeight: '1.45', color: '#5C4A15' }}>
                The 10-minute window has closed. Choose what to do with the item.
              </span>
            </div>
          </>
        ) : null}
      </div>
      <div style={{ padding: '12px 20px 36px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {$.tp?.waiting ? (
          <>
            <button
              onClick={$.topSent}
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
              I've sent it
            </button>
          </>
        ) : null}
        {$.tp?.received ? (
          <>
            <button
              onClick={$.topContinue}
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
              Continue
            </button>
          </>
        ) : null}
        {$.tp?.expired ? (
          <>
            <button
              onClick={$.topRemove}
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
              Remove the item and continue
            </button>
            <button
              onClick={$.askCancel}
              style={{
                height: '48px',
                width: '100%',
                border: 'none',
                background: 'none',
                fontSize: '15px',
                fontWeight: '500',
                cursor: 'pointer',
                color: '#D9452B',
              }}
            >
              Cancel order
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
