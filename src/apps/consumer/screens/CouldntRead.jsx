// Screen: Couldn't read
export default function CouldntRead({ $ }) {
  return (
    <div
      data-screen-label="Couldn't read"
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
          flex: '1',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          padding: '0 36px',
          textAlign: 'center',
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
            <path d="M12 3 2.5 20h19z"></path>
            <path d="M12 10v4.5M12 17.5v.01"></path>
          </svg>
        </div>
        <div style={{ fontSize: '28px', lineHeight: '1.15', fontWeight: '700', letterSpacing: '-.01em' }}>
          Couldn't read this screenshot
        </div>
        <div style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784', textWrap: 'pretty' }}>
          It's too blurry for us to read the items and prices. Try a sharper screenshot.
        </div>
      </div>
      <div style={{ padding: '0 20px 40px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <button
          onClick={$.retryShot}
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
          className="scp3"
        >
          Try another screenshot
        </button>
        <button
          onClick={$.goConnect}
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
          Connect an app instead
        </button>
      </div>
    </div>
  );
}
