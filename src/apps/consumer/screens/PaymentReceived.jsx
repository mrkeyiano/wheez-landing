import { t } from '../../../runtime/template';

// Screen: Payment received
export default function PaymentReceived({ $ }) {
  return (
    <div
      data-screen-label="Payment received"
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
          padding: '0 28px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: '#5DAA7D',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m5 12.5 4.5 4.5L19 7.5"></path>
          </svg>
        </div>
        <div style={{ fontSize: '28px', lineHeight: '1.15', fontWeight: '700', letterSpacing: '-.01em' }}>
          Payment received
          <br />
          <span style={{ color: '#F2622E' }}>via Nova Pay</span>
        </div>
        <div style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784' }}>
          {"We've sent your order to "}
          {t($.trk?.name)}.
        </div>
        <div
          style={{
            width: '100%',
            background: '#F7F6F3',
            borderRadius: '18px',
            padding: '4px 16px',
            marginTop: '8px',
            textAlign: 'left',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '13px 0',
              borderBottom: '1px solid #ECE9E5',
              fontSize: '14px',
            }}
          >
            <span style={{ color: '#8A8784' }}>Nova Pay ref</span>
            <span style={{ fontFamily: "'Poppins',sans-serif" }}>{t($.trk?.ref)}</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '13px 0',
              borderBottom: '1px solid #ECE9E5',
              fontSize: '14px',
            }}
          >
            <span style={{ color: '#8A8784' }}>Order</span>
            <span style={{ fontFamily: "'Poppins',sans-serif" }}>#{t($.trk?.key)}</span>
          </div>
          <div
            style={{ display: 'flex', justifyContent: 'space-between', padding: '13px 0', fontSize: '14px' }}
          >
            <span style={{ color: '#8A8784' }}>Amount</span>
            <span style={{ fontWeight: '600' }}>{t($.trk?.total)}</span>
          </div>
        </div>
        <div style={{ fontSize: '15px', fontWeight: '600', color: '#2F7A50' }}>
          {'You saved '}
          {t($.trk?.saveFmt)}
        </div>
      </div>
      <div style={{ padding: '0 20px 40px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <button
          onClick={$.trackCurrent}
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
          Track order
        </button>
        <button
          onClick={$.goHome}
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
          Back to home
        </button>
      </div>
    </div>
  );
}
