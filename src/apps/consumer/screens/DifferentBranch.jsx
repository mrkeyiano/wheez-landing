// Screen: Different branch
export default function DifferentBranch({ $ }) {
  return (
    <div
      data-screen-label="Different branch"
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
        <span style={{ fontSize: '17px', fontWeight: '600', paddingRight: '16px' }}></span>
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
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: '#FFF1C7',
            color: '#B07A00',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 'none',
          }}
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 9h16l-1-5H5zM5 9v11h14V9M9 20v-6h6v6"></path>
          </svg>
        </div>
        <div
          style={{
            fontSize: '27px',
            lineHeight: '1.15',
            fontWeight: '700',
            letterSpacing: '-.02em',
            textWrap: 'pretty',
          }}
        >
          Different branch, same menu
        </div>
        <div style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784', textWrap: 'pretty' }}>
          Available from Kilimanjaro, Admiralty Way branch (2.4 km). Your cart was from the Ajah branch.
        </div>
        <div
          style={{
            background: '#F7F6F3',
            borderRadius: '18px',
            padding: '6px 16px',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 0',
              borderBottom: '1px solid #E9E6E2',
              fontSize: '14px',
            }}
          >
            <span style={{ color: '#8A8784' }}>Your cart</span>
            <span style={{ color: '#8A8784', textDecoration: 'line-through' }}>Ajah branch · 8.9 km</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 0',
              fontSize: '14px',
            }}
          >
            <span style={{ fontWeight: '600' }}>On wheez</span>
            <span style={{ fontWeight: '600' }}>Admiralty Way · 2.4 km</span>
          </div>
        </div>
        <span style={{ fontSize: '13px', lineHeight: '1.45', color: '#8A8784' }}>
          Prices can vary a little between branches. You'll check your items next.
        </span>
      </div>
      <div style={{ padding: '12px 20px 36px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <button
          onClick={$.branchOk}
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
          Continue with this branch
        </button>
        <button
          onClick={$.goHome}
          style={{
            height: '48px',
            width: '100%',
            border: 'none',
            background: 'none',
            fontSize: '15px',
            fontWeight: '500',
            cursor: 'pointer',
            color: '#5C5955',
          }}
        >
          Choose another store
        </button>
      </div>
    </div>
  );
}
