// Screen: Reading cart
export default function ReadingCart({ $ }) {
  return (
    <div
      data-screen-label="Reading cart"
      style={{
        position: 'absolute',
        inset: '0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '28px',
        background: '#FFC83D',
        padding: '50px 40px 0',
        boxSizing: 'border-box',
        animation: $.anim ?? '',
      }}
    >
      <div
        style={{
          width: '150px',
          height: '240px',
          borderRadius: '18px',
          background: '#fff',
          border: '5px solid #1E1E1E',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          padding: '16px 12px',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ width: '60%', height: '10px', borderRadius: '4px', background: '#E6E3DF' }}></div>
        <div style={{ width: '85%', height: '8px', borderRadius: '4px', background: '#F0EEEB' }}></div>
        <div style={{ width: '75%', height: '8px', borderRadius: '4px', background: '#F0EEEB' }}></div>
        <div style={{ width: '80%', height: '8px', borderRadius: '4px', background: '#F0EEEB' }}></div>
        <div
          style={{
            width: '50%',
            height: '10px',
            borderRadius: '4px',
            background: '#E6E3DF',
            marginTop: 'auto',
          }}
        ></div>
        <div
          style={{
            position: 'absolute',
            left: '0',
            right: '0',
            height: '3px',
            background: '#F2622E',
            boxShadow: '0 0 14px #F2622E',
            animation: 'wzscan 1.1s ease-in-out infinite alternate',
          }}
        ></div>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '24px', fontWeight: '700' }}>Reading your cart…</div>
        <div style={{ fontSize: '15px', color: '#4A3B12' }}>Finding items, prices and fees</div>
      </div>
      <div
        style={{
          width: '200px',
          height: '4px',
          borderRadius: '2px',
          background: 'rgba(30,30,30,.15)',
          overflow: 'hidden',
        }}
      >
        <div style={{ height: '100%', background: '#1E1E1E', animation: 'wzbar 2.6s linear both' }}></div>
      </div>
    </div>
  );
}
