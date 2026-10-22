import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "overview"
export default function OverviewPage({ $ }) {
  return (
    <>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1.7fr) minmax(280px,1fr)',
          gap: '12px',
          marginBottom: '12px',
        }}
      >
        <div
          style={{
            background: '#fff',
            border: '1px solid #E7E7EA',
            borderRadius: '12px',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '12px',
            }}
          >
            <div>
              <div style={{ fontSize: '15px', fontWeight: '600' }}>Orders over time</div>
              <div style={{ fontSize: '12.5px', color: '#71717A', marginTop: '2px' }}>{t($.chart?.sub)}</div>
            </div>
            <div style={{ display: 'flex', gap: '14px', fontSize: '12px', color: '#52525B' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span
                  style={{ width: '14px', height: '3px', borderRadius: '2px', background: '#F2622E' }}
                ></span>
                {t($.chart?.curL)}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '14px', height: '0', borderTop: '2px dashed #A1A1AA' }}></span>
                {t($.chart?.prevL)}
              </span>
            </div>
          </div>
          <div style={{ position: 'relative', height: '220px', marginLeft: '28px' }}>
            {each($.chart?.yl, (y, i6) => (
              <Fragment key={i6}>
                <div
                  style={{
                    position: 'absolute',
                    left: '-28px',
                    right: '0',
                    top: y?.top ?? '',
                    borderTop: '1px solid #F1F1F3',
                    fontSize: '11px',
                    color: '#A1A1AA',
                    lineHeight: '0',
                  }}
                >
                  <span style={{ position: 'relative', top: '-1px' }}>{t(y?.l)}</span>
                </div>
              </Fragment>
            ))}
            <svg
              viewBox="0 0 600 200"
              preserveAspectRatio="none"
              style={{
                position: 'absolute',
                inset: '0',
                width: '100%',
                height: '100%',
                overflow: 'visible',
                animation: 'adFade .5s',
              }}
            >
              <path
                d={$.chart?.areaD}
                style={{ d: `path('${$.chart?.areaD ?? ''}')`, transition: 'd .7s ease' }}
                fill="rgba(242,98,46,.08)"
              ></path>
              <path
                d={$.chart?.prevD}
                style={{ d: `path('${$.chart?.prevD ?? ''}')`, transition: 'd .7s ease' }}
                fill="none"
                stroke="#A1A1AA"
                strokeWidth="1.8"
                strokeDasharray="5 5"
                vectorEffect="non-scaling-stroke"
              ></path>
              <path
                d={$.chart?.curD}
                style={{ d: `path('${$.chart?.curD ?? ''}')`, transition: 'd .7s ease' }}
                fill="none"
                stroke="#F2622E"
                strokeWidth="2.5"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              ></path>
            </svg>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginLeft: '28px',
              fontSize: '11.5px',
              color: '#A1A1AA',
            }}
          >
            {each($.chart?.xl, (x, i7) => (
              <Fragment key={i7}>
                <span>{t(x?.l)}</span>
              </Fragment>
            ))}
          </div>
        </div>
        <div
          style={{
            background: '#fff',
            border: '1px solid #E7E7EA',
            borderRadius: '12px',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div>
            <div style={{ fontSize: '15px', fontWeight: '600' }}>Funnel</div>
            <div style={{ fontSize: '12.5px', color: '#71717A', marginTop: '2px' }}>
              Drop-off at each step
            </div>
          </div>
          {each($.funnel, (f, i8) => (
            <Fragment key={i8}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
                  <span>{t(f?.label)}</span>
                  <span>
                    <b style={{ fontWeight: '600' }}>{t(f?.count)}</b>{' '}
                    <span style={{ color: '#A1A1AA', marginLeft: '4px' }}>{t(f?.drop)}</span>
                  </span>
                </div>
                <div
                  style={{ height: '9px', borderRadius: '5px', background: '#F4F4F5', overflow: 'hidden' }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${f?.pct ?? ''}%`,
                      background: f?.color ?? '',
                      borderRadius: '5px',
                      transition: 'width .8s cubic-bezier(.2,.7,.2,1)',
                    }}
                  ></div>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
          gap: '12px',
          marginBottom: '16px',
        }}
      >
        {each($.donuts, (dn, i9) => (
          <Fragment key={i9}>
            <div
              style={{
                background: '#fff',
                border: '1px solid #E7E7EA',
                borderRadius: '12px',
                padding: '18px',
                display: 'flex',
                gap: '18px',
                alignItems: 'center',
              }}
            >
              <div style={{ position: 'relative', width: '112px', height: '112px', flex: 'none' }}>
                <svg
                  width="112"
                  height="112"
                  viewBox="0 0 120 120"
                  style={{ position: 'absolute', inset: '0' }}
                >
                  <circle cx="60" cy="60" r="46" fill="none" stroke="#F4F4F5" strokeWidth="14"></circle>
                </svg>
                {each(dn?.segs, (sg, i10) => (
                  <Fragment key={i10}>
                    <svg
                      width="112"
                      height="112"
                      viewBox="0 0 120 120"
                      style={{ position: 'absolute', inset: '0', transform: 'rotate(-90deg)' }}
                    >
                      <circle
                        cx="60"
                        cy="60"
                        r="46"
                        fill="none"
                        stroke={sg?.color}
                        strokeWidth="14"
                        strokeDasharray={sg?.dash}
                        strokeDashoffset={sg?.off}
                        style={{ transition: 'stroke-dasharray .8s ease,stroke-dashoffset .8s ease' }}
                      ></circle>
                    </svg>
                  </Fragment>
                ))}
                <div
                  style={{
                    position: 'absolute',
                    inset: '0',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontSize: '20px', fontWeight: '600' }}>{t(dn?.total)}</span>
                  <span style={{ fontSize: '11px', color: '#A1A1AA' }}>orders</span>
                </div>
              </div>
              <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '14px', fontWeight: '600' }}>{t(dn?.title)}</span>
                {each(dn?.legend, (l, i11) => (
                  <Fragment key={i11}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px' }}>
                      <span
                        style={{
                          width: '9px',
                          height: '9px',
                          borderRadius: '3px',
                          background: l?.color ?? '',
                          flex: 'none',
                        }}
                      ></span>
                      <span style={{ flex: '1', color: '#52525B' }}>{t(l?.l)}</span>
                      <span style={{ fontWeight: '500' }}>{t(l?.v)}</span>
                      <span style={{ color: '#A1A1AA', width: '34px', textAlign: 'right' }}>{t(l?.pct)}</span>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </Fragment>
        ))}
      </div>
    </>
  );
}
