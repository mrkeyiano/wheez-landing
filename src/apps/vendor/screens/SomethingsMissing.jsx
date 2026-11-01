import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: 04 Something's missing
export default function SomethingsMissing({ $ }) {
  return (
    <div
      data-screen-label={$.m?.label ?? ''}
      style={{
        position: 'absolute',
        top: '30px',
        left: '0',
        right: '0',
        bottom: '0',
        zIndex: '32',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        animation: 'vFade .2s',
      }}
    >
      <div
        style={{
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '8px 12px',
          borderBottom: '1px solid #F2EBE5',
          background: '#FFF0D1',
        }}
      >
        <button
          onClick={$.m?.back}
          aria-label="Back"
          style={{
            width: '56px',
            height: '56px',
            border: 'none',
            borderRadius: '16px',
            background: 'rgba(255,255,255,.7)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 'none',
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6"></path>
          </svg>
        </button>
        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', minWidth: '0' }}>
          <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#7A4800' }}>
            SOMETHING'S MISSING
          </span>
          <span style={{ fontSize: '22px', fontWeight: '800', lineHeight: '1.1' }}>
            {t($.m?.id)} · {t($.m?.name)}
          </span>
        </div>
      </div>
      <div style={{ flex: '1', overflowY: 'auto', minHeight: '0' }}>
        <div
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {$.m?.isPick ? (
            <>
              <span style={{ fontSize: '22px', fontWeight: '800', lineHeight: '1.2' }}>What's finished?</span>
              <span style={{ fontSize: '15px', color: '#7D6B60', marginTop: '-6px' }}>
                Set how many of each item you can't make.
              </span>
              {each($.m?.rows, (r, i26) => (
                <Fragment key={i26}>
                  <div
                    style={{
                      border: `2px solid ${r?.bd ?? ''}`,
                      background: r?.bg ?? '',
                      borderRadius: '16px',
                      padding: '12px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div style={{ flex: '1', display: 'flex', flexDirection: 'column', minWidth: '0' }}>
                      <span style={{ fontSize: '18px', fontWeight: '800' }}>{t(r?.label)}</span>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: r?.fg ?? '' }}>
                        {t(r?.status)}
                      </span>
                    </div>
                    <button
                      onClick={r?.dec}
                      aria-label="Less"
                      style={{
                        width: '52px',
                        height: '52px',
                        border: 'none',
                        borderRadius: '14px',
                        background: '#F4EDE7',
                        fontSize: '26px',
                        fontWeight: '800',
                        cursor: 'pointer',
                      }}
                    >
                      −
                    </button>
                    <span style={{ width: '28px', textAlign: 'center', fontSize: '20px', fontWeight: '800' }}>
                      {t(r?.m)}
                    </span>
                    <button
                      onClick={r?.inc}
                      aria-label="More"
                      style={{
                        width: '52px',
                        height: '52px',
                        border: 'none',
                        borderRadius: '14px',
                        background: '#F2A007',
                        fontSize: '26px',
                        fontWeight: '800',
                        cursor: 'pointer',
                      }}
                    >
                      +
                    </button>
                  </div>
                </Fragment>
              ))}
              <button
                onClick={$.m?.toSwap}
                style={{
                  height: '64px',
                  border: 'none',
                  borderRadius: '18px',
                  background: $.m?.nextBg ?? '',
                  color: '#fff',
                  fontSize: '18px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  marginTop: '6px',
                }}
              >
                Next
              </button>
            </>
          ) : null}
          {$.m?.isSwap ? (
            <>
              <span style={{ fontSize: '22px', fontWeight: '800', lineHeight: '1.2' }}>Offer a swap?</span>
              <span style={{ fontSize: '15px', color: '#7D6B60', marginTop: '-6px', lineHeight: '1.45' }}>
                {t($.m?.missLine)} Add up to 3 options at your walk-in price.
              </span>
              {each($.m?.swaps, (s, i27) => (
                <Fragment key={i27}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <input
                      value={s?.n ?? ''}
                      onChange={s?.onN}
                      placeholder="Item name"
                      style={{
                        flex: '1 1 0',
                        minWidth: '0',
                        height: '56px',
                        border: '2px solid #EDE3DB',
                        borderRadius: '14px',
                        padding: '0 12px',
                        outline: 'none',
                        boxSizing: 'border-box',
                        fontWeight: '600',
                      }}
                    />
                    <div
                      style={{
                        width: '120px',
                        flex: 'none',
                        height: '56px',
                        border: '2px solid #EDE3DB',
                        borderRadius: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        padding: '0 10px',
                        boxSizing: 'border-box',
                        gap: '4px',
                      }}
                    >
                      <span style={{ fontWeight: '800' }}>₦</span>
                      <input
                        value={s?.p ?? ''}
                        onChange={s?.onP}
                        inputMode="numeric"
                        placeholder="Price"
                        style={{
                          width: '100%',
                          minWidth: '0',
                          border: 'none',
                          outline: 'none',
                          fontWeight: '700',
                        }}
                      />
                    </div>
                    <button
                      onClick={s?.rm}
                      aria-label="Remove option"
                      style={{
                        width: '48px',
                        height: '56px',
                        border: 'none',
                        borderRadius: '14px',
                        background: '#F6F1EC',
                        fontSize: '22px',
                        cursor: 'pointer',
                        flex: 'none',
                      }}
                    >
                      ×
                    </button>
                  </div>
                </Fragment>
              ))}
              {$.m?.canAdd ? (
                <>
                  <button
                    onClick={$.m?.addSwap}
                    style={{
                      height: '52px',
                      border: '2px dashed #E0D3C8',
                      borderRadius: '14px',
                      background: '#fff',
                      fontSize: '15px',
                      fontWeight: '700',
                      cursor: 'pointer',
                    }}
                  >
                    + Add an option
                  </button>
                </>
              ) : null}
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: '800',
                  letterSpacing: '.06em',
                  color: '#7D6B60',
                  marginTop: '4px',
                }}
              >
                MESSAGE (OPTIONAL)
              </span>
              <textarea
                value={$.m?.msg ?? ''}
                onChange={$.m?.onMsg}
                rows={2}
                style={{
                  border: '2px solid #EDE3DB',
                  borderRadius: '14px',
                  padding: '12px',
                  resize: 'none',
                  outline: 'none',
                }}
              ></textarea>
              <button
                onClick={$.m?.send}
                style={{
                  height: '64px',
                  border: 'none',
                  borderRadius: '18px',
                  background: '#F2622E',
                  color: '#fff',
                  fontSize: '18px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  marginTop: '4px',
                }}
              >
                Send to customer
              </button>
              <button
                onClick={$.m?.noSwap}
                style={{
                  height: '56px',
                  border: '2px solid #EDE3DB',
                  borderRadius: '16px',
                  background: '#fff',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                No swap, just remove it
              </button>
            </>
          ) : null}
          {$.m?.isWait ? (
            <>
              <div
                style={{
                  background: '#FFF0D1',
                  borderRadius: '20px',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <span style={{ fontSize: '18px', fontWeight: '800', lineHeight: '1.25' }}>
                  Waiting for the customer…
                </span>
                <span
                  style={{
                    fontSize: '34px',
                    fontWeight: '800',
                    fontVariantNumeric: 'tabular-nums',
                    color: '#9A5B00',
                  }}
                >
                  {t($.m?.left)}
                </span>
              </div>
              <div
                style={{
                  background: '#FAF6F2',
                  borderRadius: '20px',
                  padding: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  minHeight: '160px',
                }}
              >
                <span style={{ fontSize: '12px', color: '#8F8279', textAlign: 'center' }}>
                  Messages go through Wheez. Phone numbers stay private.
                </span>
                {each($.m?.chat, (c, i28) => (
                  <Fragment key={i28}>
                    <div
                      style={{
                        alignSelf: c?.align ?? '',
                        maxWidth: '84%',
                        background: c?.bg ?? '',
                        color: c?.fg ?? '',
                        borderRadius: '16px',
                        padding: '9px 13px',
                        fontSize: '15px',
                        lineHeight: '1.45',
                      }}
                    >
                      {t(c?.text)}
                    </div>
                  </Fragment>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  value={$.m?.chatText ?? ''}
                  onChange={$.m?.onChat}
                  placeholder="Message the customer"
                  style={{
                    flex: '1',
                    minWidth: '0',
                    height: '56px',
                    border: '2px solid #EDE3DB',
                    borderRadius: '16px',
                    padding: '0 14px',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
                <button
                  onClick={$.m?.sendChat}
                  style={{
                    height: '56px',
                    padding: '0 16px',
                    border: 'none',
                    borderRadius: '16px',
                    background: '#3A2419',
                    color: '#fff',
                    fontSize: '15px',
                    fontWeight: '800',
                    cursor: 'pointer',
                  }}
                >
                  Send
                </button>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: '#F4EDE7',
                  borderRadius: '14px',
                  padding: '12px 14px',
                  color: '#5E4C41',
                  fontSize: '14px',
                  fontWeight: '700',
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4"></path>
                </svg>
                Start preparing is locked until the customer answers.
              </div>
            </>
          ) : null}
          {$.m?.isOut ? (
            <>
              <div
                style={{
                  background: $.m?.outBg ?? '',
                  color: $.m?.outFg ?? '',
                  borderRadius: '20px',
                  padding: '16px',
                  fontSize: '18px',
                  fontWeight: '800',
                  lineHeight: '1.35',
                }}
              >
                {t($.m?.outTxt)}
              </div>
              {$.m?.outShowItems ? (
                <>
                  <span
                    style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#7D6B60' }}
                  >
                    UPDATED ORDER
                  </span>
                  {each($.m?.outItems, (it, i29) => (
                    <Fragment key={i29}>
                      <div
                        style={{
                          border: `2px solid ${it?.bd ?? ''}`,
                          background: it?.bg ?? '',
                          borderRadius: '14px',
                          padding: '12px 14px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '10px',
                          alignItems: 'center',
                        }}
                      >
                        <span style={{ fontSize: '17px', fontWeight: '800' }}>{t(it?.label)}</span>
                        <span style={{ fontSize: '13px', fontWeight: '800', color: '#7A4800' }}>
                          {t(it?.tag)}
                        </span>
                      </div>
                    </Fragment>
                  ))}
                  {each($.m?.changes, (c, i30) => (
                    <Fragment key={i30}>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: '#7A4800' }}>{t(c)}</span>
                    </Fragment>
                  ))}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: '#FFF4CC',
                      borderRadius: '14px',
                      padding: '12px 14px',
                    }}
                  >
                    <span style={{ fontSize: '15px', fontWeight: '700' }}>You'll receive</span>
                    <span style={{ fontSize: '20px', fontWeight: '800' }}>{t($.m?.recv)}</span>
                  </div>
                </>
              ) : null}
              <button
                onClick={$.m?.outGo}
                style={{
                  height: '64px',
                  border: 'none',
                  borderRadius: '18px',
                  background: $.m?.outBtnBg ?? '',
                  color: '#fff',
                  fontSize: '18px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  marginTop: '4px',
                }}
              >
                {t($.m?.outBtn)}
              </button>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
