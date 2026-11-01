import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: 06 Handover
export default function Handover({ $ }) {
  return (
    <div
      data-screen-label="06 Handover"
      style={{
        border: '3px solid #17803D',
        borderRadius: '22px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <span style={{ fontSize: '20px', fontWeight: '800' }}>Ask the rider for the order code</span>
      <div
        style={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
          gap: '8px',
        }}
      >
        {each($.d?.codeBoxes, (b, i21) => (
          <Fragment key={i21}>
            <div
              style={{
                height: '68px',
                borderRadius: '14px',
                border: `2.5px solid ${b?.bd ?? ''}`,
                background: b?.bg ?? '',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '30px',
                fontWeight: '800',
              }}
            >
              {t(b?.ch)}
            </div>
          </Fragment>
        ))}
        <input
          value={$.d?.code ?? ''}
          onChange={$.d?.onCode}
          inputMode="numeric"
          maxLength={4}
          aria-label="Order code"
          style={{
            position: 'absolute',
            inset: '0',
            opacity: '0',
            width: '100%',
            height: '100%',
            border: 'none',
            cursor: 'text',
          }}
        />
      </div>
      {$.d?.codeOk ? (
        <>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#17803D',
              fontSize: '15px',
              fontWeight: '800',
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12l5 5 9-10"></path>
            </svg>
            Code matches {t($.d?.id)}
          </span>
        </>
      ) : null}
      {$.d?.codeBad ? (
        <>
          <span style={{ color: '#C62E22', fontSize: '15px', fontWeight: '800' }}>
            Code doesn't match. Don't hand over.
          </span>
        </>
      ) : null}
      {$.d?.codeNotOk ? (
        <>
          <button
            onClick={$.d?.matchNo}
            style={{
              minHeight: '44px',
              border: 'none',
              background: 'none',
              padding: '0',
              color: '#7D6B60',
              fontSize: '14px',
              fontWeight: '700',
              textAlign: 'left',
              cursor: 'pointer',
              textDecoration: 'underline',
            }}
          >
            No code? Match the order number {t($.d?.id)} on the rider's phone
          </button>
        </>
      ) : null}
      <button
        onClick={$.d?.handOver}
        style={{
          height: '64px',
          border: 'none',
          borderRadius: '16px',
          background: $.d?.handBg ?? '',
          color: '#fff',
          fontSize: '19px',
          fontWeight: '800',
          letterSpacing: '.03em',
          cursor: 'pointer',
        }}
      >
        HANDED OVER
      </button>
      <span style={{ fontSize: '14px', fontWeight: '700', color: '#8E1F16' }}>
        Only hand over to the rider shown here.
      </span>
    </div>
  );
}
