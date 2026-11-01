import { t } from '../../../runtime/template';

// Screen: 03 Missed order
export default function MissedOrder({ $ }) {
  return (
    <div
      data-screen-label="03 Missed order"
      style={{
        position: 'absolute',
        top: '30px',
        left: '0',
        right: '0',
        bottom: '0',
        zIndex: '36',
        background: 'rgba(42,28,20,.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        animation: 'vFade .2s',
      }}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: '24px',
          padding: '22px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          maxWidth: '400px',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#C62E22' }}>
          {t($.missedId)}
        </span>
        <span style={{ fontSize: '22px', fontWeight: '800', lineHeight: '1.25' }}>
          You missed this order. The customer was refunded.
        </span>
        <span style={{ fontSize: '15px', lineHeight: '1.45', color: '#5E4C41' }}>
          Missing 3 orders in a row pauses your store. {t($.missLine)}
        </span>
        <button
          onClick={$.closeMissed}
          style={{
            height: '60px',
            border: 'none',
            borderRadius: '16px',
            background: '#3A2419',
            color: '#fff',
            fontSize: '17px',
            fontWeight: '800',
            cursor: 'pointer',
          }}
        >
          OK
        </button>
      </div>
    </div>
  );
}
