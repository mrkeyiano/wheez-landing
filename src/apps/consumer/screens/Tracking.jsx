import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Tracking
export default function Tracking({ $ }) {
  return (
    <div
      data-screen-label="Tracking"
      style={{
        position: 'absolute',
        inset: '0',
        display: 'flex',
        flexDirection: 'column',
        background: '#fff',
        boxSizing: 'border-box',
        animation: $.anim ?? '',
      }}
    >
      {$.trk?.notDeclined ? (
        <>
          <div
            style={{
              height: '330px',
              flex: 'none',
              position: 'relative',
              background: '#EFEDEA',
              overflow: 'hidden',
              backgroundImage:
                'linear-gradient(#fff 3px,transparent 3px),linear-gradient(90deg,#fff 3px,transparent 3px)',
              backgroundSize: '68px 58px',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: '70px',
                top: '230px',
                width: '256px',
                borderTop: '4px solid #F2622E',
                borderRadius: '2px',
                transformOrigin: '0 0',
                transform: 'rotate(-20.56deg)',
              }}
            ></div>
            <div
              style={{
                position: 'absolute',
                left: '54px',
                top: '214px',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: '#fff',
                border: '2px solid #F2622E',
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#F2622E',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 4h2l2.2 11h11l2-8H6.2"></path>
                <circle cx="9" cy="19.5" r="1.3"></circle>
                <circle cx="17" cy="19.5" r="1.3"></circle>
              </svg>
            </div>
            <div
              style={{
                position: 'absolute',
                left: '30px',
                top: '254px',
                fontSize: '11px',
                fontWeight: '600',
                background: '#fff',
                padding: '4px 8px',
                borderRadius: '8px',
              }}
            >
              {t($.trk?.name)}
            </div>
            <div
              style={{
                position: 'absolute',
                left: '294px',
                top: '124px',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: '#fff',
                border: '2px solid #F2622E',
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#F2622E',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"></path>
              </svg>
            </div>
            <div
              style={{
                position: 'absolute',
                left: '290px',
                top: '164px',
                fontSize: '11px',
                fontWeight: '600',
                background: '#fff',
                padding: '4px 8px',
                borderRadius: '8px',
              }}
            >
              {t($.addr?.label)}
            </div>
            {$.trk?.riderVisible ? (
              <>
                <div
                  style={{
                    position: 'absolute',
                    left: `${$.trk?.riderLeft ?? ''}px`,
                    top: `${$.trk?.riderTop ?? ''}px`,
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: '#1E1E1E',
                    border: '4px solid #fff',
                    boxSizing: 'border-box',
                    boxShadow: '0 3px 10px rgba(0,0,0,.25)',
                    transition: 'left 3.6s linear,top 3.6s linear',
                    animation: 'wzFade .4s',
                  }}
                ></div>
              </>
            ) : null}
            <button
              onClick={$.back}
              style={{
                position: 'absolute',
                left: '16px',
                top: '58px',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: 'none',
                background: '#fff',
                boxShadow: '0 2px 10px rgba(0,0,0,.1)',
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
            <button
              onClick={$.getHelp}
              style={{
                position: 'absolute',
                right: '16px',
                top: '58px',
                height: '44px',
                padding: '0 18px',
                borderRadius: '999px',
                border: 'none',
                background: '#fff',
                boxShadow: '0 2px 10px rgba(0,0,0,.1)',
                cursor: 'pointer',
                fontSize: '15px',
                fontWeight: '500',
              }}
            >
              Help
            </button>
          </div>
          <div
            style={{
              flex: '1',
              overflow: 'auto',
              padding: '0 16px 20px',
              marginTop: '-56px',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div
              style={{
                background: $.trk?.cardBg ?? '',
                color: $.trk?.cardFg ?? '',
                borderRadius: '22px',
                padding: '18px 18px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                boxShadow: $.trk?.cardSh ?? '',
                transition: 'background .3s',
              }}
            >
              <div style={{ font: "500 12px/1 'Poppins',sans-serif", opacity: '.8' }}>#{t($.trk?.key)}</div>
              <div
                style={{ fontSize: '24px', lineHeight: '1.15', fontWeight: '600', letterSpacing: '-.01em' }}
              >
                {t($.trk?.title)}
              </div>
              <div style={{ fontSize: '14px', opacity: '.9' }}>{t($.trk?.sub)}</div>
              {$.trk?.pending ? (
                <>
                  <button
                    onClick={$.goIssue}
                    style={{
                      marginTop: '8px',
                      height: '48px',
                      border: 'none',
                      borderRadius: '12px',
                      background: '#1E1E1E',
                      color: '#fff',
                      fontSize: '16px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                    }}
                  >
                    Respond now
                    <span
                      style={{
                        height: '26px',
                        padding: '0 9px',
                        borderRadius: '999px',
                        background: '#F2622E',
                        display: 'flex',
                        alignItems: 'center',
                        fontSize: '13px',
                      }}
                    >
                      {t($.issueTimer)}
                    </span>
                  </button>
                </>
              ) : null}
            </div>
            {$.trk?.partial ? (
              <>
                <div
                  style={{
                    background: '#FFF1C7',
                    borderRadius: '16px',
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '5px',
                    animation: 'wzFade .3s',
                  }}
                >
                  <span style={{ fontSize: '15px', fontWeight: '600' }}>
                    2 items unavailable · partial refund
                  </span>
                  <span style={{ fontSize: '13.5px', lineHeight: '1.45', color: '#5C4A15' }}>
                    {t($.trk?.unavailableText)} {t($.trk?.refundFmt)}
                    {' is being sent back via Nova Pay.'}
                  </span>
                </div>
              </>
            ) : null}
            {$.trk?.riderVisible ? (
              <>
                <div
                  style={{
                    background: '#F7F6F3',
                    borderRadius: '18px',
                    padding: '14px',
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'center',
                    animation: 'wzFade .4s',
                  }}
                >
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      background: '#FFC83D',
                      flex: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '15px',
                      fontWeight: '700',
                    }}
                  >
                    {t($.trk?.riderInitials)}
                  </div>
                  <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '16px', fontWeight: '600' }}>{t($.trk?.riderName)}</span>
                    </div>
                    <div style={{ fontSize: '13px', color: '#8A8784' }}>
                      {t([$.trk?.riderVehicle, $.trk?.riderPlate].filter(Boolean).join(' · '))}
                    </div>
                  </div>
                  <button
                    onClick={$.callRider}
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      border: 'none',
                      background: '#F2622E',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"></path>
                    </svg>
                  </button>
                </div>
              </>
            ) : null}
            {$.trk?.stuck ? (
              <>
                <div
                  style={{
                    background: '#FFF1C7',
                    borderRadius: '16px',
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    animation: 'wzFade .3s',
                  }}
                >
                  <span style={{ fontSize: '15px', fontWeight: '600' }}>
                    Your rider is taking longer than usual. We're on it.
                  </span>
                  <span style={{ fontSize: '13.5px', lineHeight: '1.45', color: '#5C4A15' }}>
                    No rider has accepted yet. You can wait, or cancel and get your money back.
                  </span>
                  <button
                    onClick={$.refundNoRider}
                    style={{
                      height: '46px',
                      border: 'none',
                      borderRadius: '12px',
                      background: '#1E1E1E',
                      color: '#fff',
                      fontSize: '15px',
                      fontWeight: '600',
                      cursor: 'pointer',
                    }}
                  >
                    Get a refund instead
                  </button>
                </div>
              </>
            ) : null}
            {$.trk?.hasChange ? (
              <>
                <div
                  style={{
                    background: '#F7F6F3',
                    borderRadius: '16px',
                    padding: '12px 14px',
                    fontSize: '13.5px',
                    lineHeight: '1.45',
                    color: '#5C5955',
                  }}
                >
                  <b style={{ fontWeight: '600', color: '#1E1E1E' }}>Order updated.</b> {t($.trk?.changeText)}
                </div>
              </>
            ) : null}
            {$.trk?.hasRT ? (
              <>
                <div
                  style={{
                    background: '#F7F6F3',
                    borderRadius: '18px',
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    animation: 'wzFade .3s',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: '8px',
                    }}
                  >
                    <span style={{ fontSize: '15px', fontWeight: '600' }}>
                      {'Refund '}
                      {t($.trk?.rtAmt)}
                      {' via Nova Pay'}
                    </span>
                    <span style={{ fontSize: '12px', color: '#8A8784' }}>
                      {'Ref '}
                      {t($.trk?.rtRef)}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {each($.trk?.rtSteps, (r, i13) => (
                      <Fragment key={i13}>
                        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <div
                            style={{
                              height: '4px',
                              borderRadius: '2px',
                              background: r?.bar ?? '',
                              transition: 'background .4s',
                            }}
                          ></div>
                          <span style={{ fontSize: '12.5px', fontWeight: r?.w ?? '', color: r?.fg ?? '' }}>
                            {t(r?.label)}
                          </span>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
            {$.trk?.showCode ? (
              <>
                <div
                  style={{
                    background: '#1E1E1E',
                    color: '#fff',
                    borderRadius: '18px',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    animation: 'wzFade .4s',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '14px', fontWeight: '600' }}>Pickup code</span>
                    <span style={{ fontSize: '30px', fontWeight: '700', letterSpacing: '.18em' }}>{t($.trk?.code)}</span>
                  </div>
                  <span style={{ fontSize: '13.5px', lineHeight: '1.45', opacity: '.85' }}>
                    Give this code to the rider only when your order arrives.
                  </span>
                  <div
                    style={{
                      display: 'flex',
                      gap: '8px',
                      alignItems: 'center',
                      background: 'rgba(255,255,255,.1)',
                      borderRadius: '10px',
                      padding: '9px 11px',
                      fontSize: '12.5px',
                      lineHeight: '1.4',
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                      <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
                    </svg>
                    <span>Your bag is sealed. Don't accept it if the seal is broken.</span>
                  </div>
                </div>
              </>
            ) : null}
            {$.trk?.riderVisible ? (
              <>
                <button
                  onClick={$.reportRider}
                  style={{
                    border: 'none',
                    background: 'none',
                    padding: '0 4px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    color: '#8A8784',
                    textAlign: 'left',
                  }}
                >
                  {'Never pay riders extra. '}
                  <span style={{ color: '#D9452B', fontWeight: '600' }}>Report a rider</span>
                </button>
              </>
            ) : null}
            {$.trk?.delivered ? (
              <>
                <div
                  style={{
                    background: '#F7F6F3',
                    borderRadius: '18px',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    animation: 'wzFade .3s',
                  }}
                >
                  <span style={{ fontSize: '16px', fontWeight: '600' }}>How was your order?</span>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {each($.stars, (st, i14) => (
                      <Fragment key={i14}>
                        <button
                          onClick={st?.pick}
                          aria-label={st?.label}
                          style={{
                            border: 'none',
                            background: 'none',
                            padding: '2px',
                            cursor: 'pointer',
                            color: st?.color ?? '',
                            transition: 'transform .15s',
                          }}
                          className="scp9"
                        >
                          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                            <path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"></path>
                          </svg>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {each($.rtagList, (item15, i15) => (
                      <Fragment key={i15}>
                        <button
                          onClick={item15?.toggle}
                          style={{
                            height: '36px',
                            padding: '0 14px',
                            borderRadius: '999px',
                            border: `1.5px solid ${item15?.bd ?? ''}`,
                            background: item15?.bg ?? '',
                            fontSize: '13.5px',
                            fontWeight: '500',
                            cursor: 'pointer',
                          }}
                        >
                          {t(item15?.label)}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  {$.rateDone ? (
                    <>
                      <span style={{ fontSize: '13px', fontWeight: '600', color: '#2F7A50' }}>
                        Thanks, that helps the store and rider.
                      </span>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
            <div style={{ display: 'flex', flexDirection: 'column', padding: '4px 4px 0' }}>
              {each($.trk?.steps, (st, i16) => (
                <Fragment key={i16}>
                  <div style={{ display: 'flex', gap: '14px' }}>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        width: '20px',
                        flex: 'none',
                      }}
                    >
                      <div
                        style={{
                          width: `${st?.dot ?? ''}px`,
                          height: `${st?.dot ?? ''}px`,
                          marginTop: `${st?.dotTop ?? ''}px`,
                          borderRadius: '50%',
                          background: st?.dotBg ?? '',
                          border: `2px solid ${st?.dotBorder ?? ''}`,
                          boxSizing: 'border-box',
                          flex: 'none',
                          transition: 'all .3s',
                        }}
                      ></div>
                      <div
                        style={{
                          flex: '1',
                          width: '2px',
                          minHeight: '14px',
                          background: st?.line ?? '',
                          transition: 'background .3s',
                        }}
                      ></div>
                    </div>
                    <div
                      style={{
                        padding: '0 0 14px',
                        fontSize: '15px',
                        lineHeight: '1.3',
                        fontWeight: st?.weight ?? '',
                        color: st?.color ?? '',
                      }}
                    >
                      {t(st?.label)}
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
            <button
              onClick={$.openDetail}
              style={{
                border: 'none',
                background: '#F7F6F3',
                borderRadius: '16px',
                padding: '14px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
              }}
              className="scp8"
            >
              <span style={{ fontSize: '14px', color: '#5C5955' }}>
                {t($.trk?.itemsCount)}
                {' · '}
                {t($.trk?.total)}
              </span>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '14px',
                  fontWeight: '600',
                }}
              >
                View all details
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 6 6 6-6 6"></path>
                </svg>
              </span>
            </button>
          </div>
          {$.trk?.delivered ? (
            <>
              <div
                style={{ padding: '12px 20px 34px', display: 'flex', gap: '10px', animation: 'wzFade .3s' }}
              >
                <button
                  onClick={$.openReport}
                  style={{
                    flex: '1',
                    height: '56px',
                    border: '1.5px solid #E6E3DF',
                    borderRadius: '12px',
                    background: '#fff',
                    fontSize: '16px',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  Report a problem
                </button>
                <button
                  onClick={$.goHome}
                  style={{
                    flex: '1',
                    height: '56px',
                    border: 'none',
                    borderRadius: '12px',
                    background: '#1E1E1E',
                    color: '#fff',
                    fontSize: '16px',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  Done
                </button>
              </div>
            </>
          ) : null}
        </>
      ) : null}
      {$.trk?.declined ? (
        <>
          <div
            style={{
              flex: '1',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              padding: '50px 28px 0',
              textAlign: 'center',
              animation: 'wzFade .3s',
            }}
          >
            <div
              style={{
                width: '76px',
                height: '76px',
                borderRadius: '50%',
                background: '#FDE3D8',
                color: '#E0551F',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 11h16M6 11V9a6 6 0 0 1 12 0v2M5 15h14l-1.5 5h-11z"></path>
              </svg>
            </div>
            <div
              style={{
                fontSize: '26px',
                lineHeight: '1.2',
                fontWeight: '700',
                letterSpacing: '-.01em',
                textWrap: 'pretty',
              }}
            >
              {t($.trk?.declTitle)}
            </div>
            <div style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784' }}>{t($.trk?.declSub)}</div>
            <div
              style={{
                width: '100%',
                marginTop: '8px',
                background: '#5DAA7D',
                color: '#fff',
                borderRadius: '18px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                textAlign: 'left',
              }}
            >
              <span style={{ fontSize: '16px', lineHeight: '1.3', fontWeight: '600' }}>
                Your refund is being sent back via Nova Pay.
              </span>
              <span style={{ fontSize: '14px', lineHeight: '1.4', opacity: '.9' }}>
                {t($.trk?.refundFmt)}
                {' · Ref '}
                {t($.trk?.ref)}
                {' · within 30 minutes'}
              </span>
            </div>
          </div>
          <div style={{ padding: '0 20px 40px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <button
              onClick={$.goHome}
              style={{
                height: '56px',
                width: '100%',
                border: 'none',
                borderRadius: '12px',
                background: '#1E1E1E',
                color: '#fff',
                fontSize: '17px',
                fontWeight: '500',
                cursor: 'pointer',
              }}
            >
              Back to home
            </button>
            <button
              onClick={$.openDetail}
              style={{
                height: '48px',
                width: '100%',
                border: 'none',
                background: 'none',
                fontSize: '15px',
                fontWeight: '500',
                cursor: 'pointer',
              }}
            >
              Order details
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}
