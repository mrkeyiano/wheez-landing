import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Item issue
export default function ItemIssue({ $ }) {
  return (
    <div
      data-screen-label="Item issue"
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
        <span style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '18px', fontWeight: '800' }}>Something's missing</span>
          <span style={{ fontSize: '12.5px', color: '#8A8784' }}>
            #{t($.is?.id)}
            {' · '}
            {t($.is?.stepText)}
          </span>
        </span>
      </div>
      {$.is?.pick ? (
        <>
          <div
            style={{
              flex: '1',
              overflow: 'auto',
              padding: '4px 18px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <span style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-.01em' }}>
              Tick what's unavailable
            </span>
            {each($.is?.rows, (r, i16) => (
              <Fragment key={i16}>
                <div
                  style={{
                    border: `2px solid ${r?.bd ?? ''}`,
                    borderRadius: '16px',
                    padding: '12px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <button
                    onClick={r?.toggle}
                    style={{
                      border: 'none',
                      background: 'none',
                      padding: '0',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      textAlign: 'left',
                    }}
                  >
                    <span
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '8px',
                        border: `2px solid ${r?.boxBd ?? ''}`,
                        background: r?.boxBg ?? '',
                        boxSizing: 'border-box',
                        flex: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                      </svg>
                    </span>
                    <span style={{ flex: '1', fontSize: '17px', fontWeight: '600' }}>
                      {t(r?.q)}
                      {'× '}
                      {t(r?.n)}
                    </span>
                  </button>
                  {r?.multi ? (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          paddingLeft: '40px',
                        }}
                      >
                        <span style={{ fontSize: '14px', fontWeight: '600', color: '#7A4B00' }}>
                          {t(r?.missText)}
                        </span>
                        <span style={{ display: 'flex', gap: '8px' }}>
                          <button
                            onClick={r?.dec}
                            style={{
                              width: '40px',
                              height: '40px',
                              borderRadius: '12px',
                              border: '1.5px solid #E6E3DF',
                              background: '#fff',
                              fontSize: '20px',
                              cursor: 'pointer',
                            }}
                          >
                            −
                          </button>
                          <button
                            onClick={r?.inc}
                            style={{
                              width: '40px',
                              height: '40px',
                              borderRadius: '12px',
                              border: '1.5px solid #E6E3DF',
                              background: '#fff',
                              fontSize: '20px',
                              cursor: 'pointer',
                            }}
                          >
                            +
                          </button>
                        </span>
                      </div>
                    </>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </div>
          <div style={{ padding: '12px 18px 28px' }}>
            <button
              onClick={$.is?.next}
              style={{
                width: '100%',
                height: '58px',
                border: 'none',
                borderRadius: '14px',
                background: $.is?.nextBg ?? '',
                color: '#fff',
                fontSize: '18px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              Next: offer replacements
            </button>
          </div>
        </>
      ) : null}
      {$.is?.offer ? (
        <>
          <div
            style={{
              flex: '1',
              overflow: 'auto',
              padding: '4px 18px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <span style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-.01em' }}>
              What can you offer instead?
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#5C5955' }}>
                Your saved items · wheez price
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {each($.is?.quick, (q, i17) => (
                  <Fragment key={i17}>
                    <button
                      onClick={q?.toggle}
                      style={{
                        height: '44px',
                        padding: '0 14px',
                        borderRadius: '12px',
                        border: `2px solid ${q?.bd ?? ''}`,
                        background: q?.bg ?? '',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '14.5px',
                        fontWeight: '600',
                      }}
                    >
                      {t(q?.label)}
                      <span style={{ fontSize: '13px', color: '#8A8784', fontWeight: '500' }}>
                        {t(q?.wp)}
                      </span>
                    </button>
                  </Fragment>
                ))}
              </div>
            </div>
            <div
              style={{
                background: '#F7F6F3',
                borderRadius: '16px',
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#5C5955' }}>
                Or add a new item
              </span>
              <input
                value={$.is?.offName ?? ''}
                onChange={$.is?.onOffName}
                placeholder="Item name, e.g. Gizzard"
                style={{
                  height: '50px',
                  borderRadius: '12px',
                  border: '1.5px solid #E6E3DF',
                  padding: '0 14px',
                  fontSize: '15px',
                  outline: 'none',
                  background: '#fff',
                }}
              />
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  value={$.is?.offPrice ?? ''}
                  onChange={$.is?.onOffPrice}
                  inputMode="numeric"
                  placeholder="Price on delivery app (₦)"
                  style={{
                    flex: '1',
                    minWidth: '0',
                    height: '50px',
                    borderRadius: '12px',
                    border: '1.5px solid #E6E3DF',
                    padding: '0 14px',
                    fontSize: '15px',
                    outline: 'none',
                    background: '#fff',
                  }}
                />
                <button
                  onClick={$.is?.addOffer}
                  style={{
                    height: '50px',
                    padding: '0 18px',
                    border: 'none',
                    borderRadius: '12px',
                    background: '#1E1E1E',
                    color: '#fff',
                    fontSize: '15px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  Add
                </button>
              </div>
              {$.is?.hasPreview ? (
                <>
                  <span style={{ fontSize: '13.5px', fontWeight: '600', color: '#1F7A45' }}>
                    {t($.is?.preview)}
                  </span>
                </>
              ) : null}
            </div>
            {$.is?.hasOffers ? (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#5C5955' }}>
                    You're offering
                  </span>
                  {each($.is?.offers, (f, i18) => (
                    <Fragment key={i18}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          background: '#FFF1EB',
                          borderRadius: '12px',
                          padding: '10px 12px',
                        }}
                      >
                        <span style={{ flex: '1', fontSize: '15px', fontWeight: '600' }}>{t(f?.n)}</span>
                        <span style={{ fontSize: '14.5px', fontWeight: '700' }}>{t(f?.wp)}</span>
                        <button
                          onClick={f?.remove}
                          aria-label="Remove"
                          style={{
                            width: '30px',
                            height: '30px',
                            border: 'none',
                            background: 'none',
                            cursor: 'pointer',
                            fontSize: '18px',
                          }}
                        >
                          ×
                        </button>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </>
            ) : null}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#5C5955' }}>
                Message to customer (optional)
              </span>
              <textarea
                value={$.is?.msg ?? ''}
                onChange={$.is?.onMsg}
                rows="3"
                style={{
                  borderRadius: '12px',
                  border: '1.5px solid #E6E3DF',
                  padding: '12px 14px',
                  fontSize: '15px',
                  outline: 'none',
                  resize: 'none',
                  lineHeight: '1.4',
                }}
              ></textarea>
            </div>
          </div>
          <div style={{ padding: '12px 18px 28px' }}>
            <button
              onClick={$.is?.send}
              style={{
                width: '100%',
                height: '58px',
                border: 'none',
                borderRadius: '14px',
                background: $.is?.sendBg ?? '',
                color: '#fff',
                fontSize: '18px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              Send to customer
            </button>
          </div>
        </>
      ) : null}
      {$.is?.wait ? (
        <>
          <div
            style={{
              flex: '1',
              overflow: 'auto',
              padding: '4px 18px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              background: '#FAF9F7',
            }}
          >
            <div
              style={{
                background: $.is?.timerBg ?? '',
                borderRadius: '16px',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  border: '3px solid rgba(0,0,0,.12)',
                  borderTopColor: '#1E1E1E',
                  animation: 'vSpin 1s linear infinite',
                  flex: 'none',
                }}
              ></div>
              <span style={{ flex: '1', fontSize: '16px', fontWeight: '700' }}>Waiting for customer…</span>
              <span style={{ fontSize: '22px', fontWeight: '800' }}>{t($.is?.timer)}</span>
            </div>
            {each($.is?.chat, (m, i19) => (
              <Fragment key={i19}>
                <div style={{ display: 'flex', justifyContent: m?.justify ?? '' }}>
                  <div
                    style={{
                      maxWidth: '270px',
                      background: m?.bg ?? '',
                      color: m?.fg ?? '',
                      border: `1px solid ${m?.bd ?? ''}`,
                      borderRadius: m?.radius ?? '',
                      padding: '10px 14px',
                      fontSize: m?.size ?? '',
                      lineHeight: '1.45',
                    }}
                  >
                    {t(m?.text)}
                  </div>
                </div>
              </Fragment>
            ))}
            <span style={{ fontSize: '12px', color: '#A8A4A0', textAlign: 'center' }}>
              Messages go through wheez. No phone numbers are shared.
            </span>
          </div>
          <div
            style={{
              padding: '10px 18px 26px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              borderTop: '1px solid #EEEBE7',
            }}
          >
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                value={$.is?.chatText ?? ''}
                onChange={$.is?.onChat}
                placeholder="Message the customer"
                style={{
                  flex: '1',
                  height: '48px',
                  borderRadius: '999px',
                  border: '1.5px solid #E6E3DF',
                  padding: '0 16px',
                  fontSize: '15px',
                  outline: 'none',
                }}
              />
              <button
                onClick={$.is?.sendChat}
                style={{
                  height: '48px',
                  padding: '0 18px',
                  border: 'none',
                  borderRadius: '999px',
                  background: '#1E1E1E',
                  color: '#fff',
                  fontSize: '15px',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                Send
              </button>
            </div>
            <button
              disabled={true}
              style={{
                height: '54px',
                border: 'none',
                borderRadius: '14px',
                background: '#E6E3DF',
                color: '#8A8784',
                fontSize: '16px',
                fontWeight: '700',
              }}
            >
              Start preparing
            </button>
            <span style={{ fontSize: '12.5px', color: '#8A8784', textAlign: 'center' }}>
              You can start once the customer replies.
            </span>
          </div>
        </>
      ) : null}
      {$.is?.done ? (
        <>
          <div
            style={{
              flex: '1',
              overflow: 'auto',
              padding: '4px 18px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div
              style={{
                background: $.is?.oBg ?? '',
                color: $.is?.oFg ?? '',
                borderRadius: '18px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                animation: 'vFade .3s',
              }}
            >
              <span style={{ fontSize: '21px', lineHeight: '1.2', fontWeight: '800' }}>
                {t($.is?.oTitle)}
              </span>
              <span style={{ fontSize: '14px' }}>{t($.is?.oSub)}</span>
            </div>
            {$.is?.notCancelled ? (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {each($.is?.doneRows, (r, i20) => (
                    <Fragment key={i20}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '10px 12px',
                          borderRadius: '12px',
                          background: r?.bg ?? '',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '16px',
                            fontWeight: '700',
                            minWidth: '30px',
                            textDecoration: r?.strike ?? '',
                          }}
                        >
                          {t(r?.q)}×
                        </span>
                        <span
                          style={{
                            flex: '1',
                            fontSize: '16px',
                            fontWeight: '600',
                            textDecoration: r?.strike ?? '',
                          }}
                        >
                          {t(r?.n)}
                        </span>
                        {r?.hasTag ? (
                          <>
                            <span style={{ fontSize: '12px', fontWeight: '800', color: r?.tagFg ?? '' }}>
                              {t(r?.tag)}
                            </span>
                          </>
                        ) : null}
                      </div>
                    </Fragment>
                  ))}
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    background: '#F7F6F3',
                    borderRadius: '14px',
                    padding: '12px 14px',
                  }}
                >
                  <span style={{ fontSize: '15px', fontWeight: '600' }}>You'll receive</span>
                  <span style={{ fontSize: '18px', fontWeight: '800' }}>{t($.is?.doneRecv)}</span>
                </div>
              </>
            ) : null}
          </div>
          <div style={{ padding: '12px 18px 28px' }}>
            {$.is?.notCancelled ? (
              <>
                <button
                  onClick={$.is?.startPrep}
                  style={{
                    width: '100%',
                    height: '60px',
                    border: 'none',
                    borderRadius: '14px',
                    background: '#2F9E5B',
                    color: '#fff',
                    fontSize: '19px',
                    fontWeight: '800',
                    cursor: 'pointer',
                  }}
                >
                  Start preparing
                </button>
              </>
            ) : null}
            {$.is?.cancelled ? (
              <>
                <button
                  onClick={$.is?.backOrders}
                  style={{
                    width: '100%',
                    height: '58px',
                    border: 'none',
                    borderRadius: '14px',
                    background: '#1E1E1E',
                    color: '#fff',
                    fontSize: '17px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  Back to orders
                </button>
              </>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}
