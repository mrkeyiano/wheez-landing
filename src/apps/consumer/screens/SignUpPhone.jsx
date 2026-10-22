// Screen: Sign up · Phone
export default function SignUpPhone({ $ }) {
  return (
    <div
      data-screen-label="Sign up · Phone"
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
      </div>
      <div
        style={{ flex: '1', padding: '12px 24px 0', display: 'flex', flexDirection: 'column', gap: '28px' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '30px', lineHeight: '1.12', fontWeight: '700', letterSpacing: '-.02em' }}>
            {"What's your "}
            <span style={{ color: '#F2622E' }}>phone number?</span>
          </div>
          <div style={{ fontSize: '15px', color: '#8A8784' }}>We'll text you a 6-digit code.</div>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <div
            style={{
              height: '58px',
              padding: '0 16px',
              borderRadius: '14px',
              background: '#F7F6F3',
              display: 'flex',
              alignItems: 'center',
              fontSize: '17px',
              fontWeight: '600',
            }}
          >
            +234
          </div>
          <div
            style={{
              flex: '1',
              height: '58px',
              padding: '0 16px',
              borderRadius: '14px',
              border: `1.5px solid ${$.phoneBd ?? ''}`,
              transition: 'border-color .2s',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <input
              value={$.phone ?? ''}
              onChange={$.onPhone}
              inputMode="numeric"
              placeholder="803 412 7765"
              autoFocus={true}
              style={{
                width: '100%',
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontSize: '17px',
                fontWeight: '600',
                letterSpacing: '.02em',
              }}
            />
          </div>
        </div>
      </div>
      <div style={{ padding: '0 24px 40px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {$.phoneOk ? (
          <>
            <button
              onClick={$.sendCode}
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
              Send code
            </button>
          </>
        ) : null}
        {$.phoneNotOk ? (
          <>
            <button
              style={{
                height: '56px',
                width: '100%',
                border: 'none',
                borderRadius: '12px',
                background: '#F1EFEC',
                color: '#B0ACA7',
                fontSize: '17px',
                fontWeight: '500',
                cursor: 'not-allowed',
              }}
            >
              Send code
            </button>
          </>
        ) : null}
        <div style={{ fontSize: '12px', lineHeight: '1.5', color: '#8A8784', textAlign: 'center' }}>
          By continuing you agree to our Terms and Privacy Policy.
        </div>
      </div>
    </div>
  );
}
