import { t } from '../../../runtime/template';

// Screen: 05 Preparing
export default function Preparing({ $ }) {
  return (
    <div
      data-screen-label="05 Preparing"
      style={{
        background: $.d?.prepBg ?? '',
        borderRadius: '22px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        transition: 'background .3s',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '10px' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em' }}>
            {t($.d?.prepLabel)}
          </span>
          <span
            style={{
              fontSize: '52px',
              fontWeight: '800',
              lineHeight: '1',
              letterSpacing: '-.02em',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {t($.d?.prepTime)}
          </span>
        </div>
        <span style={{ fontSize: '14px', fontWeight: '600', paddingBottom: '6px' }}>
          of {t($.d?.prep)} min
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '8px' }}>
        <button
          onClick={$.d?.plus5}
          style={{
            height: '56px',
            border: 'none',
            borderRadius: '14px',
            background: 'rgba(255,255,255,.75)',
            fontSize: '17px',
            fontWeight: '800',
            cursor: 'pointer',
          }}
        >
          +5 min
        </button>
        <button
          onClick={$.d?.plus10}
          style={{
            height: '56px',
            border: 'none',
            borderRadius: '14px',
            background: 'rgba(255,255,255,.75)',
            fontSize: '17px',
            fontWeight: '800',
            cursor: 'pointer',
          }}
        >
          +10 min
        </button>
      </div>
      <span style={{ fontSize: '13px', fontWeight: '600' }}>The customer is told if you add time.</span>
    </div>
  );
}
