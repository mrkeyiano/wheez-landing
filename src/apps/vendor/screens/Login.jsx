// Screen: 01 Log in
export default function Login({ $ }) {
  return (
    <div
      data-screen-label="01 Log in"
      style={{
        flex: '1',
        display: 'flex',
        flexDirection: 'column',
        padding: '28px 22px 28px',
        gap: '22px',
        animation: 'vFade .3s',
        maxWidth: '480px',
        width: '100%',
        margin: '0 auto',
        boxSizing: 'border-box',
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
          fontSize: '26px',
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
        <span style={{ fontSize: '15px', lineHeight: '1.5', color: '#7D6B60' }}>
          Enter your store's phone number. We'll text you a 6-digit code. No password.
        </span>
      </div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <div
          style={{
            height: '58px',
            padding: '0 16px',
            borderRadius: '14px',
            background: '#F6F1EC',
            display: 'flex',
            alignItems: 'center',
            fontSize: '17px',
            fontWeight: '700',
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
            border: '2px solid #EDE3DB',
            display: 'flex',
            alignItems: 'center',
            boxSizing: 'border-box',
            minWidth: '0',
          }}
        >
          <input
            value={$.phone ?? ''}
            onChange={$.onPhone}
            inputMode="numeric"
            placeholder="803 412 7765"
            style={{
              width: '100%',
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: '18px',
              fontWeight: '700',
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
          borderRadius: '16px',
          background: '#F2622E',
          color: '#fff',
          fontSize: '18px',
          fontWeight: '800',
          cursor: 'pointer',
        }}
      >
        Send code
      </button>
      <button
        onClick={$.showPending}
        style={{
          height: '56px',
          border: 'none',
          background: 'none',
          color: '#7D6B60',
          fontSize: '15px',
          fontWeight: '600',
          cursor: 'pointer',
        }}
      >
        Store not live yet? Check your status
      </button>
    </div>
  );
}
