import { t } from '../../../runtime/template';

// Screen: Coverage check
export default function CoverageCheck({ $ }) {
  return (
    <div
      data-screen-label="Coverage check"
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
        <span style={{ fontSize: '17px', fontWeight: '600', paddingRight: '16px' }}>Delivery address</span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '8px 22px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div
            style={{
              fontSize: '27px',
              lineHeight: '1.15',
              fontWeight: '700',
              letterSpacing: '-.02em',
              textWrap: 'pretty',
            }}
          >
            {'Where should we '}
            <span style={{ color: '#F2622E' }}>deliver?</span>
          </div>
          <div style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784', textWrap: 'pretty' }}>
            We'll check we deliver there before you upload your cart.
          </div>
        </div>
        <button
          onClick={$.openAddress}
          style={{
            border: 'none',
            background: '#F7F6F3',
            borderRadius: '18px',
            padding: '14px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer',
            textAlign: 'left',
          }}
          className="scp8"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#F2622E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"></path>
            <circle cx="12" cy="9" r="2.5"></circle>
          </svg>
          <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <span style={{ fontSize: '15px', fontWeight: '600' }}>{t($.addr?.label)}</span>
            <span style={{ fontSize: '13px', color: '#8A8784' }}>{t($.addr?.line)}</span>
          </div>
          <span style={{ fontSize: '14px', fontWeight: '600', color: '#F2622E' }}>Change</span>
        </button>
        <div
          style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '13px', color: '#8A8784' }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#5DAA7D"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m5 12.5 4.5 4.5L19 7.5"></path>
          </svg>
          Pre-filled from your profile
        </div>
      </div>
      <div style={{ padding: '12px 20px 36px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <button
          onClick={$.checkCover}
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
          {t($.coverCta)}
        </button>
      </div>
    </div>
  );
}
