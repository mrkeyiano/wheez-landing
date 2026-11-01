import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: 07 Money
export default function Money({ $ }) {
  return (
    <div
      data-screen-label="07 Money"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        padding: '14px 16px 24px',
        maxWidth: '640px',
        margin: '0 auto',
        boxSizing: 'border-box',
        width: '100%',
      }}
    >
      <span style={{ fontSize: '26px', fontWeight: '800', letterSpacing: '-.02em' }}>Money</span>
      {$.payoutFailed ? (
        <>
          <div
            style={{
              background: '#FDE5E2',
              color: '#8E1F16',
              borderRadius: '16px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <span style={{ fontSize: '15px', fontWeight: '800' }}>
              Payout failed. Check your bank details with support.
            </span>
            <button
              onClick={$.openSupport}
              style={{
                height: '52px',
                borderRadius: '14px',
                border: '2px solid #C62E22',
                background: '#fff',
                color: '#C62E22',
                fontSize: '15px',
                fontWeight: '800',
                cursor: 'pointer',
              }}
            >
              Chat with support
            </button>
          </div>
        </>
      ) : null}
      <div
        style={{
          background: '#FFC72C',
          borderRadius: '24px',
          padding: '18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <span style={{ fontSize: '14px', fontWeight: '700' }}>Next payout</span>
        <span style={{ fontSize: '36px', fontWeight: '800', lineHeight: '1', letterSpacing: '-.02em' }}>
          {t($.balance)}
        </span>
        <span style={{ fontSize: '15px', fontWeight: '600' }}>{t($.payDate)} · via Nova Pay</span>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
            gap: '6px',
            background: 'rgba(58,36,25,.1)',
            padding: '4px',
            borderRadius: '14px',
          }}
        >
          {each($.schedOpts, (o, i8) => (
            <Fragment key={i8}>
              <button
                onClick={o?.on}
                style={{
                  height: '48px',
                  border: 'none',
                  borderRadius: '11px',
                  background: o?.bg ?? '',
                  fontSize: '15px',
                  fontWeight: '800',
                  cursor: 'pointer',
                }}
              >
                {t(o?.label)}
              </button>
            </Fragment>
          ))}
        </div>
      </div>
      <div
        style={{
          border: '2px solid #EDE3DB',
          borderRadius: '20px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#7D6B60' }}>
          SINCE LAST PAYOUT
        </span>
        {each($.breakdown, (b, i9) => (
          <Fragment key={i9}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '10px',
                fontSize: '15px',
                fontWeight: b?.fw ?? '',
                paddingTop: b?.pt ?? '',
                borderTop: b?.bt ?? '',
              }}
            >
              <span>{t(b?.k)}</span>
              <span style={{ color: b?.fg ?? '' }}>{t(b?.v)}</span>
            </div>
          </Fragment>
        ))}
      </div>
      <div
        style={{
          border: '2px solid #EDE3DB',
          borderRadius: '20px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#7D6B60' }}>
          DEDUCTIONS
        </span>
        <span style={{ fontSize: '15px', lineHeight: '1.45', fontWeight: '600' }}>{t($.deductionLine)}</span>
        {$.notDisputed ? (
          <>
            <button
              onClick={$.dispute}
              style={{
                height: '52px',
                borderRadius: '14px',
                border: '2px solid #3A2419',
                background: '#fff',
                fontSize: '15px',
                fontWeight: '800',
                cursor: 'pointer',
              }}
            >
              Dispute this · add a photo
            </button>
            <span style={{ fontSize: '13px', color: '#7D6B60' }}>You can dispute within 7 days.</span>
          </>
        ) : null}
        {$.disputed ? (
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
              Dispute sent with your photo. We'll reply within 48 hours.
            </span>
          </>
        ) : null}
      </div>
      <div
        style={{
          border: '2px solid #EDE3DB',
          borderRadius: '20px',
          padding: '6px 16px 10px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <span
          style={{
            fontSize: '13px',
            fontWeight: '800',
            letterSpacing: '.06em',
            color: '#7D6B60',
            padding: '10px 0 4px',
          }}
        >
          PAYOUT HISTORY
        </span>
        {each($.payouts, (p, i10) => (
          <Fragment key={i10}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                minHeight: '60px',
                borderBottom: '1px solid #F2EBE5',
              }}
            >
              <div style={{ flex: '1', display: 'flex', flexDirection: 'column', minWidth: '0' }}>
                <span style={{ fontSize: '16px', fontWeight: '800' }}>{t(p?.amt)}</span>
                <span style={{ fontSize: '13px', color: '#7D6B60' }}>
                  {t(p?.date)} · {t(p?.ref)}
                </span>
              </div>
              <span
                style={{
                  background: p?.bg ?? '',
                  color: p?.fg ?? '',
                  fontSize: '13px',
                  fontWeight: '800',
                  borderRadius: '999px',
                  padding: '4px 10px',
                }}
              >
                {t(p?.status)}
              </span>
            </div>
          </Fragment>
        ))}
      </div>
      <div
        style={{
          border: '2px solid #EDE3DB',
          borderRadius: '20px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
        }}
      >
        <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#7D6B60' }}>
          BANK ACCOUNT
        </span>
        <span style={{ fontSize: '17px', fontWeight: '800' }}>{t($.bank)}</span>
        <span style={{ fontSize: '14px', lineHeight: '1.45', color: '#7D6B60' }}>
          To change bank account, contact Wheez support.
        </span>
      </div>
      <div
        style={{
          background: '#F6F1EC',
          borderRadius: '20px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#7D6B60' }}>
          THIS WEEK
        </span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '8px' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '12px', color: '#7D6B60', fontWeight: '600' }}>Orders</span>
            <span style={{ fontSize: '22px', fontWeight: '800' }}>{t($.wkOrders)}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '12px', color: '#7D6B60', fontWeight: '600' }}>Earnings</span>
            <span style={{ fontSize: '18px', fontWeight: '800', lineHeight: '1.5' }}>{t($.wkEarn)}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '12px', color: '#7D6B60', fontWeight: '600' }}>Acceptance</span>
            <span style={{ fontSize: '22px', fontWeight: '800' }}>{t($.todayAcc)}</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '13px', fontWeight: '700' }}>Top sellers</span>
          {each($.topItems, (item11, i11) => (
            <Fragment key={i11}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                <span>{t(item11?.n)}</span>
                <span style={{ fontWeight: '700' }}>{t(item11?.c)} sold</span>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
