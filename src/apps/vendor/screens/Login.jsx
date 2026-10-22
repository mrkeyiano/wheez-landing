// Screen: Login
export default function Login({ $ }) {
  return (
    <div
      data-screen-label="Login"
      style={{
        flex: '1',
        display: 'flex',
        flexDirection: 'column',
        padding: '28px 24px 40px',
        gap: '22px',
        animation: 'vFade .3s',
      }}
    >
      <div
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '16px',
          background: '#F2622E',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: '24px',
          fontWeight: '800',
        }}
      >
        w
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '.08em', color: '#F2622E' }}>
          WHEEZ FOR STORES
        </span>
        <span style={{ fontSize: '30px', lineHeight: '1.12', fontWeight: '800', letterSpacing: '-.02em' }}>
          Log in to your store
        </span>
        <span style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784' }}>
          Use the phone number you registered with. No password needed.
        </span>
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
            display: 'flex',
            alignItems: 'center',
            boxSizing: 'border-box',
          }}
        >
          <input
            value={$.phone ?? ''}
            onChange={$.onPhone}
            inputMode="numeric"
            placeholder="802 555 0101"
            style={{
              width: '100%',
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: '18px',
              fontWeight: '600',
            }}
          />
        </div>
      </div>
      <div style={{ flex: '1' }}></div>
      <button
        onClick={$.sendCode}
        style={{
          height: '60px',
          border: 'none',
          borderRadius: '14px',
          background: $.sendBg ?? '',
          color: '#fff',
          fontSize: '18px',
          fontWeight: '700',
          cursor: 'pointer',
        }}
      >
        Send code
      </button>
    </div>
  );
}
