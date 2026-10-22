import { t } from '../../../runtime/template';

// Screen: Missed order
export default function MissedOrder({ $ }) {
  return (
    <div
      data-screen-label="Missed order"
      style={{
        position: 'absolute',
        inset: '0',
        zIndex: '50',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        padding: '90px 24px 36px',
        gap: '16px',
        animation: 'vFade .2s',
      }}
    >
      <div
        style={{
          width: '76px',
          height: '76px',
          borderRadius: '50%',
          background: '#FDE3D8',
          color: '#D9452B',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          width="34"
          height="34"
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
      <span style={{ fontSize: '28px', lineHeight: '1.15', fontWeight: '800', letterSpacing: '-.02em' }}>
        Order auto-declined. Customer refunded.
      </span>
      <span style={{ fontSize: '15px', color: '#8A8784' }}>
        #{t($.mi?.id)}
        {" wasn't accepted in time."}
      </span>
      <div
        style={{
          background: '#FFE7B3',
          borderRadius: '16px',
          padding: '14px 16px',
          fontSize: '14.5px',
          lineHeight: '1.45',
          color: '#5C3A00',
        }}
      >
        {'You missed '}
        {t($.missedToday)} {t($.missedPlural)}
        {' today. Missing orders lowers your ranking.'}
      </div>
      {$.paused ? (
        <>
          <div
            style={{
              background: '#FDE3D8',
              borderRadius: '16px',
              padding: '14px 16px',
              fontSize: '14.5px',
              lineHeight: '1.45',
              color: '#8E2A17',
              fontWeight: '600',
            }}
          >
            Your store was auto-paused after 3 missed orders in a row.
          </div>
        </>
      ) : null}
      <div style={{ flex: '1' }}></div>
      {$.paused ? (
        <>
          <button
            onClick={$.reopenStore}
            style={{
              height: '58px',
              border: 'none',
              borderRadius: '14px',
              background: '#2F9E5B',
              color: '#fff',
              fontSize: '18px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            Reopen store
          </button>
        </>
      ) : null}
      <button
        onClick={$.closeMissed}
        style={{
          height: '56px',
          border: '1.5px solid #E6E3DF',
          borderRadius: '14px',
          background: '#fff',
          fontSize: '17px',
          fontWeight: '600',
          cursor: 'pointer',
        }}
      >
        Got it
      </button>
    </div>
  );
}
