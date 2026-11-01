import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';
import Preparing from './Preparing';
import Handover from './Handover';
import Rider from './Rider';

// Screen: 05 Preparing / 06 Order tracking
export default function OrderDetail({ $ }) {
  return (
    <div
      data-screen-label={$.d?.label ?? ''}
      style={{
        position: 'absolute',
        top: '30px',
        left: '0',
        right: '0',
        bottom: '0',
        zIndex: '25',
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
        }}
      >
        <button
          onClick={$.closeView}
          aria-label="Back"
          style={{
            width: '56px',
            height: '56px',
            border: 'none',
            borderRadius: '16px',
            background: '#F6F1EC',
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
        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', minWidth: '0', gap: '2px' }}>
          <span style={{ fontSize: '22px', fontWeight: '800', lineHeight: '1.1', whiteSpace: 'nowrap' }}>
            {t($.d?.id)}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <span
              style={{
                background: $.d?.chipBg ?? '',
                color: $.d?.chipFg ?? '',
                fontSize: '12px',
                fontWeight: '800',
                borderRadius: '999px',
                padding: '3px 9px',
                whiteSpace: 'nowrap',
              }}
            >
              {t($.d?.chip)}
            </span>
            <span style={{ fontSize: '13px', color: '#7D6B60' }}>{t($.d?.sub)}</span>
          </span>
        </div>
        <button
          onClick={$.openSupport}
          aria-label="Chat with Wheez support"
          style={{
            width: '56px',
            height: '56px',
            border: 'none',
            borderRadius: '16px',
            background: '#F6F1EC',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 'none',
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </button>
      </div>
      <div style={{ flex: '1', overflowY: 'auto', minHeight: '0' }}>
        <div
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            padding: '14px 16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          {$.d?.wzCancel ? (
            <>
              <div
                style={{
                  background: '#C62E22',
                  color: '#fff',
                  borderRadius: '18px',
                  padding: '16px',
                  fontSize: '16px',
                  fontWeight: '800',
                  lineHeight: '1.4',
                }}
              >
                Stop preparing. Wheez support will contact you about food already made.
              </div>
            </>
          ) : null}
          {$.d?.closedOut ? (
            <>
              <div
                style={{
                  background: '#FDE5E2',
                  color: '#8E1F16',
                  borderRadius: '18px',
                  padding: '16px',
                  fontSize: '15px',
                  fontWeight: '700',
                  lineHeight: '1.45',
                }}
              >
                {t($.d?.closedTxt)}
              </div>
            </>
          ) : null}
          {$.d?.isPrep ? (
            <>
              <Preparing $={$} />
            </>
          ) : null}
          {$.d?.showItems ? (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span
                  style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#7D6B60' }}
                >
                  {t($.d?.itemsHead)}
                </span>
                {each($.d?.items, (it, i18) => (
                  <Fragment key={i18}>
                    <button
                      onClick={it?.toggle}
                      style={{
                        minHeight: '64px',
                        border: `2px solid ${it?.bd ?? ''}`,
                        borderRadius: '16px',
                        background: it?.bg ?? '',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '10px 14px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        width: '100%',
                        boxSizing: 'border-box',
                      }}
                    >
                      {it?.tick ? (
                        <>
                          <span
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '10px',
                              border: `2.5px solid ${it?.boxBd ?? ''}`,
                              background: it?.boxBg ?? '',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flex: 'none',
                              boxSizing: 'border-box',
                            }}
                          >
                            {it?.packed ? (
                              <>
                                <svg
                                  width="20"
                                  height="20"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#fff"
                                  strokeWidth="3.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M5 12l5 5 9-10"></path>
                                </svg>
                              </>
                            ) : null}
                          </span>
                        </>
                      ) : null}
                      <span
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '3px',
                          flex: '1',
                          minWidth: '0',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '19px',
                            fontWeight: '800',
                            lineHeight: '1.25',
                            textDecoration: it?.strike ?? '',
                          }}
                        >
                          {t(it?.label)}
                        </span>
                        {it?.hasAdd ? (
                          <>
                            <span style={{ fontSize: '14px', color: '#7D6B60' }}>{t(it?.add)}</span>
                          </>
                        ) : null}
                        {it?.hasNote ? (
                          <>
                            <span
                              style={{
                                alignSelf: 'flex-start',
                                background: '#FFE58A',
                                borderRadius: '8px',
                                padding: '3px 8px',
                                fontSize: '15px',
                                fontWeight: '800',
                              }}
                            >
                              Note: {t(it?.note)}
                            </span>
                          </>
                        ) : null}
                      </span>
                      {it?.hasPrice ? (
                        <>
                          <span style={{ fontSize: '15px', fontWeight: '700', color: '#7D6B60' }}>
                            {t(it?.price)}
                          </span>
                        </>
                      ) : null}
                    </button>
                  </Fragment>
                ))}
                {$.d?.hasChanges ? (
                  <>
                    <div
                      style={{
                        background: '#FFF0D1',
                        borderRadius: '14px',
                        padding: '10px 14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                      }}
                    >
                      <span style={{ fontSize: '13px', fontWeight: '800', color: '#7A4800' }}>
                        CHANGED AFTER CUSTOMER REPLY
                      </span>
                      {each($.d?.changes, (c, i19) => (
                        <Fragment key={i19}>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: '#7A4800' }}>
                            {t(c)}
                          </span>
                        </Fragment>
                      ))}
                    </div>
                  </>
                ) : null}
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
                  <span style={{ fontSize: '20px', fontWeight: '800' }}>{t($.d?.recv)}</span>
                </div>
              </div>
            </>
          ) : null}
          {$.d?.isPrep ? (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span
                  style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#7D6B60' }}
                >
                  PACKING CHECK
                </span>
                {each($.d?.checks, (c, i20) => (
                  <Fragment key={i20}>
                    <button
                      onClick={c?.toggle}
                      style={{
                        minHeight: '56px',
                        border: '2px solid #EDE3DB',
                        borderRadius: '14px',
                        background: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '0 14px',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '8px',
                          border: `2.5px solid ${c?.bd ?? ''}`,
                          background: c?.bg ?? '',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                          boxSizing: 'border-box',
                        }}
                      >
                        {c?.on ? (
                          <>
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#fff"
                              strokeWidth="3.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12l5 5 9-10"></path>
                            </svg>
                          </>
                        ) : null}
                      </span>
                      <span style={{ fontSize: '16px', fontWeight: '700' }}>{t(c?.label)}</span>
                    </button>
                  </Fragment>
                ))}
                <button
                  onClick={$.d?.togglePhoto}
                  style={{
                    minHeight: '56px',
                    border: `2px dashed ${$.d?.photoBd ?? ''}`,
                    borderRadius: '14px',
                    background: $.d?.photoBg ?? '',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '0 14px',
                    cursor: 'pointer',
                    fontSize: '15px',
                    fontWeight: '700',
                  }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 8h3l2-3h6l2 3h3v11H4zM15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z"></path>
                  </svg>
                  {t($.d?.photoLabel)}
                </button>
              </div>
            </>
          ) : null}
          {$.d?.waitRider ? (
            <>
              <div
                style={{
                  background: '#E2F5E8',
                  color: '#0F5A2A',
                  borderRadius: '18px',
                  padding: '16px',
                  fontSize: '16px',
                  fontWeight: '800',
                  lineHeight: '1.4',
                }}
              >
                Order ready. Keep it sealed for the rider.
              </div>
            </>
          ) : null}
          {$.d?.canHand ? (
            <>
              <Handover $={$} />
            </>
          ) : null}
          {$.d?.hasRider ? (
            <>
              <Rider $={$} />
            </>
          ) : null}
          {$.d?.isPrep ? (
            <>
              <button
                onClick={$.d?.markReady}
                style={{
                  height: '68px',
                  border: 'none',
                  borderRadius: '18px',
                  background: $.d?.readyBg ?? '',
                  color: '#fff',
                  fontSize: '20px',
                  fontWeight: '800',
                  letterSpacing: '.04em',
                  cursor: 'pointer',
                }}
              >
                ORDER READY
              </button>
              <span style={{ fontSize: '13px', color: '#7D6B60', textAlign: 'center', marginTop: '-6px' }}>
                {t($.d?.readyHint)}
              </span>
            </>
          ) : null}
          {$.d?.hasTimeline ? (
            <>
              <div
                style={{
                  background: '#F6F1EC',
                  borderRadius: '22px',
                  padding: '14px 16px',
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
                    paddingBottom: '6px',
                  }}
                >
                  ORDER STATUS
                </span>
                {each($.d?.timeline, (s, i22) => (
                  <Fragment key={i22}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'stretch' }}>
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          width: '22px',
                          flex: 'none',
                        }}
                      >
                        <span
                          style={{
                            width: '18px',
                            height: '18px',
                            borderRadius: '50%',
                            background: s?.bg ?? '',
                            border: `3px solid ${s?.bd ?? ''}`,
                            boxSizing: 'border-box',
                            marginTop: '4px',
                            flex: 'none',
                          }}
                        ></span>
                        <span
                          style={{ width: '2px', flex: '1', background: s?.line ?? '', minHeight: '14px' }}
                        ></span>
                      </div>
                      <span
                        style={{
                          fontSize: '15px',
                          fontWeight: s?.fw ?? '',
                          color: s?.fg ?? '',
                          paddingBottom: '12px',
                        }}
                      >
                        {t(s?.label)}
                      </span>
                    </div>
                  </Fragment>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
