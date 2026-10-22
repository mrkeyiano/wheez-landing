import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Earnings
export default function Earnings({ $ }) {
  return (
    <div
      data-screen-label="Earnings"
      style={{
        flex: '1',
        overflow: 'auto',
        padding: '6px 18px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        animation: 'vFade .25s',
      }}
    >
      <span style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-.01em' }}>
        Earnings · Nova Pay
      </span>
      {$.payoutFailed ? (
        <>
          <div
            style={{
              background: '#FDE3D8',
              color: '#8E2A17',
              borderRadius: '14px',
              padding: '12px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span style={{ flex: '1', fontSize: '14px', fontWeight: '600' }}>
              Last payout failed. Check your bank details.
            </span>
            <button
              onClick={$.changeBank}
              style={{
                height: '34px',
                padding: '0 14px',
                borderRadius: '999px',
                border: 'none',
                background: '#1E1E1E',
                color: '#fff',
                fontSize: '13px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              Fix
            </button>
          </div>
        </>
      ) : null}
      <div
        style={{
          background: '#1E1E1E',
          color: '#fff',
          borderRadius: '22px',
          padding: '18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <span style={{ fontSize: '13.5px', opacity: '.75' }}>Available for payout</span>
        <span style={{ fontSize: '36px', fontWeight: '800', letterSpacing: '-.01em' }}>{t($.balance)}</span>
        <span style={{ fontSize: '13.5px', opacity: '.85' }}>
          {'Next payout: '}
          {t($.nextPayout)}
        </span>
        <div
          style={{
            display: 'flex',
            gap: '4px',
            background: 'rgba(255,255,255,.12)',
            padding: '4px',
            borderRadius: '12px',
          }}
        >
          {each($.schedSegs, (g, i11) => (
            <Fragment key={i11}>
              <button
                onClick={g?.pick}
                style={{
                  flex: '1',
                  height: '38px',
                  border: 'none',
                  borderRadius: '9px',
                  background: g?.bg ?? '',
                  color: g?.fg ?? '',
                  fontSize: '14px',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                {t(g?.label)}
              </button>
            </Fragment>
          ))}
        </div>
      </div>
      <div
        style={{ display: 'flex', gap: '4px', background: '#F3F1EE', padding: '4px', borderRadius: '12px' }}
      >
        {each($.periodSegs, (g, i12) => (
          <Fragment key={i12}>
            <button
              onClick={g?.pick}
              style={{
                flex: '1',
                height: '38px',
                border: 'none',
                borderRadius: '9px',
                background: g?.bg ?? '',
                color: g?.fg ?? '',
                boxShadow: g?.sh ?? '',
                fontSize: '14px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              {t(g?.label)}
            </button>
          </Fragment>
        ))}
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
        {each($.bdRows, (r, i13) => (
          <Fragment key={i13}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '11px 0',
                borderBottom: '1px solid #E9E6E2',
                fontSize: '14.5px',
              }}
            >
              <span style={{ color: '#5C5955' }}>{t(r?.l)}</span>
              <span style={{ fontWeight: '600' }}>{t(r?.v)}</span>
            </div>
          </Fragment>
        ))}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '12px 0',
            fontSize: '16px',
            fontWeight: '800',
          }}
        >
          <span>Net payout</span>
          <span>{t($.net)}</span>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span style={{ fontSize: '15px', fontWeight: '800' }}>Payout history</span>
        {each($.payouts, (p, i14) => (
          <Fragment key={i14}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 14px',
                border: '1.5px solid #EEEBE7',
                borderRadius: '14px',
              }}
            >
              <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontSize: '16px', fontWeight: '700' }}>{t(p?.amt)}</span>
                <span style={{ fontSize: '12.5px', color: '#8A8784' }}>
                  {t(p?.date)}
                  {' · Ref '}
                  {t(p?.id)}
                </span>
              </div>
              <span
                style={{
                  height: '26px',
                  padding: '0 10px',
                  borderRadius: '999px',
                  background: p?.bg ?? '',
                  color: p?.fg ?? '',
                  fontSize: '12px',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {t(p?.status)}
              </span>
            </div>
          </Fragment>
        ))}
        {$.noPayouts ? (
          <>
            <span style={{ color: '#8A8784', fontSize: '14px' }}>
              No payouts yet. Your first payout arrives the day after your first order.
            </span>
          </>
        ) : null}
      </div>
      <div
        style={{
          background: '#F7F6F3',
          borderRadius: '16px',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span style={{ fontSize: '12.5px', color: '#8A8784' }}>Payout account</span>
          <span style={{ fontSize: '16px', fontWeight: '700' }}>{t($.bank)}</span>
        </div>
        <button
          onClick={$.changeBank}
          style={{
            height: '40px',
            padding: '0 14px',
            borderRadius: '999px',
            border: '1.5px solid #E6E3DF',
            background: '#fff',
            fontSize: '13.5px',
            fontWeight: '700',
            cursor: 'pointer',
          }}
        >
          Change
        </button>
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={$.dlPdf}
          style={{
            flex: '1',
            height: '50px',
            border: '1.5px solid #E6E3DF',
            borderRadius: '12px',
            background: '#fff',
            fontSize: '14.5px',
            fontWeight: '700',
            cursor: 'pointer',
          }}
        >
          Statement PDF
        </button>
        <button
          onClick={$.dlCsv}
          style={{
            flex: '1',
            height: '50px',
            border: '1.5px solid #E6E3DF',
            borderRadius: '12px',
            background: '#fff',
            fontSize: '14.5px',
            fontWeight: '700',
            cursor: 'pointer',
          }}
        >
          Statement CSV
        </button>
      </div>
    </div>
  );
}
