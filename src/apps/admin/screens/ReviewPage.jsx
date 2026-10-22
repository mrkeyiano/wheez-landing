import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "review"
export default function ReviewPage({ $ }) {
  return (
    <>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '280px minmax(0,1fr) 380px',
          gap: '12px',
          height: 'calc(100vh - 190px)',
          minHeight: '560px',
        }}
      >
        <div
          style={{
            background: '#fff',
            border: '1px solid #E7E7EA',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '14px',
              borderBottom: '1px solid #F1F1F3',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontWeight: '600' }}>Queue</span>
            <span
              style={{
                fontSize: '12px',
                fontWeight: '600',
                background: '#FDEBE3',
                color: '#C2410C',
                padding: '3px 9px',
                borderRadius: '999px',
              }}
            >
              {t($.rvCount)}
            </span>
          </div>
          <div
            style={{
              flex: '1',
              overflow: 'auto',
              padding: '6px',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            {each($.rvList, (r, i17) => (
              <Fragment key={i17}>
                <button
                  onClick={r?.onClick}
                  style={{
                    border: `1px solid ${r?.bd ?? ''}`,
                    background: r?.bg ?? '',
                    borderRadius: '10px',
                    padding: '10px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                  className="scp2"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '6px' }}>
                    <span style={{ fontWeight: '600' }}>{t(r?.cust)}</span>
                    <span style={{ fontSize: '11.5px', color: r?.wColor ?? '' }}>{t(r?.wait)}</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '12px',
                      color: '#52525B',
                    }}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={r?.catC}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={r?.catD}></path>
                    </svg>
                    {t(r?.store)}
                    {' · '}
                    {t(r?.source)}
                  </div>
                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: '500',
                        padding: '2px 7px',
                        borderRadius: '999px',
                        background: r?.cBg ?? '',
                        color: r?.cFg ?? '',
                      }}
                    >
                      {t(r?.conf)}
                    </span>
                    {r?.rx ? (
                      <>
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: '500',
                            padding: '2px 7px',
                            borderRadius: '999px',
                            background: '#EAF1FE',
                            color: '#1D4ED8',
                          }}
                        >
                          Rx check
                        </span>
                      </>
                    ) : null}
                  </div>
                </button>
              </Fragment>
            ))}
            {$.rvNone ? (
              <>
                <div style={{ padding: '40px 16px', textAlign: 'center', color: '#71717A' }}>
                  Queue is empty. New screenshot carts will appear here.
                </div>
              </>
            ) : null}
          </div>
          <div
            style={{
              padding: '10px 14px',
              borderTop: '1px solid #F1F1F3',
              fontSize: '11.5px',
              color: '#A1A1AA',
            }}
          >
            A approve · ↑↓ navigate
          </div>
        </div>
        {$.rvHas ? (
          <>
            <div
              style={{
                background: '#fff',
                border: '1px solid #E7E7EA',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '10px 14px',
                  borderBottom: '1px solid #F1F1F3',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span style={{ fontWeight: '600', flex: '1' }}>
                  {t($.rv?.imgText)}
                  {' · '}
                  {t($.rv?.source)}
                  {' screenshot'}
                </span>
                <button
                  onClick={$.rv?.zout}
                  style={{
                    width: '30px',
                    height: '30px',
                    border: '1px solid #E4E4E7',
                    borderRadius: '8px',
                    background: '#fff',
                    cursor: 'pointer',
                  }}
                >
                  −
                </button>
                <span style={{ fontSize: '12px', width: '42px', textAlign: 'center' }}>
                  {t($.rv?.zoomPct)}
                </span>
                <button
                  onClick={$.rv?.zin}
                  style={{
                    width: '30px',
                    height: '30px',
                    border: '1px solid #E4E4E7',
                    borderRadius: '8px',
                    background: '#fff',
                    cursor: 'pointer',
                  }}
                >
                  +
                </button>
                <button
                  onClick={$.rv?.zreset}
                  style={{
                    height: '30px',
                    padding: '0 10px',
                    border: '1px solid #E4E4E7',
                    borderRadius: '8px',
                    background: '#fff',
                    cursor: 'pointer',
                    fontSize: '12px',
                  }}
                >
                  Fit
                </button>
              </div>
              <div
                style={{
                  flex: '1',
                  overflow: 'auto',
                  background: '#F4F4F5',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'center',
                  padding: '24px',
                }}
              >
                <div
                  style={{
                    transform: $.rv?.zoom ?? '',
                    transformOrigin: 'top center',
                    transition: 'transform .2s',
                    width: '250px',
                    flex: 'none',
                    background: '#fff',
                    border: '7px solid #18181B',
                    borderRadius: '26px',
                    overflow: 'hidden',
                    position: 'relative',
                    minHeight: '440px',
                  }}
                >
                  <div
                    style={{
                      padding: '18px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                      filter: $.rv?.blur ?? '',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '12px',
                        color: '#71717A',
                      }}
                    >
                      <span>{t($.rv?.source)}</span>
                      <span>9:41</span>
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: '700' }}>Your cart</div>
                    <div style={{ fontSize: '12px', color: '#71717A' }}>{t($.rv?.store)}</div>
                    {each($.rv?.shot, (l, i18) => (
                      <Fragment key={i18}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '8px',
                            fontSize: '12px',
                            padding: '8px 0',
                            borderBottom: '1px solid #F1F1F3',
                          }}
                        >
                          <span>{t(l?.n)}</span>
                          <span>{t(l?.p)}</span>
                        </div>
                      </Fragment>
                    ))}
                    {$.rv?.showTotal ? (
                      <>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontWeight: '700',
                            fontSize: '13px',
                            paddingTop: '6px',
                          }}
                        >
                          <span>Total</span>
                          <span>₦{t($.rv?.total)}</span>
                        </div>
                        <div
                          style={{
                            height: '36px',
                            borderRadius: '9px',
                            background: '#333',
                            color: '#fff',
                            fontSize: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          Checkout
                        </div>
                      </>
                    ) : null}
                  </div>
                  {$.rv?.cropped ? (
                    <>
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          right: '0',
                          bottom: '0',
                          height: '150px',
                          background: '#18181B',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '11px',
                          color: '#A1A1AA',
                        }}
                      >
                        cropped by customer
                      </div>
                    </>
                  ) : null}
                </div>
              </div>
              {$.rv?.multi ? (
                <>
                  <div
                    style={{
                      padding: '10px 14px',
                      borderTop: '1px solid #F1F1F3',
                      display: 'flex',
                      gap: '8px',
                    }}
                  >
                    {each($.rv?.thumbs, (item19, i19) => (
                      <Fragment key={i19}>
                        <button
                          onClick={item19?.onClick}
                          style={{
                            width: '44px',
                            height: '60px',
                            borderRadius: '8px',
                            border: `2px solid ${item19?.bd ?? ''}`,
                            background: '#F4F4F5',
                            cursor: 'pointer',
                            fontSize: '12px',
                            fontWeight: '600',
                          }}
                        >
                          {t(item19?.n)}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </>
              ) : null}
            </div>
            <div
              style={{
                background: '#fff',
                border: '1px solid #E7E7EA',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  flex: '1',
                  overflow: 'auto',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontWeight: '600', fontSize: '15px' }}>{t($.rv?.cust)}</div>
                    <div style={{ fontSize: '12px', color: '#71717A' }}>
                      {t($.rv?.phone)}
                      {' · '}
                      {t($.rv?.id)}
                    </div>
                  </div>
                  <span style={{ fontSize: '11.5px', color: '#71717A' }}>
                    {'Confidence '}
                    {t($.rv?.score)}%
                  </span>
                </div>
                <label
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '5px',
                    fontSize: '12px',
                    color: '#52525B',
                  }}
                >
                  Store
                  <input
                    value={$.rv?.storeVal ?? ''}
                    onChange={$.rv?.onStore}
                    style={{
                      height: '36px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      fontSize: '13px',
                      background: $.rv?.storeLow ?? '',
                      outline: 'none',
                    }}
                  />
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span style={{ fontSize: '12px', color: '#52525B' }}>
                    Items (name · variant · qty · price)
                  </span>
                  {each($.rv?.items, (it, i20) => (
                    <Fragment key={i20}>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'minmax(0,1.5fr) minmax(0,1fr) 44px 74px',
                          gap: '4px',
                        }}
                      >
                        <input
                          value={it?.name ?? ''}
                          onChange={it?.onName}
                          style={{
                            height: '32px',
                            border: `1px solid ${it?.bd ?? ''}`,
                            borderRadius: '7px',
                            padding: '0 8px',
                            fontSize: '12px',
                            background: it?.bg ?? '',
                            outline: 'none',
                            minWidth: '0',
                          }}
                        />
                        <input
                          value={it?.variant ?? ''}
                          onChange={it?.onVar}
                          placeholder="—"
                          style={{
                            height: '32px',
                            border: `1px solid ${it?.bd ?? ''}`,
                            borderRadius: '7px',
                            padding: '0 8px',
                            fontSize: '12px',
                            background: it?.bg ?? '',
                            outline: 'none',
                            minWidth: '0',
                          }}
                        />
                        <input
                          value={it?.qty ?? ''}
                          onChange={it?.onQty}
                          style={{
                            height: '32px',
                            border: `1px solid ${it?.bd ?? ''}`,
                            borderRadius: '7px',
                            padding: '0 6px',
                            fontSize: '12px',
                            background: it?.bg ?? '',
                            outline: 'none',
                            minWidth: '0',
                            textAlign: 'center',
                          }}
                        />
                        <input
                          value={it?.price ?? ''}
                          onChange={it?.onPrice}
                          style={{
                            height: '32px',
                            border: `1px solid ${it?.bd ?? ''}`,
                            borderRadius: '7px',
                            padding: '0 6px',
                            fontSize: '12px',
                            background: it?.bg ?? '',
                            outline: 'none',
                            minWidth: '0',
                            textAlign: 'right',
                          }}
                        />
                      </div>
                    </Fragment>
                  ))}
                  <span style={{ fontSize: '11px', color: '#92400E' }}>
                    Amber fields were read with low confidence.
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '8px' }}>
                  <label
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '5px',
                      fontSize: '12px',
                      color: '#52525B',
                    }}
                  >
                    Platform total (₦)
                    <input
                      value={$.rv?.total ?? ''}
                      onChange={$.rv?.onTotal}
                      style={{
                        height: '36px',
                        border: '1px solid #E4E4E7',
                        borderRadius: '8px',
                        padding: '0 10px',
                        fontSize: '13px',
                        background: $.rv?.totalLow ?? '',
                        outline: 'none',
                      }}
                    />
                  </label>
                  <label
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '5px',
                      fontSize: '12px',
                      color: '#52525B',
                    }}
                  >
                    Delivery address
                    <input
                      value={$.rv?.address ?? ''}
                      onChange={$.rv?.onAddr}
                      style={{
                        height: '36px',
                        border: '1px solid #E4E4E7',
                        borderRadius: '8px',
                        padding: '0 10px',
                        fontSize: '13px',
                        background: $.rv?.addrLow ?? '',
                        outline: 'none',
                      }}
                    />
                  </label>
                </div>
                {$.rv?.isRx ? (
                  <>
                    <div
                      style={{
                        border: '1px solid #CFE0FD',
                        background: '#F5F9FF',
                        borderRadius: '10px',
                        padding: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                      }}
                    >
                      <span style={{ fontWeight: '600', color: '#1D4ED8' }}>
                        Pharmacy · prescription check
                      </span>
                      {$.rv?.rxAttached ? (
                        <>
                          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <div
                              style={{
                                width: '70px',
                                height: '88px',
                                borderRadius: '6px',
                                background: '#fff',
                                border: '1px solid #E4E4E7',
                                padding: '8px',
                                boxSizing: 'border-box',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '4px',
                                flex: 'none',
                              }}
                            >
                              <span style={{ fontSize: '10px', fontWeight: '700', color: '#1D4ED8' }}>
                                Rx
                              </span>
                              <span
                                style={{ height: '3px', background: '#E4E4E7', borderRadius: '2px' }}
                              ></span>
                              <span
                                style={{
                                  height: '3px',
                                  width: '70%',
                                  background: '#E4E4E7',
                                  borderRadius: '2px',
                                }}
                              ></span>
                              <span
                                style={{
                                  height: '3px',
                                  width: '85%',
                                  background: '#E4E4E7',
                                  borderRadius: '2px',
                                }}
                              ></span>
                              <span
                                style={{
                                  marginTop: 'auto',
                                  height: '3px',
                                  width: '50%',
                                  background: '#A1A1AA',
                                  borderRadius: '2px',
                                }}
                              ></span>
                            </div>
                            <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                              <span style={{ fontSize: '12px', color: '#52525B' }}>
                                Dr. A. Bakare · Lagos Island General · dated 14 Oct
                              </span>
                              <button
                                onClick={$.rv?.rxV?.onClick}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '8px',
                                  border: 'none',
                                  background: 'none',
                                  cursor: 'pointer',
                                  padding: '0',
                                  fontSize: '12.5px',
                                }}
                              >
                                <span
                                  style={{
                                    width: '38px',
                                    height: '22px',
                                    borderRadius: '999px',
                                    background: $.rv?.rxV?.track ?? '',
                                    position: 'relative',
                                    flex: 'none',
                                    transition: 'background .2s',
                                  }}
                                >
                                  <span
                                    style={{
                                      position: 'absolute',
                                      top: '3px',
                                      left: `${$.rv?.rxV?.knob ?? ''}px`,
                                      width: '16px',
                                      height: '16px',
                                      borderRadius: '50%',
                                      background: '#fff',
                                      transition: 'left .2s',
                                    }}
                                  ></span>
                                </span>
                                Prescription verified
                              </button>
                            </div>
                          </div>
                        </>
                      ) : null}
                      {$.rv?.rxMissing ? (
                        <>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '8px',
                            }}
                          >
                            <span style={{ fontSize: '12.5px', color: '#B91C1C' }}>
                              No prescription attached
                            </span>
                            <button
                              onClick={$.rv?.reqRx}
                              style={{
                                height: '32px',
                                padding: '0 12px',
                                borderRadius: '8px',
                                border: '1px solid #CFE0FD',
                                background: '#fff',
                                color: '#1D4ED8',
                                fontSize: '12px',
                                fontWeight: '500',
                                cursor: 'pointer',
                              }}
                            >
                              Request prescription
                            </button>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                <div
                  style={{
                    background: '#FAFAFA',
                    borderRadius: '10px',
                    padding: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Quote preview</span>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#71717A' }}>
                    <span>Platform price</span>
                    <span style={{ textDecoration: 'line-through' }}>{t($.rv?.platform)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Our price</span>
                    <span style={{ fontWeight: '600', color: '#C2410C' }}>{t($.rv?.ours)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#15803D' }}>
                    <span>Customer saves</span>
                    <span>{t($.rv?.save)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#71717A' }}>
                    <span>Our margin</span>
                    <span>{t($.rv?.margin)}</span>
                  </div>
                </div>
              </div>
              <div
                style={{
                  padding: '12px 16px',
                  borderTop: '1px solid #F1F1F3',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <button
                  onClick={$.rv?.approve}
                  style={{
                    height: '42px',
                    border: 'none',
                    borderRadius: '10px',
                    background: $.rv?.apBg ?? '',
                    color: '#fff',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  {'Approve & send quote'}
                </button>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={$.rv?.request}
                    style={{
                      flex: '1',
                      height: '38px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '10px',
                      background: '#fff',
                      fontSize: '12.5px',
                      fontWeight: '500',
                      cursor: 'pointer',
                    }}
                  >
                    Request clearer screenshot
                  </button>
                  <button
                    onClick={$.rv?.reject}
                    style={{
                      height: '38px',
                      padding: '0 16px',
                      border: '1px solid #F8CACA',
                      borderRadius: '10px',
                      background: '#fff',
                      color: '#B91C1C',
                      fontSize: '12.5px',
                      fontWeight: '500',
                      cursor: 'pointer',
                    }}
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </>
  );
}
