import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Order detail
export default function OrderDetail({ $ }) {
  return (
    <div
      data-screen-label="Order detail"
      style={{ flex: '1', display: 'flex', flexDirection: 'column', minHeight: '0', animation: 'vFade .25s' }}
    >
      <div
        style={{
          height: '60px',
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '0 14px 0 10px',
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
          <span style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-.01em' }}>#{t($.d?.id)}</span>
          <span style={{ fontSize: '12.5px', color: '#8A8784' }}>{t($.d?.name)}</span>
        </span>
        <span
          style={{
            height: '30px',
            padding: '0 12px',
            borderRadius: '999px',
            background: $.d?.chipBg ?? '',
            color: $.d?.chipFg ?? '',
            fontSize: '13px',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {t($.d?.chip)}
        </span>
      </div>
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
        {$.d?.isNew ? (
          <>
            <button
              onClick={$.d?.openAlert}
              style={{
                height: '56px',
                border: 'none',
                borderRadius: '14px',
                background: '#F0A43A',
                color: '#fff',
                fontSize: '17px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              Open order to accept
            </button>
          </>
        ) : null}
        {$.d?.isIssue ? (
          <>
            <button
              onClick={$.d?.openIssue}
              style={{
                height: '56px',
                border: 'none',
                borderRadius: '14px',
                background: '#F0A43A',
                color: '#fff',
                fontSize: '17px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              Open item issue
            </button>
          </>
        ) : null}
        {$.d?.isPrep ? (
          <>
            <div
              style={{
                background: $.d?.timerBg ?? '',
                color: $.d?.timerFg ?? '',
                borderRadius: '18px',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'background .3s',
              }}
            >
              <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '13.5px', fontWeight: '600' }}>{t($.d?.timerLabel)}</span>
                <span style={{ fontSize: '40px', lineHeight: '1.05', fontWeight: '800' }}>
                  {t($.d?.timer)}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '11.5px', fontWeight: '600', textAlign: 'center' }}>
                  Need more time?
                </span>
                <span style={{ display: 'flex', gap: '6px' }}>
                  <button
                    onClick={$.d?.add5}
                    style={{
                      height: '44px',
                      padding: '0 12px',
                      borderRadius: '12px',
                      border: 'none',
                      background: '#1E1E1E',
                      color: '#fff',
                      fontSize: '14px',
                      fontWeight: '700',
                      cursor: 'pointer',
                    }}
                  >
                    +5 min
                  </button>
                  <button
                    onClick={$.d?.add10}
                    style={{
                      height: '44px',
                      padding: '0 12px',
                      borderRadius: '12px',
                      border: 'none',
                      background: '#1E1E1E',
                      color: '#fff',
                      fontSize: '14px',
                      fontWeight: '700',
                      cursor: 'pointer',
                    }}
                  >
                    +10 min
                  </button>
                </span>
              </div>
            </div>
          </>
        ) : null}
        {$.d?.hasAllergy ? (
          <>
            <div
              style={{
                background: '#FDE3D8',
                color: '#8E2A17',
                borderRadius: '14px',
                padding: '12px 14px',
                display: 'flex',
                gap: '10px',
                alignItems: 'center',
                fontSize: '15px',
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
                <path d="M12 3 2 21h20zM12 10v5M12 18h.01"></path>
              </svg>
              {t($.d?.allergy)}
            </div>
          </>
        ) : null}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {each($.d?.rows, (r, i21) => (
            <Fragment key={i21}>
              <button
                onClick={r?.toggle}
                style={{
                  border: '1.5px solid #EEEBE7',
                  background: r?.bg ?? '',
                  borderRadius: '14px',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  opacity: r?.op ?? '',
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
                <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <span style={{ fontSize: '18px', fontWeight: '700', textDecoration: r?.strike ?? '' }}>
                    {t(r?.q)}
                    {'× '}
                    {t(r?.n)}
                  </span>
                  {r?.hasAdd ? (
                    <>
                      <span style={{ fontSize: '14px', color: '#5C5955' }}>{t(r?.add)}</span>
                    </>
                  ) : null}
                  {r?.hasNote ? (
                    <>
                      <span
                        style={{
                          alignSelf: 'flex-start',
                          background: '#FFE7B3',
                          color: '#5C3A00',
                          borderRadius: '8px',
                          padding: '2px 9px',
                          fontSize: '13.5px',
                          fontWeight: '700',
                        }}
                      >
                        {t(r?.note)}
                      </span>
                    </>
                  ) : null}
                </span>
              </button>
            </Fragment>
          ))}
        </div>
        {$.d?.isPrep ? (
          <>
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
              <span style={{ fontSize: '15px', fontWeight: '800' }}>Packing checklist</span>
              {each($.d?.checks, (c, i22) => (
                <Fragment key={i22}>
                  <button
                    onClick={c?.toggle}
                    style={{
                      border: 'none',
                      background: '#fff',
                      borderRadius: '12px',
                      padding: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontSize: '15.5px',
                      fontWeight: '600',
                    }}
                  >
                    <span
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '7px',
                        border: `2px solid ${c?.boxBd ?? ''}`,
                        background: c?.boxBg ?? '',
                        boxSizing: 'border-box',
                        flex: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                      }}
                    >
                      <svg
                        width="15"
                        height="15"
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
                    {t(c?.label)}
                  </button>
                </Fragment>
              ))}
              {$.d?.noPhoto ? (
                <>
                  <button
                    onClick={$.d?.addPhoto}
                    style={{
                      height: '52px',
                      borderRadius: '12px',
                      border: '1.5px dashed #D6D2CD',
                      background: '#fff',
                      cursor: 'pointer',
                      fontSize: '14.5px',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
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
                      <path d="M4 8h3l2-3h6l2 3h3v11H4z"></path>
                      <circle cx="12" cy="13" r="3.5"></circle>
                    </svg>
                    Photo of packed order (recommended)
                  </button>
                </>
              ) : null}
              {$.d?.photo ? (
                <>
                  <div
                    style={{
                      height: '52px',
                      borderRadius: '12px',
                      background: '#E6F3EB',
                      color: '#1F7A45',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      fontSize: '14.5px',
                      fontWeight: '700',
                    }}
                  >
                    Photo saved for disputes
                  </div>
                </>
              ) : null}
            </div>
          </>
        ) : null}
        {$.d?.isReady ? (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div
                style={{
                  height: '120px',
                  borderRadius: '18px',
                  background: '#EFEDEA',
                  position: 'relative',
                  overflow: 'hidden',
                  backgroundImage:
                    'linear-gradient(#fff 3px,transparent 3px),linear-gradient(90deg,#fff 3px,transparent 3px)',
                  backgroundSize: '52px 40px',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: '8%',
                    right: '16%',
                    top: '60px',
                    borderTop: '4px dashed #2F6DB5',
                  }}
                ></div>
                <div
                  style={{
                    position: 'absolute',
                    right: '8%',
                    top: '44px',
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    background: '#fff',
                    border: '2px solid #F2622E',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '11px',
                    fontWeight: '800',
                    color: '#F2622E',
                  }}
                >
                  You
                </div>
                <div
                  style={{
                    position: 'absolute',
                    left: $.d?.dotLeft ?? '',
                    top: '48px',
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: '#2F6DB5',
                    border: '4px solid #fff',
                    boxShadow: '0 3px 10px rgba(0,0,0,.25)',
                    transition: 'left 1s linear',
                  }}
                ></div>
              </div>
              <div
                style={{
                  background: '#F7F6F3',
                  borderRadius: '18px',
                  padding: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <span
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: '#FFC83D',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px',
                    fontWeight: '800',
                    flex: 'none',
                  }}
                >
                  {t($.d?.rInit)}
                </span>
                <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontSize: '17px', fontWeight: '700' }}>{t($.d?.rName)}</span>
                  <span style={{ fontSize: '13.5px', color: '#5C5955' }}>
                    {t($.d?.rVehicle)}
                    {' · '}
                    {t($.d?.rPlate)}
                  </span>
                </span>
                {$.d?.coming ? (
                  <>
                    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                      <span style={{ fontSize: '12px', color: '#8A8784' }}>Arriving in</span>
                      <span style={{ fontSize: '20px', fontWeight: '800', color: '#24589A' }}>
                        {t($.d?.eta)}
                      </span>
                    </span>
                  </>
                ) : null}
              </div>
              {$.d?.arrived ? (
                <>
                  <div
                    style={{
                      background: '#E6F3EB',
                      color: '#1F5E38',
                      borderRadius: '14px',
                      padding: '12px 14px',
                      fontSize: '16px',
                      fontWeight: '700',
                      animation: 'vFade .3s',
                    }}
                  >
                    Rider has arrived
                  </div>
                  <button
                    onClick={$.d?.verify}
                    style={{
                      height: '60px',
                      border: 'none',
                      borderRadius: '14px',
                      background: '#1E1E1E',
                      color: '#fff',
                      fontSize: '18px',
                      fontWeight: '800',
                      cursor: 'pointer',
                    }}
                  >
                    Verify order #{t($.d?.id)}
                  </button>
                  <span style={{ fontSize: '13px', color: '#5C5955', textAlign: 'center' }}>
                    Ask the rider to show this order number in their app.
                  </span>
                </>
              ) : null}
              {$.d?.verified ? (
                <>
                  <button
                    onClick={$.d?.handover}
                    style={{
                      height: '62px',
                      border: 'none',
                      borderRadius: '14px',
                      background: '#2F9E5B',
                      color: '#fff',
                      fontSize: '19px',
                      fontWeight: '800',
                      cursor: 'pointer',
                    }}
                  >
                    Hand over
                  </button>
                </>
              ) : null}
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#8E2A17', textAlign: 'center' }}>
                Only hand over to the rider shown here.
              </span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={$.d?.late}
                  style={{
                    flex: '1',
                    height: '48px',
                    border: '1.5px solid #E6E3DF',
                    borderRadius: '12px',
                    background: '#fff',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  Rider is late (10+ min)
                </button>
                <button
                  onClick={$.d?.wrong}
                  style={{
                    flex: '1',
                    height: '48px',
                    border: '1.5px solid #F4C7BC',
                    borderRadius: '12px',
                    background: '#fff',
                    color: '#D9452B',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  Wrong rider
                </button>
              </div>
            </div>
          </>
        ) : null}
        {$.d?.isOut ? (
          <>
            <div
              style={{
                background: '#E3EEFA',
                color: '#1F4A7A',
                borderRadius: '16px',
                padding: '14px 16px',
                fontSize: '15px',
                fontWeight: '600',
              }}
            >
              {'With '}
              {t($.d?.rName)}
              {' · on the way to '}
              {t($.d?.name)}
            </div>
          </>
        ) : null}
        {$.d?.isClosed ? (
          <>
            <div
              style={{
                background: '#F7F6F3',
                borderRadius: '16px',
                padding: '14px 16px',
                fontSize: '15px',
                fontWeight: '600',
              }}
            >
              {t($.d?.chip)}
              {' · '}
              {t($.d?.why)}
            </div>
          </>
        ) : null}
        <button
          onClick={$.d?.breakdown}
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
        >
          <span style={{ fontSize: '15px', fontWeight: '600' }}>You'll receive</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '19px', fontWeight: '800' }}>{t($.d?.recv)}</span>
            <span style={{ fontSize: '13px', fontWeight: '600', color: '#8A8784' }}>Breakdown</span>
          </span>
        </button>
      </div>
      {$.d?.isPrep ? (
        <>
          <div
            style={{
              padding: '10px 18px 26px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              borderTop: '1px solid #EEEBE7',
            }}
          >
            {$.d?.hasReadyHint ? (
              <>
                <span style={{ fontSize: '12.5px', color: '#8A8784', textAlign: 'center' }}>
                  {t($.d?.readyHint)}
                </span>
              </>
            ) : null}
            <button
              onClick={$.d?.ready}
              style={{
                height: '64px',
                border: 'none',
                borderRadius: '16px',
                background: $.d?.readyBg ?? '',
                color: '#fff',
                fontSize: '21px',
                fontWeight: '800',
                cursor: 'pointer',
              }}
            >
              Order is READY
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}
