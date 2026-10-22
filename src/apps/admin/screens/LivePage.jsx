import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "live"
export default function LivePage({ $ }) {
  return (
    <>
      <div
        style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '14px' }}
      >
        {each($.boardFilters, (m, i12) => (
          <Fragment key={i12}>
            <div style={{ position: 'relative' }}>
              <button
                onClick={m?.onClick}
                style={{
                  height: '34px',
                  padding: '0 12px',
                  borderRadius: '999px',
                  border: `1px solid ${m?.bd ?? ''}`,
                  background: m?.bg ?? '',
                  color: m?.fg ?? '',
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  display: 'flex',
                  gap: '6px',
                  alignItems: 'center',
                }}
              >
                <span style={{ color: '#71717A' }}>{t(m?.label)}:</span>
                <span style={{ fontWeight: '500' }}>{t(m?.value)}</span>
                <span style={{ fontSize: '10px' }}>▾</span>
              </button>
              {m?.open ? (
                <>
                  <div
                    style={{
                      position: 'absolute',
                      left: '0',
                      top: '40px',
                      zIndex: '30',
                      minWidth: '200px',
                      maxHeight: '300px',
                      overflow: 'auto',
                      background: '#fff',
                      border: '1px solid #E7E7EA',
                      borderRadius: '10px',
                      boxShadow: '0 12px 30px rgba(0,0,0,.1)',
                      padding: '4px',
                      animation: 'adFade .12s',
                    }}
                  >
                    {each(m?.options, (op, i13) => (
                      <Fragment key={i13}>
                        <button
                          onClick={op?.onClick}
                          style={{
                            display: 'block',
                            width: '100%',
                            textAlign: 'left',
                            border: 'none',
                            background: op?.sel ?? '',
                            padding: '8px 10px',
                            borderRadius: '7px',
                            cursor: 'pointer',
                            fontSize: '12.5px',
                          }}
                          className="scp0"
                        >
                          {t(op?.l)}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </>
              ) : null}
            </div>
          </Fragment>
        ))}
        {$.bfActive ? (
          <>
            <button
              onClick={$.clearBf}
              style={{
                height: '34px',
                padding: '0 12px',
                border: 'none',
                background: 'none',
                color: '#C2410C',
                fontSize: '12.5px',
                fontWeight: '500',
                cursor: 'pointer',
              }}
            >
              Clear filters
            </button>
          </>
        ) : null}
        <span
          style={{
            marginLeft: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '12.5px',
            color: '#71717A',
          }}
        >
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: $.liveDot ?? '',
              animation: 'adPulse 1.6s infinite',
            }}
          ></span>
          {t($.liveLabel)}
          {' · cards move as orders progress'}
        </span>
        <button
          onClick={$.togglePause}
          style={{
            height: '34px',
            padding: '0 12px',
            borderRadius: '8px',
            border: '1px solid #E4E4E7',
            background: '#fff',
            fontSize: '12.5px',
            fontWeight: '500',
            cursor: 'pointer',
          }}
        >
          {t($.pauseLabel)}
        </button>
      </div>
      <div
        style={{
          display: 'flex',
          gap: '12px',
          overflowX: 'auto',
          paddingBottom: '12px',
          alignItems: 'flex-start',
        }}
      >
        {each($.board, (col, i14) => (
          <Fragment key={i14}>
            <div
              style={{
                width: '248px',
                flex: 'none',
                background: col?.bg ?? '',
                borderRadius: '12px',
                padding: '10px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                maxHeight: 'calc(100vh - 250px)',
                boxSizing: 'border-box',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '2px 4px',
                }}
              >
                <span style={{ fontSize: '12.5px', fontWeight: '600' }}>{t(col?.title)}</span>
                <span
                  style={{
                    fontSize: '11.5px',
                    fontWeight: '600',
                    background: '#fff',
                    borderRadius: '999px',
                    padding: '2px 8px',
                    color: '#52525B',
                  }}
                >
                  {t(col?.count)}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  overflowY: 'auto',
                  padding: '1px',
                }}
              >
                {each(col?.cards, (cd, i15) => (
                  <Fragment key={i15}>
                    <button
                      onClick={cd?.open}
                      style={{
                        background: cd?.bg ?? '',
                        border: `1px solid ${cd?.bd ?? ''}`,
                        borderRadius: '10px',
                        padding: '10px 11px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '7px',
                        transition: 'background .8s,border-color .8s',
                        flex: 'none',
                      }}
                      className="scp1"
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        <span style={{ fontSize: '12px', fontWeight: '600' }}>{t(cd?.id)}</span>
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: '500',
                            padding: '2px 7px',
                            borderRadius: '999px',
                            background: cd?.tBg ?? '',
                            color: cd?.tFg ?? '',
                          }}
                        >
                          {t(cd?.timer)}
                        </span>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '13px',
                          fontWeight: '500',
                        }}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={cd?.catC}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: 'none' }}
                        >
                          <path d={cd?.catD}></path>
                        </svg>
                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {t(cd?.store)}
                        </span>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '12px',
                          color: '#52525B',
                        }}
                      >
                        <span>{t(cd?.who)}</span>
                        <span style={{ fontWeight: '600', color: '#18181B' }}>{t(cd?.amount)}</span>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                        {each(cd?.badges, (b, i16) => (
                          <Fragment key={i16}>
                            <span
                              style={{
                                fontSize: '10.5px',
                                fontWeight: '500',
                                padding: '2px 6px',
                                borderRadius: '5px',
                                background: b?.bg ?? '',
                                color: b?.fg ?? '',
                                border: '1px solid #F1F1F3',
                              }}
                            >
                              {t(b?.t)}
                            </span>
                          </Fragment>
                        ))}
                      </div>
                    </button>
                  </Fragment>
                ))}
                {col?.empty ? (
                  <>
                    <div
                      style={{ fontSize: '12px', color: '#A1A1AA', textAlign: 'center', padding: '14px 0' }}
                    >
                      No orders
                    </div>
                  </>
                ) : null}
              </div>
            </div>
          </Fragment>
        ))}
      </div>
    </>
  );
}
