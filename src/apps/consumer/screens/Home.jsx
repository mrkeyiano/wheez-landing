import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Home
export default function Home({ $ }) {
  return (
    <div
      data-screen-label="Home"
      style={{
        position: 'absolute',
        inset: '0',
        display: 'flex',
        flexDirection: 'column',
        background: '#fff',
        paddingTop: '50px',
        boxSizing: 'border-box',
        animation: $.anim ?? '',
      }}
    >
      <div
        onPointerDown={$.pDown}
        onPointerMove={$.pMove}
        onPointerUp={$.pUp}
        onPointerLeave={$.pUp}
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '0 20px 104px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          userSelect: 'none',
        }}
      >
        <div
          style={{
            height: `${$.pullH ?? ''}px`,
            flex: 'none',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            fontSize: '13px',
            fontWeight: '500',
            color: '#8A8784',
            transition: 'height .18s',
            marginBottom: '-18px',
          }}
        >
          <span
            style={{
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              border: '2px solid #FDE3D8',
              borderTopColor: '#F2622E',
              animation: $.pullSpin ?? '',
              transform: `rotate(${$.pullRot ?? ''}deg)`,
            }}
          ></span>
          {t($.pullText)}
          {'\n'}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '8px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              fontFamily: "'Nunito',sans-serif",
              fontWeight: '900',
              fontSize: '27px',
              lineHeight: '.8',
              letterSpacing: '-.035em',
              color: '#111',
            }}
          >
            <img
              src="/assets/wheez-w-red.png"
              alt="w"
              style={{ height: '22px', width: 'auto', marginBottom: '1px' }}
            />
            heez
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={$.refresh}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: 'none',
                background: '#F7F6F3',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              className="scp6"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 11a8 8 0 1 0-2.3 5.7"></path>
                <path d="M20 4v7h-7"></path>
              </svg>
            </button>
            <button
              onClick={$.goProfile}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: '#FFC83D',
                border: 'none',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: '700',
              }}
            >
              T
            </button>
          </div>
        </div>
        <div
          style={{
            flex: 'none',
            background: '#FFF4E0',
            borderRadius: '22px',
            padding: '18px 18px 18px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '14px', color: '#8A6B2F' }}>
              {'Hi, '}
              {t($.firstName)}
            </span>
            <div style={{ fontSize: '26px', lineHeight: '1.1', fontWeight: '700', letterSpacing: '-.02em' }}>
              Your carts,
              <br />
              <span style={{ color: '#F2622E' }}>for less.</span>
            </div>
            <span style={{ fontSize: '12.5px', color: '#8A6B2F' }}>
              Same food, lower price on every cart.
            </span>
          </div>
          <div
            style={{
              width: '72px',
              height: '72px',
              flex: 'none',
              borderRadius: '50%',
              background: '#F2622E',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: 'rotate(-12deg)',
              boxShadow: '0 10px 24px rgba(242,98,46,.3)',
            }}
          >
            <svg
              width="38"
              height="38"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12.6V4.5A1.5 1.5 0 0 1 4.5 3h8.1a1.5 1.5 0 0 1 1.06.44l7.4 7.4a1.5 1.5 0 0 1 0 2.12l-8.1 8.1a1.5 1.5 0 0 1-2.12 0l-7.4-7.4A1.5 1.5 0 0 1 3 12.6z"></path>
              <circle cx="7.5" cy="7.5" r="1.3"></circle>
              <path d="m9.5 15.5 5-5"></path>
              <circle cx="10" cy="11" r=".6" fill="#fff"></circle>
              <circle cx="14" cy="15" r=".6" fill="#fff"></circle>
            </svg>
          </div>
        </div>
        {each($.live, (lv, i7) => (
          <Fragment key={i7}>
            <button
              onClick={lv?.open}
              style={{
                flex: 'none',
                border: 'none',
                cursor: 'pointer',
                background: '#5DAA7D',
                color: '#fff',
                borderRadius: '18px',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                textAlign: 'left',
                animation: 'wzFade .3s',
              }}
              className="scp7"
            >
              <span
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#fff',
                  animation: 'wzpulse 1.4s ease-in-out infinite',
                  flex: 'none',
                }}
              ></span>
              <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                <span style={{ fontSize: '16px', fontWeight: '600' }}>{t(lv?.name)}</span>
                <span style={{ fontSize: '13px', opacity: '.9' }}>{t(lv?.status)}</span>
              </div>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  background: 'rgba(255,255,255,.2)',
                  padding: '7px 12px',
                  borderRadius: '999px',
                }}
              >
                Track
              </span>
            </button>
          </Fragment>
        ))}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          {each($.connectedApps, (ap, i8) => (
            <Fragment key={i8}>
              <span
                style={{
                  height: '32px',
                  padding: '0 12px',
                  borderRadius: '999px',
                  background: '#F7F6F3',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  fontWeight: '500',
                }}
              >
                <span
                  style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#5DAA7D' }}
                ></span>
                {t(ap?.label)}
              </span>
            </Fragment>
          ))}
          <button
            onClick={$.goMethod}
            style={{
              height: '32px',
              padding: '0 12px',
              borderRadius: '999px',
              border: '1.5px dashed #E4C77A',
              background: '#fff',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '600',
            }}
          >
            + Add cart
          </button>
        </div>
        {$.anyCarts ? (
          <>
            <div
              style={{
                flex: 'none',
                display: 'flex',
                gap: '8px',
                overflowX: 'auto',
                margin: '-6px -20px 0',
                padding: '6px 20px 8px',
                scrollbarWidth: 'none',
              }}
            >
              {each($.chips, (c, i9) => (
                <Fragment key={i9}>
                  <button
                    onClick={c?.onClick}
                    style={{
                      flex: 'none',
                      height: '38px',
                      padding: '0 14px',
                      borderRadius: '999px',
                      border: 'none',
                      background: c?.bg ?? '',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: c?.weight ?? '',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'all .15s',
                      boxShadow: c?.sh ?? '',
                    }}
                  >
                    {t(c?.label)}
                    <span style={{ opacity: '.55', fontSize: '12px' }}>{t(c?.count)}</span>
                  </button>
                </Fragment>
              ))}
              <div style={{ flex: 'none', width: '12px' }}></div>
            </div>
          </>
        ) : null}
        {each($.visible, (c, i10) => (
          <Fragment key={i10}>
            <button
              onClick={c?.open}
              style={{
                flex: 'none',
                border: 'none',
                background: '#F7F6F3',
                borderRadius: '22px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                cursor: 'pointer',
                textAlign: 'left',
                animation: 'wzFade .3s',
                transition: 'background .15s',
                position: 'relative',
                overflow: 'visible',
                marginTop: '12px',
              }}
              className="scp8"
            >
              <div
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '-8px',
                  transformOrigin: '50% 6px',
                  animation: 'wzSwing 2.4s ease-in-out infinite',
                  zIndex: '1',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#fff',
                    border: '3px solid #D9D4CE',
                    boxSizing: 'border-box',
                    flex: 'none',
                  }}
                ></div>
                <div style={{ width: '2px', height: '12px', background: '#C9C2BA', flex: 'none' }}></div>
                <div
                  style={{
                    background: '#5DAA7D',
                    color: '#fff',
                    borderRadius: '10px 10px 12px 12px',
                    padding: '9px 10px 8px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1px',
                    boxShadow: '0 6px 14px rgba(47,122,80,.3)',
                    position: 'relative',
                    minWidth: '62px',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '4px',
                      left: '50%',
                      width: '6px',
                      height: '6px',
                      marginLeft: '-3px',
                      borderRadius: '50%',
                      background: '#F7F6F3',
                    }}
                  ></span>
                  <span style={{ fontSize: '10px', fontWeight: '600', opacity: '.9', marginTop: '4px' }}>
                    SAVE
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: '700', whiteSpace: 'nowrap' }}>
                    {t(c?.save)}
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', width: '100%' }}>
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    flex: 'none',
                    borderRadius: '15px',
                    background: '#FFC83D',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '15px',
                    fontWeight: '700',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {t(c?.initials)}
                  {c?.hasImg ? (
                    <>
                      <div
                        role="img"
                        aria-label={c?.name}
                        style={{
                          position: 'absolute',
                          inset: '0',
                          background: `#fff ${c?.bgImg ?? ''} center/cover no-repeat`,
                        }}
                      ></div>
                    </>
                  ) : null}
                </div>
                <div
                  style={{
                    flex: '1',
                    minWidth: '0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '3px',
                    paddingRight: '66px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '17px', fontWeight: '600' }}>{t(c?.name)}</span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: '500',
                        padding: '3px 8px',
                        borderRadius: '999px',
                        background: '#fff',
                        color: '#5C5955',
                      }}
                    >
                      {t(c?.platformName)}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: '13px',
                      color: '#8A8784',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {t(c?.countText)}
                    {' · '}
                    {t(c?.preview)}
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  <span style={{ fontSize: '22px', fontWeight: '700', color: '#F2622E' }}>{t(c?.ours)}</span>
                  <span style={{ fontSize: '14px', color: '#A8A4A0', textDecoration: 'line-through' }}>
                    {t(c?.theirs)}
                  </span>
                </div>
              </div>
            </button>
          </Fragment>
        ))}
        {$.filteredEmpty ? (
          <>
            <div style={{ padding: '32px 0', textAlign: 'center', fontSize: '15px', color: '#8A8784' }}>
              {'No '}
              {t($.cat)}
              {' carts right now.'}
            </div>
          </>
        ) : null}
        {$.noCarts ? (
          <>
            <div
              style={{
                padding: '40px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '18px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '68px',
                  height: '68px',
                  borderRadius: '22px',
                  background: '#FFC83D',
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
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 4h2l2.2 11h11l2-8H6.2"></path>
                  <circle cx="9" cy="19.5" r="1.3"></circle>
                  <circle cx="17" cy="19.5" r="1.3"></circle>
                </svg>
              </div>
              <div style={{ fontSize: '16px', lineHeight: '1.5', color: '#5C5955', textWrap: 'pretty' }}>
                No carts yet. Connect a food app or upload a screenshot to see your price.
              </div>
              <button
                onClick={$.goMethod}
                style={{
                  height: '54px',
                  width: '100%',
                  border: 'none',
                  borderRadius: '12px',
                  background: '#F2622E',
                  color: '#fff',
                  fontSize: '17px',
                  fontWeight: '500',
                  cursor: 'pointer',
                }}
              >
                Add a cart
              </button>
            </div>
          </>
        ) : null}
        {$.anyCarts ? (
          <>
            <div style={{ textAlign: 'center', fontSize: '12px', color: '#A8A4A0' }}>
              Pull down to refresh
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
