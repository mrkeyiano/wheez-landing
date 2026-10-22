// Screen: Under review
export default function UnderReview({ $ }) {
  return (
    <div
      data-screen-label="Under review"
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
            background: '#FFC83D',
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
            <path d="M12 7v5l3 2"></path>
          </svg>
        </div>
        <div style={{ fontSize: '28px', fontWeight: '700', letterSpacing: '-.01em' }}>Under review</div>
        <div style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784', textWrap: 'pretty' }}>
          Part of this screenshot is cut off, so a person is checking it. Your quote will arrive in about 10
          minutes.
        </div>
        {$.demoTools ? (
          <div style={{ font: "500 12px/1 'Poppins',sans-serif", color: '#A8A4A0' }}>demo: arrives in ~6s</div>
        ) : null}
      </div>
      <div style={{ padding: '0 20px 40px' }}>
        <button
          onClick={$.goHome}
          style={{
            height: '56px',
            width: '100%',
            border: 'none',
            borderRadius: '12px',
            background: '#1E1E1E',
            color: '#fff',
            fontSize: '17px',
            fontWeight: '500',
            cursor: 'pointer',
          }}
        >
          Back to home
        </button>
      </div>
    </div>
  );
}
