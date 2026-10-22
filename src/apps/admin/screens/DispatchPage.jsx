import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "dispatch"
export default function DispatchPage({ $ }) {
  return (
    <>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '260px minmax(0,1fr)',
          gap: '12px',
          alignItems: 'start',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            style={{
              background: '#fff',
              border: '1px solid #E7E7EA',
              borderRadius: '12px',
              padding: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            <span style={{ fontWeight: '600', padding: '2px 4px 6px' }}>Finding rider</span>
            {each($.dList, (d, i21) => (
              <Fragment key={i21}>
                <button
                  onClick={d?.onClick}
                  style={{
                    border: `1px solid ${d?.bd ?? ''}`,
                    background: d?.bg ?? '',
                    borderRadius: '10px',
                    padding: '10px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: '600' }}>{t(d?.id)}</span>
                    <span style={{ fontSize: '11.5px', color: '#92400E' }}>{t(d?.wait)}</span>
                  </div>
                  <span style={{ fontSize: '12px', color: '#52525B' }}>
                    {t(d?.store)}
                    {' · '}
                    {t(d?.area)}
                  </span>
                  {d?.noRider ? (
                    <>
                      <span style={{ fontSize: '11px', fontWeight: '500', color: '#B91C1C' }}>
                        No rider found
                      </span>
                    </>
                  ) : null}
                </button>
              </Fragment>
            ))}
            {$.dEmpty ? (
              <>
                <div style={{ padding: '16px 6px', color: '#71717A', fontSize: '12.5px' }}>
                  No orders are waiting for a rider right now.
                </div>
              </>
            ) : null}
          </div>
          <div
            style={{
              background: '#fff',
              border: '1px solid #E7E7EA',
              borderRadius: '12px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <span style={{ fontWeight: '600' }}>Dispatch weighting</span>
            <div style={{ height: '8px', borderRadius: '4px', background: '#FDEBE3', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: $.weight?.dist ?? '', background: '#F2622E' }}></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
              <span>
                {'Distance '}
                {t($.weight?.dist)}
              </span>
              <span>
                {'Price '}
                {t($.weight?.price)}
              </span>
            </div>
            <button
              onClick={$.weight?.edit}
              style={{
                border: 'none',
                background: 'none',
                color: '#C2410C',
                fontSize: '12.5px',
                fontWeight: '500',
                cursor: 'pointer',
                textAlign: 'left',
                padding: '0',
              }}
            >
              Edit in Settings →
            </button>
          </div>
        </div>
        {$.dHas ? (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '0' }}>
              <div
                style={{
                  background: '#fff',
                  border: '1px solid #E7E7EA',
                  borderRadius: '12px',
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ flex: '1', minWidth: '200px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '16px', fontWeight: '600' }}>{t($.dx?.id)}</span>
                    <span
                      style={{
                        fontSize: '11.5px',
                        fontWeight: '500',
                        padding: '2px 8px',
                        borderRadius: '999px',
                        background: $.dx?.bg ?? '',
                        color: $.dx?.fg ?? '',
                      }}
                    >
                      {t($.dx?.status)}
                    </span>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#71717A', marginTop: '3px' }}>
                    {t($.dx?.store)}
                    {' ('}
                    {t($.dx?.area)}
                    {') → '}
                    {t($.dx?.cust)}
                    {' · '}
                    {t($.dx?.items)}
                  </div>
                </div>
                <button
                  onClick={$.dx?.open}
                  style={{
                    height: '36px',
                    padding: '0 12px',
                    border: '1px solid #E4E4E7',
                    borderRadius: '9px',
                    background: '#fff',
                    cursor: 'pointer',
                    fontWeight: '500',
                  }}
                >
                  Open order
                </button>
                <button
                  onClick={$.dx?.retry}
                  style={{
                    height: '36px',
                    padding: '0 12px',
                    border: '1px solid #E4E4E7',
                    borderRadius: '9px',
                    background: '#fff',
                    cursor: 'pointer',
                    fontWeight: '500',
                  }}
                >
                  Retry dispatch
                </button>
                {$.dx?.canBook ? (
                  <>
                    <button
                      onClick={$.dx?.book}
                      style={{
                        height: '36px',
                        padding: '0 14px',
                        border: 'none',
                        borderRadius: '9px',
                        background: '#F2622E',
                        color: '#fff',
                        cursor: 'pointer',
                        fontWeight: '500',
                      }}
                    >
                      Book best rider
                    </button>
                  </>
                ) : null}
              </div>
              {$.dx?.large ? (
                <>
                  <div
                    style={{
                      background: '#FEF3C7',
                      color: '#92400E',
                      borderRadius: '10px',
                      padding: '10px 14px',
                      fontSize: '12.5px',
                    }}
                  >
                    Large grocery order: a car or van is recommended. Bike quotes are scored down.
                  </div>
                </>
              ) : null}
              <div
                style={{
                  background: '#EFEDEA',
                  border: '1px solid #E7E7EA',
                  borderRadius: '12px',
                  height: '340px',
                  position: 'relative',
                  overflow: 'hidden',
                  backgroundImage:
                    'linear-gradient(#fff 3px,transparent 3px),linear-gradient(90deg,#fff 3px,transparent 3px)',
                  backgroundSize: '72px 60px',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: $.dx?.sx ?? '',
                    top: $.dx?.sy ?? '',
                    transform: 'translate(-50%,-50%)',
                    zIndex: '3',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <div
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      background: '#F2622E',
                      border: '3px solid #fff',
                      boxShadow: '0 2px 8px rgba(0,0,0,.2)',
                    }}
                  ></div>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: '600',
                      background: '#fff',
                      padding: '2px 7px',
                      borderRadius: '6px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {t($.dx?.store)}
                  </span>
                </div>
                {$.dx?.finding ? (
                  <>
                    <div
                      style={{
                        position: 'absolute',
                        left: $.dx?.sx ?? '',
                        top: $.dx?.sy ?? '',
                        width: '120px',
                        height: '120px',
                        margin: '-60px 0 0 -60px',
                        borderRadius: '50%',
                        border: '2px solid #F2622E',
                        animation: 'adRadar 1.3s ease-out infinite',
                        zIndex: '2',
                      }}
                    ></div>
                    <div
                      style={{
                        position: 'absolute',
                        left: '50%',
                        top: '16px',
                        transform: 'translateX(-50%)',
                        background: '#18181B',
                        color: '#fff',
                        padding: '8px 14px',
                        borderRadius: '999px',
                        fontSize: '12.5px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        zIndex: '5',
                      }}
                    >
                      <span
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          border: '2px solid #52525B',
                          borderTopColor: '#fff',
                          animation: 'adSpin .8s linear infinite',
                        }}
                      ></span>
                      Finding rider…
                    </div>
                  </>
                ) : null}
                <div
                  style={{
                    position: 'absolute',
                    left: $.dx?.cx ?? '',
                    top: $.dx?.cy ?? '',
                    transform: 'translate(-50%,-50%)',
                    zIndex: '3',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <div
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      background: '#18181B',
                      border: '3px solid #fff',
                      boxShadow: '0 2px 8px rgba(0,0,0,.2)',
                    }}
                  ></div>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: '600',
                      background: '#fff',
                      padding: '2px 7px',
                      borderRadius: '6px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {t($.dx?.cust)}
                  </span>
                </div>
                {$.dx?.notFinding ? (
                  <>
                    {each($.dx?.pins, (p, i22) => (
                      <Fragment key={i22}>
                        <div
                          title={p?.label}
                          style={{
                            position: 'absolute',
                            left: p?.x ?? '',
                            top: p?.y ?? '',
                            width: '16px',
                            height: '16px',
                            margin: '-8px 0 0 -8px',
                            borderRadius: '50%',
                            background: p?.color ?? '',
                            border: '2px solid #fff',
                            boxShadow: p?.ring ?? '',
                            zIndex: '2',
                            animation: 'adFade .4s',
                          }}
                        ></div>
                      </Fragment>
                    ))}
                  </>
                ) : null}
                <div
                  style={{
                    position: 'absolute',
                    left: '12px',
                    bottom: '12px',
                    background: '#fff',
                    borderRadius: '10px',
                    padding: '8px 10px',
                    display: 'flex',
                    gap: '12px',
                    fontSize: '11.5px',
                    zIndex: '4',
                  }}
                >
                  {each($.dx?.legend, (l, i23) => (
                    <Fragment key={i23}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span
                          style={{
                            width: '9px',
                            height: '9px',
                            borderRadius: '50%',
                            background: l?.color ?? '',
                          }}
                        ></span>
                        {t(l?.name)} <span style={{ color: '#A1A1AA' }}>{t(l?.state)}</span>
                      </span>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div
                style={{
                  background: '#fff',
                  border: '1px solid #E7E7EA',
                  borderRadius: '12px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    padding: '14px 16px',
                    borderBottom: '1px solid #F1F1F3',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Rider quotes</span>
                  <span style={{ fontSize: '12.5px', color: '#C2410C', fontWeight: '500' }}>
                    {t($.dx?.reason)}
                  </span>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <div style={{ minWidth: '720px' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '100px minmax(120px,1fr) 120px 80px 80px 90px 140px 110px',
                        padding: '9px 16px',
                        fontSize: '11.5px',
                        color: '#71717A',
                        fontWeight: '500',
                        background: '#FAFAFA',
                      }}
                    >
                      <span>Partner</span>
                      <span>Rider</span>
                      <span>Vehicle</span>
                      <span>ETA</span>
                      <span>Distance</span>
                      <span>Price</span>
                      <span>Score</span>
                      <span></span>
                    </div>
                    {each($.dx?.quotes, (q, i24) => (
                      <Fragment key={i24}>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '100px minmax(120px,1fr) 120px 80px 80px 90px 140px 110px',
                            padding: '11px 16px',
                            borderTop: '1px solid #F1F1F3',
                            alignItems: 'center',
                            background: q?.rowBg ?? '',
                          }}
                        >
                          <span
                            style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '500' }}
                          >
                            <span
                              style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                background: q?.color ?? '',
                              }}
                            ></span>
                            {t(q?.partner)}
                          </span>
                          <span>{t(q?.rider)}</span>
                          <span style={{ color: q?.vColor ?? '', fontSize: '12px' }}>{t(q?.vehicle)}</span>
                          <span>{t(q?.eta)}</span>
                          <span>{t(q?.dist)}</span>
                          <span style={{ fontWeight: '600' }}>{t(q?.price)}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                flex: '1',
                                height: '6px',
                                borderRadius: '3px',
                                background: '#F4F4F5',
                                overflow: 'hidden',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  height: '100%',
                                  width: q?.bar ?? '',
                                  background: '#F2622E',
                                }}
                              ></span>
                            </span>
                            {t(q?.score)}
                          </span>
                          <span style={{ textAlign: 'right' }}>
                            {q?.sel ? (
                              <>
                                <span
                                  style={{
                                    fontSize: '11.5px',
                                    fontWeight: '600',
                                    padding: '3px 9px',
                                    borderRadius: '999px',
                                    background: '#F2622E',
                                    color: '#fff',
                                  }}
                                >
                                  {t(q?.selLabel)}
                                </span>
                              </>
                            ) : null}
                            {q?.notSel ? (
                              <>
                                <button
                                  onClick={q?.choose}
                                  style={{
                                    height: '28px',
                                    padding: '0 10px',
                                    border: '1px solid #E4E4E7',
                                    borderRadius: '7px',
                                    background: '#fff',
                                    fontSize: '12px',
                                    cursor: 'pointer',
                                  }}
                                >
                                  Assign
                                </button>
                              </>
                            ) : null}
                          </span>
                        </div>
                      </Fragment>
                    ))}
                    {$.dx?.noQuotes ? (
                      <>
                        <div style={{ padding: '24px 16px', color: '#B91C1C' }}>
                          No riders available within range. Enable a partner or widen the search radius in
                          Settings.
                        </div>
                      </>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : null}
        {$.dNone ? (
          <>
            <div
              style={{
                background: '#fff',
                border: '1px solid #E7E7EA',
                borderRadius: '12px',
                padding: '60px 20px',
                textAlign: 'center',
                color: '#71717A',
              }}
            >
              Select an order to see rider quotes.
            </div>
          </>
        ) : null}
      </div>
    </>
  );
}
