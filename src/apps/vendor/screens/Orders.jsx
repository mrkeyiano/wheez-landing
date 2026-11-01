import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: 02 Orders
export default function Orders({ $ }) {
  return (
    <div
      data-screen-label="02 Orders"
      style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingBottom: '16px' }}
    >
      <div style={{ padding: '12px 16px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            background: '#F2622E',
            color: '#fff',
            fontWeight: '800',
            fontSize: '21px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 'none',
          }}
        >
          {t($.storeInit)}
        </div>
        <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '17px', fontWeight: '800', lineHeight: '1.2' }}>{t($.storeName)}</span>
          <span style={{ fontSize: '13px', color: '#7D6B60' }}>{t($.whoLine)}</span>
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
            width="24"
            height="24"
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
        <button
          onClick={$.openInbox}
          aria-label="Notifications"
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
            position: 'relative',
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
          </svg>
          {$.hasUnread ? (
            <>
              <span
                style={{
                  position: 'absolute',
                  top: '8px',
                  right: '8px',
                  minWidth: '20px',
                  height: '20px',
                  borderRadius: '10px',
                  background: '#C62E22',
                  color: '#fff',
                  fontSize: '11px',
                  fontWeight: '800',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 5px',
                  boxSizing: 'border-box',
                }}
              >
                {t($.unread)}
              </span>
            </>
          ) : null}
        </button>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: $.topTpl ?? '',
          gap: '12px',
          padding: '0 16px',
          alignItems: 'start',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
              gap: '5px',
              background: '#F4EDE7',
              padding: '5px',
              borderRadius: '18px',
            }}
          >
            {each($.statusOpts, (o, i3) => (
              <Fragment key={i3}>
                <button
                  onClick={o?.on}
                  style={{
                    height: '56px',
                    border: 'none',
                    borderRadius: '14px',
                    background: o?.bg ?? '',
                    color: o?.fg ?? '',
                    fontSize: '15px',
                    fontWeight: '800',
                    letterSpacing: '.05em',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '7px',
                    transition: 'background .2s',
                  }}
                >
                  <span
                    style={{ width: '9px', height: '9px', borderRadius: '50%', background: o?.dot ?? '' }}
                  ></span>
                  {t(o?.label)}
                </button>
              </Fragment>
            ))}
          </div>
          {$.isBusy ? (
            <>
              <div
                style={{
                  background: '#FFF0D1',
                  color: '#7A4800',
                  borderRadius: '14px',
                  padding: '12px 14px',
                  fontSize: '14px',
                  fontWeight: '600',
                  lineHeight: '1.4',
                }}
              >
                We'll tell customers it may take longer (+15 min).
              </div>
            </>
          ) : null}
          {$.isClosed ? (
            <>
              <div
                style={{
                  background: '#FDE5E2',
                  color: '#8E1F16',
                  borderRadius: '14px',
                  padding: '12px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <span style={{ fontSize: '14px', fontWeight: '700' }}>{t($.closedLine)}</span>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '6px' }}>
                  {each($.reopenOpts, (r, i4) => (
                    <Fragment key={i4}>
                      <button
                        onClick={r?.on}
                        style={{
                          height: '48px',
                          borderRadius: '12px',
                          border: `2px solid ${r?.bd ?? ''}`,
                          background: r?.bg ?? '',
                          color: '#8E1F16',
                          fontSize: '14px',
                          fontWeight: '700',
                          cursor: 'pointer',
                        }}
                      >
                        {t(r?.label)}
                      </button>
                    </Fragment>
                  ))}
                </div>
              </div>
            </>
          ) : null}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '8px' }}>
          <div
            style={{
              background: '#F6F1EC',
              borderRadius: '16px',
              padding: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
            }}
          >
            <span style={{ fontSize: '12px', fontWeight: '600', color: '#7D6B60', lineHeight: '1.25' }}>
              Orders today
            </span>
            <span style={{ fontSize: '24px', fontWeight: '800' }}>{t($.todayN)}</span>
          </div>
          <div
            style={{
              background: '#FFC72C',
              borderRadius: '16px',
              padding: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
            }}
          >
            <span style={{ fontSize: '12px', fontWeight: '600', color: '#3A2419', lineHeight: '1.25' }}>
              You'll receive today
            </span>
            <span style={{ fontSize: '20px', fontWeight: '800', lineHeight: '1.3' }}>{t($.todayEarn)}</span>
          </div>
          <div
            style={{
              background: '#F6F1EC',
              borderRadius: '16px',
              padding: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
            }}
          >
            <span style={{ fontSize: '12px', fontWeight: '600', color: '#7D6B60', lineHeight: '1.25' }}>
              Acceptance rate
            </span>
            <span style={{ fontSize: '24px', fontWeight: '800' }}>{t($.todayAcc)}</span>
          </div>
        </div>
      </div>
      {$.isPhone ? (
        <>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
              gap: '4px',
              margin: '0 16px',
              borderBottom: '2px solid #F2EBE5',
            }}
          >
            {each($.otabs, (item5, i5) => (
              <Fragment key={i5}>
                <button
                  onClick={item5?.on}
                  style={{
                    height: '56px',
                    border: 'none',
                    background: 'none',
                    borderBottom: `3px solid ${item5?.bd ?? ''}`,
                    marginBottom: '-2px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '2px',
                    cursor: 'pointer',
                    padding: '0',
                  }}
                >
                  <span
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '800',
                      letterSpacing: '.04em',
                      color: item5?.fg ?? '',
                    }}
                  >
                    {t(item5?.label)}
                  </span>
                  <span
                    style={{
                      minWidth: '24px',
                      height: '20px',
                      borderRadius: '10px',
                      background: item5?.cbg ?? '',
                      color: item5?.cfg ?? '',
                      fontSize: '12px',
                      fontWeight: '800',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0 6px',
                      boxSizing: 'border-box',
                    }}
                  >
                    {t(item5?.n)}
                  </span>
                </button>
              </Fragment>
            ))}
          </div>
        </>
      ) : null}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: $.colTpl ?? '',
          gap: '14px',
          padding: '0 16px',
          alignItems: 'start',
        }}
      >
        {each($.cols, (col, i6) => (
          <Fragment key={i6}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                minWidth: '0',
                background: col?.bg ?? '',
                borderRadius: '20px',
                padding: col?.pad ?? '',
              }}
            >
              {col?.showHead ? (
                <>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontWeight: '800',
                      fontSize: '14px',
                      letterSpacing: '.06em',
                      padding: '2px 4px',
                    }}
                  >
                    {t(col?.label)}
                    <span
                      style={{
                        minWidth: '24px',
                        height: '22px',
                        borderRadius: '11px',
                        background: col?.cbg ?? '',
                        color: col?.cfg ?? '',
                        fontSize: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0 7px',
                        boxSizing: 'border-box',
                      }}
                    >
                      {t(col?.n)}
                    </span>
                  </div>
                </>
              ) : null}
              {each(col?.items, (o, i7) => (
                <Fragment key={i7}>
                  <button
                    onClick={o?.open}
                    style={{
                      textAlign: 'left',
                      width: '100%',
                      border: `2px solid ${o?.border ?? ''}`,
                      background: '#fff',
                      borderRadius: '20px',
                      padding: '14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      cursor: 'pointer',
                      boxSizing: 'border-box',
                      animation: 'vFade .3s',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '22px', fontWeight: '800', letterSpacing: '-.01em' }}>
                        {t(o?.id)}
                      </span>
                      {o?.rx ? (
                        <>
                          <span
                            style={{
                              background: '#C62E22',
                              color: '#fff',
                              fontSize: '12px',
                              fontWeight: '800',
                              borderRadius: '6px',
                              padding: '2px 7px',
                            }}
                          >
                            Rx
                          </span>
                        </>
                      ) : null}
                      <span
                        style={{
                          marginLeft: 'auto',
                          fontSize: '13px',
                          color: '#7D6B60',
                          fontWeight: '600',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {t(o?.ago)}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          background: o?.chipBg ?? '',
                          color: o?.chipFg ?? '',
                          fontSize: '13px',
                          fontWeight: '800',
                          borderRadius: '999px',
                          padding: '4px 10px',
                        }}
                      >
                        {t(o?.chip)}
                      </span>
                      <span style={{ fontSize: '14px', color: '#7D6B60' }}>{t(o?.meta)}</span>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span style={{ fontSize: '15px', fontWeight: '700' }}>{t(o?.recvLine)}</span>
                      <span style={{ fontSize: '15px', fontWeight: '800', color: o?.timerFg ?? '' }}>
                        {t(o?.timer)}
                      </span>
                    </div>
                    {o?.hasStep ? (
                      <>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '13px',
                            fontWeight: '700',
                            color: o?.stepFg ?? '',
                            background: o?.stepBg ?? '',
                            borderRadius: '10px',
                            padding: '8px 10px',
                          }}
                        >
                          <span
                            style={{
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                              background: o?.stepFg ?? '',
                              flex: 'none',
                            }}
                          ></span>
                          {t(o?.step)}
                        </div>
                      </>
                    ) : null}
                  </button>
                </Fragment>
              ))}
              {col?.empty ? (
                <>
                  <div
                    style={{
                      border: '2px dashed #E6DCD3',
                      borderRadius: '20px',
                      padding: '28px 16px',
                      textAlign: 'center',
                      fontSize: '14px',
                      lineHeight: '1.45',
                      color: '#7D6B60',
                    }}
                  >
                    {t(col?.emptyTxt)}
                  </div>
                </>
              ) : null}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
