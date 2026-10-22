// Screen: Allow notifications
export default function AllowNotifications({ $ }) {
  return (
    <div
      data-screen-label="Allow notifications"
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
        style={{ flex: '1', padding: '24px 24px 0', display: 'flex', flexDirection: 'column', gap: '30px' }}
      >
        <div
          style={{
            background: '#F7F6F3',
            borderRadius: '28px',
            padding: '28px 16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '-22px',
              marginLeft: '-26px',
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              background: '#F2622E',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 0 6px #fff',
              animation: 'wzRing 2.4s ease-in-out infinite',
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
              <path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"></path>
            </svg>
          </div>
          <div
            style={{
              background: '#fff',
              borderRadius: '18px',
              padding: '12px 14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              boxShadow: '0 10px 30px rgba(30,30,30,.10)',
              opacity: '1',
              transform: 'scale(1)',
              animation: 'wzUp .5s 0.1s both',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                background: '#F2622E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <img src="/assets/wheez-w-white.png" alt="" style={{ width: '22px' }} />
            </span>
            <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: '600' }}>Your wheez price is ready</span>
                <span style={{ fontSize: '11px', color: '#A8A4A0' }}>now</span>
              </div>
              <span style={{ fontSize: '12px', color: '#5C5955', lineHeight: '1.35' }}>
                Yakojeun · ₦10,600. You save ₦1,850.
              </span>
            </div>
          </div>
          <div
            style={{
              background: '#fff',
              borderRadius: '18px',
              padding: '12px 14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              boxShadow: '0 10px 30px rgba(30,30,30,.10)',
              opacity: '0.92',
              transform: 'scale(0.97)',
              animation: 'wzUp .5s 0.25s both',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                background: '#5DAA7D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12.5l4.5 4.5L19 7.5"></path>
              </svg>
            </span>
            <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: '600' }}>Order accepted</span>
                <span style={{ fontSize: '11px', color: '#A8A4A0' }}>now</span>
              </div>
              <span style={{ fontSize: '12px', color: '#5C5955', lineHeight: '1.35' }}>
                Yakojeun is preparing your order.
              </span>
            </div>
          </div>
          <div
            style={{
              background: '#fff',
              borderRadius: '18px',
              padding: '12px 14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              boxShadow: '0 10px 30px rgba(30,30,30,.10)',
              opacity: '0.8',
              transform: 'scale(0.94)',
              animation: 'wzUp .5s 0.4s both',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                background: '#FFC83D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1E1E1E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="5.5" cy="17" r="3"></circle>
                <circle cx="18.5" cy="17" r="3"></circle>
                <path d="M5.5 17l4-7h5l4 7"></path>
              </svg>
            </span>
            <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: '600' }}>Rider on the way</span>
                <span style={{ fontSize: '11px', color: '#A8A4A0' }}>now</span>
              </div>
              <span style={{ fontSize: '12px', color: '#5C5955', lineHeight: '1.35' }}>
                Tunde is 12 minutes away.
              </span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '30px', lineHeight: '1.12', fontWeight: '700', letterSpacing: '-.02em' }}>
            {'Never miss '}
            <span style={{ color: '#F2622E' }}>a saving</span>
          </div>
          <div style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784' }}>
            Get a ping when your price is ready, your store accepts and your rider is close. No spam.
          </div>
        </div>
      </div>
      <div style={{ padding: '16px 24px 34px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <button
          onClick={$.askNotif}
          style={{
            height: '56px',
            border: 'none',
            borderRadius: '16px',
            background: '#1E1E1E',
            color: '#fff',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'transform .15s',
          }}
          className="scp4"
        >
          Turn on notifications
        </button>
        <button
          onClick={$.notifDeny}
          style={{
            height: '48px',
            border: 'none',
            background: 'none',
            color: '#5C5955',
            fontSize: '15px',
            fontWeight: '500',
            cursor: 'pointer',
          }}
        >
          Not now
        </button>
      </div>
      {$.notifAsk ? (
        <>
          <div
            style={{
              position: 'absolute',
              inset: '0',
              background: 'rgba(0,0,0,.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: '20',
              animation: 'wzFade .2s',
            }}
          >
            <div
              style={{
                width: '270px',
                background: 'rgba(242,242,242,.97)',
                borderRadius: '16px',
                overflow: 'hidden',
                textAlign: 'center',
                animation: 'wzPop .25s',
              }}
            >
              <div
                style={{ padding: '20px 16px 16px', display: 'flex', flexDirection: 'column', gap: '6px' }}
              >
                <span style={{ fontSize: '16px', fontWeight: '600', lineHeight: '1.3' }}>
                  “Wheez” Would Like to Send You Notifications
                </span>
                <span style={{ fontSize: '13px', lineHeight: '1.4', color: '#3A3A3C' }}>
                  Notifications may include alerts, sounds and icon badges. These can be changed in Settings.
                </span>
              </div>
              <div
                style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderTop: '1px solid #C8C7CC' }}
              >
                <button
                  onClick={$.notifDeny}
                  style={{
                    height: '46px',
                    border: 'none',
                    background: 'none',
                    borderRight: '1px solid #C8C7CC',
                    color: '#0A84FF',
                    fontSize: '16px',
                    cursor: 'pointer',
                  }}
                >
                  Don’t Allow
                </button>
                <button
                  onClick={$.notifAllow}
                  style={{
                    height: '46px',
                    border: 'none',
                    background: 'none',
                    color: '#0A84FF',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  Allow
                </button>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
