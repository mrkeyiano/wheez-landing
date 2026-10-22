// Screen: Choose cart method
export default function ChooseCartMethod({ $ }) {
  return (
    <div
      data-screen-label="Choose cart method"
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
      <div style={{ height: '52px', flex: 'none', display: 'flex', alignItems: 'center', padding: '0 12px' }}>
        {$.canBack ? (
          <>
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
          </>
        ) : null}
      </div>
      <div
        style={{ flex: '1', padding: '12px 24px 0', display: 'flex', flexDirection: 'column', gap: '28px' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '30px', lineHeight: '1.12', fontWeight: '700', letterSpacing: '-.02em' }}>
            {'How do you want to '}
            <span style={{ color: '#F2622E' }}>add your cart?</span>
          </div>
          <div style={{ fontSize: '15px', color: '#8A8784' }}>It only takes a few seconds.</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button
            onClick={$.goUpload}
            style={{
              border: 'none',
              background: '#F2622E',
              color: '#fff',
              borderRadius: '24px',
              padding: '22px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
              cursor: 'pointer',
              textAlign: 'left',
              boxShadow: '0 14px 30px rgba(242,98,46,.28)',
            }}
            className="scp3 scp2"
          >
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '17px',
                background: '#fff',
                color: '#F2622E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="26"
                height="26"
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span style={{ fontSize: '21px', fontWeight: '700' }}>Upload a screenshot</span>
              <span style={{ fontSize: '14.5px', lineHeight: '1.45', opacity: '.92' }}>
                Screenshot your cart on any delivery app. We'll read it and show your wheez price.
              </span>
            </div>
            <span
              style={{
                alignSelf: 'flex-start',
                height: '40px',
                padding: '0 18px',
                borderRadius: '999px',
                background: '#fff',
                color: '#1E1E1E',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '15px',
                fontWeight: '600',
              }}
            >
              Start
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 6 6 6-6 6"></path>
              </svg>
            </span>
          </button>
          <button
            onClick={$.goConnect}
            style={{
              border: '1.5px dashed #E6E3DF',
              background: '#fff',
              borderRadius: '18px',
              padding: '14px 16px',
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                flex: 'none',
                borderRadius: '12px',
                background: '#F3F1EE',
                color: '#A8A4A0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="20"
                height="20"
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
            <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{ fontSize: '15px', fontWeight: '600', color: '#8A8784' }}>
                Connect a delivery app
              </span>
              <span style={{ fontSize: '13px', color: '#A8A4A0' }}>Carts appear on their own</span>
            </div>
            <span
              style={{
                height: '26px',
                padding: '0 10px',
                borderRadius: '999px',
                background: '#F3F1EE',
                color: '#8A8784',
                display: 'flex',
                alignItems: 'center',
                fontSize: '12px',
                fontWeight: '600',
              }}
            >
              Coming soon
            </span>
          </button>
        </div>
      </div>
      <div style={{ padding: '0 24px 40px' }}>
        <button
          onClick={$.goHome}
          style={{
            height: '52px',
            width: '100%',
            border: 'none',
            background: 'none',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
            color: '#8A8784',
          }}
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
