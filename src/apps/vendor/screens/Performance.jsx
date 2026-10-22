import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Performance
export default function Performance({ $ }) {
  return (
    <div
      data-screen-label="Performance"
      style={{ flex: '1', display: 'flex', flexDirection: 'column', minHeight: '0', animation: 'vFade .25s' }}
    >
      <div
        style={{
          height: '56px',
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '0 10px',
        }}
      >
        <button
          onClick={$.closeView}
          aria-label="Back"
          style={{
            width: '44px',
            height: '44px',
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 6-6 6 6 6"></path>
          </svg>
        </button>
        <span style={{ fontSize: '18px', fontWeight: '800' }}>Performance</span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '0 18px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        {$.lowRate ? (
          <>
            <div
              style={{
                background: '#FFE7B3',
                color: '#5C3A00',
                borderRadius: '14px',
                padding: '12px 14px',
                fontSize: '14px',
                lineHeight: '1.45',
                fontWeight: '600',
              }}
            >
              {'Your acceptance rate is '}
              {t($.rate)}%. Below 90% may reduce your orders.
            </div>
          </>
        ) : null}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '10px' }}>
          {each($.kpis, (k, i27) => (
            <Fragment key={i27}>
              <div
                style={{
                  border: `2px solid ${k?.bd ?? ''}`,
                  borderRadius: '16px',
                  padding: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <span style={{ fontSize: '12.5px', color: '#5C5955', fontWeight: '600' }}>{t(k?.label)}</span>
                <span style={{ fontSize: '24px', fontWeight: '800' }}>{t(k?.value)}</span>
                <span style={{ fontSize: '11.5px', color: '#8A8784' }}>{t(k?.target)}</span>
                <span
                  style={{
                    alignSelf: 'flex-start',
                    height: '22px',
                    padding: '0 8px',
                    borderRadius: '999px',
                    background: k?.chipBg ?? '',
                    color: k?.chipFg ?? '',
                    fontSize: '11px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  {t(k?.chip)}
                </span>
              </div>
            </Fragment>
          ))}
        </div>
        <div
          style={{
            background: '#F7F6F3',
            borderRadius: '18px',
            padding: '14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '13px', color: '#8A8784' }}>Earnings</span>
              <span style={{ fontSize: '20px', fontWeight: '800' }}>{t($.chartTotal)}</span>
            </span>
            <div
              style={{
                display: 'flex',
                gap: '4px',
                background: '#EAE7E3',
                padding: '3px',
                borderRadius: '10px',
              }}
            >
              {each($.rangeSegs, (g, i28) => (
                <Fragment key={i28}>
                  <button
                    onClick={g?.pick}
                    style={{
                      height: '32px',
                      padding: '0 10px',
                      border: 'none',
                      borderRadius: '8px',
                      background: g?.bg ?? '',
                      color: g?.fg ?? '',
                      boxShadow: g?.sh ?? '',
                      fontSize: '12.5px',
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
          <div style={{ height: '120px', display: 'flex', alignItems: 'flex-end', gap: '3px' }}>
            {each($.bars, (b, i29) => (
              <Fragment key={i29}>
                <div
                  style={{
                    flex: '1',
                    height: b?.h ?? '',
                    background: b?.bg ?? '',
                    borderRadius: '4px 4px 2px 2px',
                    transition: 'height .5s',
                    animation: `vFade .5s ${b?.delay ?? ''} both`,
                  }}
                ></div>
              </Fragment>
            ))}
          </div>
        </div>
        <div
          style={{
            background: '#F7F6F3',
            borderRadius: '18px',
            padding: '14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <span style={{ fontSize: '15px', fontWeight: '800' }}>Busiest hours</span>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '34px repeat(6,minmax(0,1fr))',
              gap: '4px',
              fontSize: '11px',
              color: '#8A8784',
            }}
          >
            <span></span>
            {each($.heatCols, (c, i30) => (
              <Fragment key={i30}>
                <span style={{ textAlign: 'center' }}>{t(c?.l)}</span>
              </Fragment>
            ))}
          </div>
          {each($.heat, (r, i31) => (
            <Fragment key={i31}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '34px repeat(6,minmax(0,1fr))',
                  gap: '4px',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: '11px', color: '#8A8784' }}>{t(r?.d)}</span>
                {each(r?.cells, (c, i32) => (
                  <Fragment key={i32}>
                    <span style={{ height: '20px', borderRadius: '5px', background: c?.bg ?? '' }}></span>
                  </Fragment>
                ))}
              </div>
            </Fragment>
          ))}
        </div>
        <div
          style={{
            background: '#E6F3EB',
            color: '#1F5E38',
            borderRadius: '14px',
            padding: '12px 14px',
            fontSize: '14px',
            lineHeight: '1.45',
          }}
        >
          <b style={{ fontWeight: '700' }}>Tip:</b>
          {' stores that accept within 1 minute get more orders.'}
        </div>
      </div>
    </div>
  );
}
