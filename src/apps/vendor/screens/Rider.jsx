import { t } from '../../../runtime/template';

// Screen: 06 Rider
export default function Rider({ $ }) {
  return (
    <div
      data-screen-label="06 Rider"
      style={{
        border: '2px solid #EDE3DB',
        borderRadius: '22px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#7D6B60' }}>
        RIDER
      </span>
      {$.d?.finding ? (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: '#E3ECFC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <span
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: '#1D5FD1',
                  animation: 'vPulse 1.4s ease-in-out infinite',
                }}
              ></span>
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', flex: '1' }}>
              <span style={{ fontSize: '18px', fontWeight: '800' }}>{t($.d?.findTitle)}</span>
              <span style={{ fontSize: '14px', color: '#7D6B60', lineHeight: '1.4' }}>{t($.d?.findSub)}</span>
            </div>
          </div>
        </>
      ) : null}
      {$.d?.assigned ? (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: '#3A2419',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
                fontSize: '19px',
                fontWeight: '800',
              }}
            >
              {t($.d?.rInit)}
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', flex: '1', minWidth: '0' }}>
              <span style={{ fontSize: '18px', fontWeight: '800' }}>{t($.d?.rName)}</span>
              <span style={{ fontSize: '14px', fontWeight: '600' }}>{t($.d?.rPlate)} · Bike</span>
              <span style={{ fontSize: '13px', color: '#8F8279' }}>via {t($.d?.rPartner)}</span>
            </div>
            <span
              style={{
                background: $.d?.rsBg ?? '',
                color: $.d?.rsFg ?? '',
                fontSize: '13px',
                fontWeight: '800',
                borderRadius: '999px',
                padding: '5px 11px',
                whiteSpace: 'nowrap',
              }}
            >
              {t($.d?.rStatus)}
            </span>
          </div>
          <span style={{ fontSize: '16px', fontWeight: '800', color: '#1D5FD1' }}>{t($.d?.rEta)}</span>
          {$.d?.late ? (
            <>
              <span
                style={{
                  background: '#FFF0D1',
                  color: '#7A4800',
                  borderRadius: '12px',
                  padding: '10px 12px',
                  fontSize: '14px',
                  fontWeight: '700',
                }}
              >
                Rider is running late.
              </span>
            </>
          ) : null}
          {$.d?.showProblems ? (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '8px' }}>
                <button
                  onClick={$.d?.riderLate}
                  style={{
                    height: '52px',
                    borderRadius: '14px',
                    border: '2px solid #EDE3DB',
                    background: '#fff',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  Rider is late
                </button>
                <button
                  onClick={$.d?.wrongRider}
                  style={{
                    height: '52px',
                    borderRadius: '14px',
                    border: '2px solid #F3C7C2',
                    background: '#fff',
                    color: '#C62E22',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  Wrong rider
                </button>
              </div>
            </>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
