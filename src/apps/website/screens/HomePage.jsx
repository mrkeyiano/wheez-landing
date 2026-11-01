import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "home"
export default function HomePage({ $ }) {
  return (
    <>
      <section
        style={{
          background: '#FFC72C',
          marginTop: '-90px',
          padding: 'calc(90px + clamp(36px,5vw,64px)) 20px 40px',
          position: 'relative',
          overflow: 'hidden',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '40%',
            width: 'min(1100px,140vw)',
            height: 'min(1100px,140vw)',
            transform: 'translate(-50%,-40%)',
            borderRadius: '50%',
            background: 'rgba(255,255,255,.14)',
          }}
        ></div>
        <div
          style={{
            position: 'absolute',
            left: '22%',
            top: '16%',
            width: '110px',
            height: '110px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,.18)',
          }}
        ></div>
        <div
          style={{
            position: 'absolute',
            right: '22%',
            top: '16%',
            width: '110px',
            height: '110px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,.18)',
          }}
        ></div>
        <svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          style={{
            position: 'absolute',
            left: '20%',
            top: '52%',
            animation: 'wzTwinkle 2.4s ease-in-out 0s infinite',
          }}
        >
          <path d="M12 0c1 6 5 10 12 12-7 2-11 6-12 12-1-6-5-10-12-12 7-2 11-6 12-12z" fill="#fff"></path>
        </svg>
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          style={{
            position: 'absolute',
            left: '30%',
            top: '40%',
            animation: 'wzTwinkle 2.4s ease-in-out 0.6s infinite',
          }}
        >
          <path d="M12 0c1 6 5 10 12 12-7 2-11 6-12 12-1-6-5-10-12-12 7-2 11-6 12-12z" fill="#fff"></path>
        </svg>
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          style={{
            position: 'absolute',
            left: '72%',
            top: '48%',
            animation: 'wzTwinkle 2.4s ease-in-out 1.2s infinite',
          }}
        >
          <path d="M12 0c1 6 5 10 12 12-7 2-11 6-12 12-1-6-5-10-12-12 7-2 11-6 12-12z" fill="#fff"></path>
        </svg>
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          style={{
            position: 'absolute',
            left: '76%',
            top: '62%',
            animation: 'wzTwinkle 2.4s ease-in-out 0.3s infinite',
          }}
        >
          <path d="M12 0c1 6 5 10 12 12-7 2-11 6-12 12-1-6-5-10-12-12 7-2 11-6 12-12z" fill="#fff"></path>
        </svg>
        <div
          style={{
            position: 'relative',
            maxWidth: '1240px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '28px',
          }}
        >
          <h1
            style={{
              margin: '0',
              fontSize: 'clamp(54px,9vw,148px)',
              fontWeight: '800',
              fontStretch: '100%',
              textTransform: 'uppercase',
              lineHeight: '.92',
              letterSpacing: '-.025em',
              color: '#FF4F00',
              animation: 'wzUp .6s both',
              textWrap: 'balance',
            }}
          >
            {t($.heroL1)}
            <br />
            {t($.heroL2)}
          </h1>
          <p
            style={{
              margin: '-8px 0 0',
              fontSize: 'clamp(18px,1.8vw,24px)',
              lineHeight: '1.45',
              fontWeight: '600',
              color: '#231F20',
              maxWidth: '620px',
              textWrap: 'pretty',
            }}
          >
            Upload your cart from any delivery app. Pay less at the same restaurant.
          </p>
          <div
            style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              minHeight: '420px',
            }}
          >
            <div
              style={{ position: 'absolute', left: 'max(0px,calc(50% - 330px))', top: '30px', zIndex: '1' }}
            >
              <div style={{ width: '170px', height: '170px', position: 'relative', flex: 'none' }}>
                <svg
                  viewBox="0 0 200 200"
                  style={{
                    position: 'absolute',
                    inset: '0',
                    width: '100%',
                    height: '100%',
                    animation: 'wzSpin 22s linear infinite',
                  }}
                >
                  <circle cx="100" cy="100" r="99" fill="#C7B8E5"></circle>
                  <defs>
                    <path id="cp1163" d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0"></path>
                  </defs>
                  <text
                    fontFamily="Bricolage Grotesque"
                    fontSize="20"
                    fontWeight="700"
                    letterSpacing="2"
                    fill="#8E1F55"
                  >
                    <textPath href="#cp1163">{'• SAME CART • SMALLER BILL • PAY LESS '}</textPath>
                  </text>
                </svg>
                <img
                  src="/assets/wheez-w-red.png"
                  alt=""
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: '36%',
                    transform: 'translate(-50%,-50%)',
                  }}
                />
              </div>
            </div>
            <div
              style={{
                width: '270px',
                maxWidth: '72vw',
                background: '#fff',
                borderRadius: '38px',
                padding: '16px 16px 20px',
                boxShadow: '0 30px 60px rgba(120,80,0,.25)',
                display: 'flex',
                flexDirection: 'column',
                gap: '11px',
                animation: 'wzFloat 6s ease-in-out infinite',
                position: 'relative',
                zIndex: '2',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  width: '84px',
                  height: '20px',
                  borderRadius: '12px',
                  background: '#231F20',
                  margin: '0 auto 4px',
                }}
              ></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', color: '#8C847E' }}>Your cart</span>
                <span
                  style={{
                    height: '26px',
                    padding: '0 12px',
                    borderRadius: '999px',
                    background: '#EDEBE8',
                    color: '#6B6560',
                    fontSize: '12px',
                    fontWeight: '700',
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  {t('From ' + ($.brandName || ''))}
                </span>
              </div>
              <div style={{ fontSize: '19px', fontWeight: '800' }}>Jollof rice &amp; chicken</div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  fontSize: '13px',
                  color: '#5C5550',
                }}
              >
                <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Food</span>
                  <span>₦7,500</span>
                </span>
                <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Service fee + delivery</span>
                  <span>₦1,600</span>
                </span>
              </div>
              <div
                style={{
                  borderTop: '2px dashed #E9E3DC',
                  paddingTop: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: '13px', color: '#8C847E' }}>
                  {'On '}
                  {t($.brandName)}
                </span>
                <span
                  style={{
                    fontSize: '16px',
                    fontWeight: '700',
                    color: '#A8A09A',
                    textDecoration: 'line-through',
                  }}
                >
                  ₦9,100
                </span>
              </div>
              <div
                style={{
                  background: '#FFC72C',
                  borderRadius: '14px',
                  padding: '12px 14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontWeight: '800', textTransform: 'uppercase', fontSize: '13px' }}>
                  On Wheez
                </span>
                <span style={{ fontSize: '24px', fontWeight: '800' }}>₦8,167</span>
              </div>
              <span style={{ fontSize: '11.5px', lineHeight: '1.35', color: '#8C847E' }}>
                Same restaurant · same items · fees included
              </span>
              <div
                style={{
                  height: '46px',
                  borderRadius: '12px',
                  background: '#231F20',
                  color: '#fff',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  fontSize: '14px',
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFC72C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animation: 'wzBounce 2s infinite', flex: 'none' }}
                >
                  <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                  <path d="M8 11V8a4 4 0 0 1 8 0v3"></path>
                </svg>
                Pay securely
              </div>
            </div>
            <div
              style={{
                position: 'absolute',
                right: 'max(0px,calc(50% - 360px))',
                bottom: '10px',
                zIndex: '3',
              }}
            >
              <div style={{ width: '190px', height: '190px', position: 'relative', flex: 'none' }}>
                <svg
                  viewBox="0 0 200 200"
                  style={{
                    position: 'absolute',
                    inset: '0',
                    width: '100%',
                    height: '100%',
                    animation: 'wzSpin 22s linear infinite',
                  }}
                >
                  <circle cx="100" cy="100" r="99" fill="#3DB0E4"></circle>
                  <defs>
                    <path id="cp1164" d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0"></path>
                  </defs>
                  <text
                    fontFamily="Bricolage Grotesque"
                    fontSize="20"
                    fontWeight="700"
                    letterSpacing="2"
                    fill="#fff"
                  >
                    <textPath href="#cp1164">{'• SAFE PAYMENTS • PAY SECURELY '}</textPath>
                  </text>
                </svg>
                <img
                  src="/assets/wheez-w-white.png"
                  alt=""
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: '36%',
                    transform: 'translate(-50%,-50%)',
                  }}
                />
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              onClick={$.dl}
              style={{
                height: '50px',
                padding: '0 14px 0 20px',
                borderRadius: '12px',
                border: '2px solid #231F20',
                background: '#231F20',
                color: '#fff',
                fontSize: '16px',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'transform .2s',
              }}
              className="scp3"
            >
              Download the app
              <span
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '6px',
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flex: 'none',
                  transition: 'transform .25s',
                }}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#231F20"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animation: 'wzNudge 1.6s ease-in-out infinite' }}
                >
                  <path d="m9 6 6 6-6 6"></path>
                </svg>
              </span>
            </button>
            <button
              onClick={$.G_sell}
              style={{
                height: '50px',
                padding: '0 14px 0 20px',
                borderRadius: '12px',
                border: '2px solid #231F20',
                background: 'transparent',
                color: '#231F20',
                fontSize: '16px',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'transform .2s,background .2s',
              }}
              className="scp3"
            >
              Sell on Wheez
              <span
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '6px',
                  background: '#231F20',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flex: 'none',
                  transition: 'transform .25s',
                }}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animation: 'wzNudge 1.6s ease-in-out infinite' }}
                >
                  <path d="m9 6 6 6-6 6"></path>
                </svg>
              </span>
            </button>
          </div>
        </div>
      </section>
      <section
        style={{
          background: 'linear-gradient(#FFC72C 0 220px, #FAF9F7 220px)',
          padding: '0 clamp(12px,3vw,48px) clamp(60px,7vw,100px)',
        }}
      >
        <div
          style={{
            maxWidth: '1300px',
            margin: '0 auto',
            borderRadius: '34px',
            overflow: 'visible',
            background: '#F7F2E9',
            position: 'relative',
            zIndex: '2',
          }}
        >
          <div
            style={{
              background: '#C7B8E5',
              overflow: 'hidden',
              padding: '20px 0',
              borderRadius: '34px 34px 0 0',
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: '26px',
                width: 'max-content',
                animation: 'wzMarq 30s linear infinite',
                fontSize: 'clamp(18px,2.2vw,28px)',
                fontWeight: '800',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                color: '#231F20',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '26px' }}>
                Same cart, smaller bill
                <span style={{ fontWeight: '500' }}>{'Food, groceries, pharmacy & more for less!'}</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '26px' }}>
                Same cart, smaller bill
                <span style={{ fontWeight: '500' }}>{'Food, groceries, pharmacy & more for less!'}</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '26px' }}>
                Same cart, smaller bill
                <span style={{ fontWeight: '500' }}>{'Food, groceries, pharmacy & more for less!'}</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '26px' }}>
                Same cart, smaller bill
                <span style={{ fontWeight: '500' }}>{'Food, groceries, pharmacy & more for less!'}</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '26px' }}>
                Same cart, smaller bill
                <span style={{ fontWeight: '500' }}>{'Food, groceries, pharmacy & more for less!'}</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '26px' }}>
                Same cart, smaller bill
                <span style={{ fontWeight: '500' }}>{'Food, groceries, pharmacy & more for less!'}</span>
              </span>
            </div>
          </div>
          <div
            style={{
              padding: 'clamp(28px,4vw,56px) clamp(16px,3vw,40px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 'clamp(24px,4vw,48px)',
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: 'clamp(6px,2vw,28px)',
                flexWrap: 'wrap',
                justifyContent: 'center',
              }}
            >
              {each($.catTabs, (item4, i4) => (
                <Fragment key={i4}>
                  <button
                    onClick={item4?.onClick}
                    style={{
                      height: '60px',
                      padding: '0 clamp(16px,2vw,34px)',
                      borderRadius: '14px',
                      border: 'none',
                      background: item4?.bg ?? '',
                      color: item4?.fg ?? '',
                      fontSize: 'clamp(15px,1.6vw,19px)',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      transition: 'background .25s,transform .2s',
                    }}
                    className="scp3"
                  >
                    <span
                      style={{
                        width: '18px',
                        height: '18px',
                        position: 'relative',
                        display: 'inline-block',
                        animation: 'wzSpin 6s linear infinite',
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          inset: '2px',
                          background: item4?.dot ?? '',
                          borderRadius: '3px',
                          transform: 'rotate(0deg)',
                        }}
                      ></span>
                      <span
                        style={{
                          position: 'absolute',
                          inset: '2px',
                          background: item4?.dot ?? '',
                          borderRadius: '3px',
                          transform: 'rotate(30deg)',
                        }}
                      ></span>
                      <span
                        style={{
                          position: 'absolute',
                          inset: '2px',
                          background: item4?.dot ?? '',
                          borderRadius: '3px',
                          transform: 'rotate(60deg)',
                        }}
                      ></span>
                    </span>
                    {t(item4?.l)}
                  </button>
                </Fragment>
              ))}
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: $.carCols ?? '',
                gap: 'clamp(12px,3vw,40px)',
                width: '100%',
                alignItems: 'end',
              }}
            >
              {each($.carItems, (c, i5) => (
                <Fragment key={i5}>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '18px',
                      textAlign: 'center',
                      animation: 'wzUp .4s both',
                      opacity: c?.op ?? '',
                      transform: `scale(${c?.sc ?? ''})`,
                      transition: 'transform .4s,opacity .4s',
                    }}
                  >
                    <div
                      style={{
                        width: 'min(260px,70vw)',
                        height: 'min(260px,70vw)',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          inset: '6%',
                          background: c?.shape ?? '',
                          borderRadius: '32%',
                          transform: 'rotate(0deg)',
                          transition: 'background .4s',
                        }}
                      ></div>
                      <div
                        style={{
                          position: 'absolute',
                          inset: '6%',
                          background: c?.shape ?? '',
                          borderRadius: '32%',
                          transform: 'rotate(15deg)',
                          transition: 'background .4s',
                        }}
                      ></div>
                      <div
                        style={{
                          position: 'absolute',
                          inset: '6%',
                          background: c?.shape ?? '',
                          borderRadius: '32%',
                          transform: 'rotate(30deg)',
                          transition: 'background .4s',
                        }}
                      ></div>
                      <div
                        style={{
                          position: 'absolute',
                          inset: '6%',
                          background: c?.shape ?? '',
                          borderRadius: '32%',
                          transform: 'rotate(45deg)',
                          transition: 'background .4s',
                        }}
                      ></div>
                      <div
                        style={{
                          position: 'absolute',
                          inset: '6%',
                          background: c?.shape ?? '',
                          borderRadius: '32%',
                          transform: 'rotate(60deg)',
                          transition: 'background .4s',
                        }}
                      ></div>
                      <div
                        style={{
                          position: 'absolute',
                          inset: '6%',
                          background: c?.shape ?? '',
                          borderRadius: '32%',
                          transform: 'rotate(75deg)',
                          transition: 'background .4s',
                        }}
                      ></div>
                      <img
                        src={c?.img}
                        alt={c?.t}
                        style={{
                          position: 'relative',
                          width: '68%',
                          height: '68%',
                          borderRadius: '30px',
                          boxShadow: '0 16px 30px rgba(0,0,0,.14)',
                          animation: 'wzFloat 4s ease-in-out infinite',
                          transition: 'transform .3s',
                        }}
                        className="scp5"
                      />
                    </div>
                    <div
                      style={{
                        fontSize: 'clamp(26px,3vw,40px)',
                        fontWeight: '800',
                        fontStretch: '100%',
                        textTransform: 'uppercase',
                        lineHeight: '.92',
                        letterSpacing: '-.025em',
                      }}
                    >
                      {t(c?.t)}
                    </div>
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                      {each(c?.tags, (g, i6) => (
                        <Fragment key={i6}>
                          <span
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              fontSize: '16px',
                              fontWeight: '700',
                            }}
                          >
                            <span
                              style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                background: '#FF4F00',
                                color: '#fff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#fff"
                                strokeWidth="3.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                              </svg>
                            </span>
                            {t(g?.t)}
                          </span>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
            <div
              style={{
                background: '#231F20',
                borderRadius: '18px',
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 'clamp(12px,3vw,40px)',
                flexWrap: 'wrap',
                justifyContent: 'center',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <button
                  onClick={$.carPrev}
                  aria-label="Previous"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    border: 'none',
                    background: '#fff',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  className="scp6"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#231F20"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 12H5M11 6l-6 6 6 6"></path>
                  </svg>
                </button>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {each($.carDots, (d, i7) => (
                    <Fragment key={i7}>
                      <span
                        style={{
                          width: d?.w ?? '',
                          height: '8px',
                          borderRadius: '4px',
                          background: d?.bg ?? '',
                          transition: 'all .3s',
                        }}
                      ></span>
                    </Fragment>
                  ))}
                </div>
                <button
                  onClick={$.carNext}
                  aria-label="Next"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    border: 'none',
                    background: '#fff',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  className="scp7"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#231F20"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6"></path>
                  </svg>
                </button>
              </div>
              <button
                onClick={$.dl}
                style={{
                  height: '50px',
                  padding: '0 14px 0 20px',
                  borderRadius: '12px',
                  border: 'none',
                  background: '#fff',
                  color: '#231F20',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'transform .2s',
                }}
                className="scp3"
              >
                Download app
                <span
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '6px',
                    background: '#231F20',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
                    transition: 'transform .25s',
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ animation: 'wzNudge 1.6s ease-in-out infinite' }}
                  >
                    <path d="m9 6 6 6-6 6"></path>
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{
          background: '#FAF9F7',
          padding: 'clamp(60px,8vw,110px) clamp(12px,3vw,48px)',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            maxWidth: '1300px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '22px',
          }}
        >
          <span style={{ fontSize: 'clamp(20px,2vw,28px)', fontWeight: '800', textTransform: 'uppercase' }}>
            How it works
          </span>
          <h2
            style={{
              margin: '0',
              fontSize: 'clamp(48px,8vw,128px)',
              fontWeight: '800',
              fontStretch: '100%',
              textTransform: 'uppercase',
              lineHeight: '.92',
              letterSpacing: '-.025em',
              color: '#111',
            }}
          >
            Wheez it in
            <br />3 steps
          </h2>
          <button
            onClick={$.G_how}
            style={{
              height: '50px',
              padding: '0 14px 0 20px',
              borderRadius: '12px',
              border: '2px solid #231F20',
              background: '#231F20',
              color: '#fff',
              fontSize: '16px',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'transform .2s',
            }}
            className="scp3"
          >
            View more
            <span
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '6px',
                background: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
                transition: 'transform .25s',
              }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#231F20"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ animation: 'wzNudge 1.6s ease-in-out infinite' }}
              >
                <path d="m9 6 6 6-6 6"></path>
              </svg>
            </span>
          </button>
          <div
            style={{
              display: 'flex',
              gap: '10px',
              width: '100%',
              marginTop: '30px',
              height: $.stepH ?? '',
              flexDirection: $.stepDir ?? '',
            }}
          >
            {each($.steps, (s, i8) => (
              <Fragment key={i8}>
                <div
                  onClick={s?.onClick}
                  style={{
                    flex: s?.flex ?? '',
                    minWidth: '0',
                    background: s?.bg ?? '',
                    borderRadius: '32px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'flex .5s cubic-bezier(.2,.8,.2,1)',
                    display: 'flex',
                    alignItems: 'stretch',
                  }}
                >
                  {s?.closed ? (
                    <>
                      <div
                        style={{
                          flex: '1',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '20px 0',
                        }}
                      >
                        <span
                          style={{
                            writingMode: s?.wm ?? '',
                            transform: s?.rot ?? '',
                            fontSize: 'clamp(22px,2.4vw,34px)',
                            fontWeight: '800',
                            fontStretch: '100%',
                            textTransform: 'uppercase',
                            lineHeight: '.92',
                            letterSpacing: '-.025em',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {t(s?.tab)}
                        </span>
                      </div>
                    </>
                  ) : null}
                  {s?.open ? (
                    <>
                      <div
                        style={{
                          flex: '1',
                          display: 'grid',
                          gridTemplateColumns: $.stepGrid ?? '',
                          gap: 'clamp(16px,3vw,40px)',
                          padding: 'clamp(14px,2vw,26px)',
                          alignItems: 'center',
                          textAlign: 'left',
                          animation: 'wzFade .4s',
                        }}
                      >
                        {s?.noImg ? (
                          <>
                            <div
                              style={{
                                height: '100%',
                                minHeight: '220px',
                                borderRadius: '24px',
                                background: 'rgba(255,255,255,.35)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#231F20',
                              }}
                            >
                              <svg
                                width="38%"
                                height="38%"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                style={{ animation: 'wzFloat 4s ease-in-out infinite' }}
                              >
                                <path d={s?.icon}></path>
                              </svg>
                            </div>
                          </>
                        ) : null}
                        {s?.hasImg ? (
                          <>
                            <div
                              style={{
                                height: '100%',
                                minHeight: '260px',
                                borderRadius: '24px',
                                background: `rgba(255,255,255,.35) ${s?.img ?? ''} center/cover no-repeat`,
                                position: 'relative',
                                overflow: 'hidden',
                              }}
                            >
                              <span
                                style={{
                                  position: 'absolute',
                                  left: '16px',
                                  top: '16px',
                                  width: '64px',
                                  height: '64px',
                                  borderRadius: '20px',
                                  background: '#fff',
                                  color: '#231F20',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  boxShadow: '0 10px 24px rgba(0,0,0,.2)',
                                  animation: 'wzFloat 4s ease-in-out infinite',
                                }}
                              >
                                <svg
                                  width="32"
                                  height="32"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d={s?.icon}></path>
                                </svg>
                              </span>
                            </div>
                          </>
                        ) : null}
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px',
                            alignItems: 'flex-start',
                            paddingRight: 'clamp(0px,2vw,24px)',
                          }}
                        >
                          <span style={{ fontWeight: '700', fontSize: '17px' }}>{t(s?.kicker)}</span>
                          <span
                            style={{
                              fontSize: 'clamp(28px,3.4vw,52px)',
                              fontWeight: '800',
                              fontStretch: '100%',
                              textTransform: 'uppercase',
                              lineHeight: '.92',
                              letterSpacing: '-.025em',
                            }}
                          >
                            {t(s?.t)}
                          </span>
                          <span style={{ fontSize: 'clamp(16px,1.5vw,19px)', lineHeight: '1.5' }}>
                            {t(s?.d)}
                          </span>
                          <button
                            onClick={$.dl}
                            style={{
                              height: '50px',
                              padding: '0 14px 0 20px',
                              borderRadius: '12px',
                              border: 'none',
                              background: '#fff',
                              color: '#231F20',
                              fontSize: '16px',
                              fontWeight: '700',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '12px',
                              transition: 'transform .2s',
                            }}
                            className="scp3"
                          >
                            Get the app
                            <span
                              style={{
                                width: '22px',
                                height: '22px',
                                borderRadius: '6px',
                                background: '#231F20',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flex: 'none',
                                transition: 'transform .25s',
                              }}
                            >
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#fff"
                                strokeWidth="3.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                style={{ animation: 'wzNudge 1.6s ease-in-out infinite' }}
                              >
                                <path d="m9 6 6 6-6 6"></path>
                              </svg>
                            </span>
                          </button>
                        </div>
                      </div>
                    </>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </section>
      <section
        style={{
          background: '#FAF9F7',
          padding: 'clamp(40px,6vw,80px) 20px clamp(70px,9vw,130px)',
          position: 'relative',
          overflow: 'hidden',
          textAlign: 'center',
        }}
      >
        <div style={{ position: 'absolute', left: '-40px', top: '-30px' }}>
          <div
            style={{
              width: '260px',
              height: '260px',
              position: 'relative',
              flex: 'none',
              animation: 'wzFloat 6s ease-in-out infinite',
              '--r': '-8deg',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: '10%',
                background: '#8E1F55',
                borderRadius: '30%',
                transform: 'rotate(0deg)',
              }}
            ></div>
            <div
              style={{
                position: 'absolute',
                inset: '10%',
                background: '#8E1F55',
                borderRadius: '30%',
                transform: 'rotate(15deg)',
              }}
            ></div>
            <div
              style={{
                position: 'absolute',
                inset: '10%',
                background: '#8E1F55',
                borderRadius: '30%',
                transform: 'rotate(30deg)',
              }}
            ></div>
            <div
              style={{
                position: 'absolute',
                inset: '10%',
                background: '#8E1F55',
                borderRadius: '30%',
                transform: 'rotate(45deg)',
              }}
            ></div>
            <div
              style={{
                position: 'absolute',
                inset: '10%',
                background: '#8E1F55',
                borderRadius: '30%',
                transform: 'rotate(60deg)',
              }}
            ></div>
            <div
              style={{
                position: 'absolute',
                inset: '10%',
                background: '#8E1F55',
                borderRadius: '30%',
                transform: 'rotate(75deg)',
              }}
            ></div>
            <div
              style={{
                position: 'absolute',
                inset: '0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ color: '#231F20' }}>
                <svg
                  width="90"
                  height="90"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animation: 'wzWiggle 3s infinite', flex: 'none' }}
                >
                  <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6.2"></path>
                  <circle cx="9.5" cy="20" r="1.4"></circle>
                  <circle cx="17" cy="20" r="1.4"></circle>
                </svg>
              </span>
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', right: '-50px', bottom: '-40px' }}>
          <div
            style={{
              width: '300px',
              height: '300px',
              position: 'relative',
              flex: 'none',
              animation: 'wzFloat 7s ease-in-out infinite',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: '10%',
                background: '#FF4F00',
                borderRadius: '30%',
                transform: 'rotate(0deg)',
              }}
            ></div>
            <div
              style={{
                position: 'absolute',
                inset: '10%',
                background: '#FF4F00',
                borderRadius: '30%',
                transform: 'rotate(15deg)',
              }}
            ></div>
            <div
              style={{
                position: 'absolute',
                inset: '10%',
                background: '#FF4F00',
                borderRadius: '30%',
                transform: 'rotate(30deg)',
              }}
            ></div>
            <div
              style={{
                position: 'absolute',
                inset: '10%',
                background: '#FF4F00',
                borderRadius: '30%',
                transform: 'rotate(45deg)',
              }}
            ></div>
            <div
              style={{
                position: 'absolute',
                inset: '10%',
                background: '#FF4F00',
                borderRadius: '30%',
                transform: 'rotate(60deg)',
              }}
            ></div>
            <div
              style={{
                position: 'absolute',
                inset: '10%',
                background: '#FF4F00',
                borderRadius: '30%',
                transform: 'rotate(75deg)',
              }}
            ></div>
            <div
              style={{
                position: 'absolute',
                inset: '0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ color: '#231F20' }}>
                <svg
                  width="100"
                  height="100"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animation: 'wzWiggle 3s infinite', flex: 'none' }}
                >
                  <path d="M3 9h18l-2 11H5zM8 9l4-6 4 6M9 13v4M15 13v4"></path>
                </svg>
              </span>
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', right: '8%', top: '10%' }}>
          <div style={{ width: '150px', height: '150px', position: 'relative', flex: 'none' }}>
            <svg
              viewBox="0 0 200 200"
              style={{
                position: 'absolute',
                inset: '0',
                width: '100%',
                height: '100%',
                animation: 'wzSpin 22s linear infinite',
              }}
            >
              <circle cx="100" cy="100" r="99" fill="#FFC72C"></circle>
              <defs>
                <path id="cp1165" d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0"></path>
              </defs>
              <text
                fontFamily="Bricolage Grotesque"
                fontSize="20"
                fontWeight="700"
                letterSpacing="2"
                fill="#231F20"
              >
                <textPath href="#cp1165">{'• SAFE PAYMENTS • YOUR MONEY LOCKED IN '}</textPath>
              </text>
            </svg>
            <img
              src="/assets/wheez-w-red.png"
              alt=""
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: '36%',
                transform: 'translate(-50%,-50%)',
              }}
            />
          </div>
        </div>
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            fontSize: 'clamp(40px,7.4vw,124px)',
            fontWeight: '800',
            fontStretch: '100%',
            textTransform: 'uppercase',
            letterSpacing: '-.025em',
            lineHeight: '.98',
          }}
        >
          <span style={{ color: '#FF4F00' }}>Pay less</span>
          <span>Same cart</span>
          <span>Same store</span>
          <span>Secure payments</span>
          <span>Live tracking</span>
          <span>Full refunds</span>
        </div>
      </section>
      <section
        style={{
          background: '#FAF9F7',
          padding: 'clamp(60px,8vw,110px) clamp(16px,4vw,60px) clamp(50px,6vw,80px)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            maxWidth: '1300px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(36px,5vw,64px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
              textAlign: 'center',
            }}
          >
            <span
              style={{ fontSize: 'clamp(18px,1.8vw,24px)', fontWeight: '800', textTransform: 'uppercase' }}
            >
              Compare
            </span>
            <h2
              style={{
                margin: '0',
                fontSize: 'clamp(46px,7vw,120px)',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                lineHeight: '.92',
                letterSpacing: '-.025em',
                textWrap: 'balance',
              }}
            >
              {'Same cart. '}
              <span style={{ color: '#FF0000' }}>Smaller bill.</span>
            </h2>
            <p
              style={{
                margin: '0',
                fontSize: 'clamp(17px,1.5vw,20px)',
                maxWidth: '560px',
                lineHeight: '1.5',
              }}
            >
              The same carts, priced on Chowdeck, Glovo and on Wheez. Same restaurant, same items, full bill. Save
              up to 35%*.
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
              gap: 'clamp(36px,3vw,40px) clamp(18px,2vw,26px)',
              paddingTop: '30px',
            }}
          >
            <div
              style={{
                background: '#FFC72C',
                color: '#111',
                borderRadius: '30px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                transform: 'rotate(-1.5deg)',
                transition: 'transform .3s',
              }}
              className="scp8"
            >
              <div
                style={{
                  position: 'absolute',
                  right: '22px',
                  top: '-30px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  transformOrigin: '50% 0',
                  animation: 'wzTagSwing 1.6s ease-in-out infinite',
                }}
              >
                <span style={{ width: '2px', height: '20px', background: '#111' }}></span>
                <span
                  style={{
                    background: '#111',
                    color: '#fff',
                    fontWeight: '800',
                    fontSize: '15px',
                    padding: '9px 14px 9px 22px',
                    borderRadius: '8px',
                    position: 'relative',
                    clipPath: 'polygon(12px 0,100% 0,100% 100%,12px 100%,0 50%)',
                    textTransform: 'uppercase',
                  }}
                >
                  Save ₦933
                </span>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '8px' }}>
                <span
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '16px',
                    background: '#fff url(/assets/illus/jollof-chicken.svg) center/80% no-repeat',
                    flex: 'none',
                    border: '2px solid #111',
                  }}
                ></span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                  <span
                    style={{
                      fontSize: '22px',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      lineHeight: '1',
                    }}
                  >
                    Jollof rice &amp; chicken
                  </span>
                  <span style={{ fontSize: '14px', lineHeight: '1.3' }}>2 plates · Lekki</span>
                </div>
              </div>
              <div
                style={{
                  background: '#fff',
                  color: '#111',
                  borderRadius: '20px',
                  padding: '14px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    fontSize: '12px',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '.04em',
                    color: '#6B635D',
                    alignItems: 'end',
                  }}
                >
                  <span></span>
                  <span style={{ textAlign: 'right', lineHeight: '1.2' }}>Chowdeck / Glovo</span>
                  <span style={{ textAlign: 'right', color: '#FF0000' }}>Wheez</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Food</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦7,500</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦6,667</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Service fee</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦400</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦300</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Delivery</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦1,200</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦1,200</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                    fontWeight: '800',
                    borderTop: '2px dashed #E2DDD8',
                    paddingTop: '10px',
                  }}
                >
                  <span style={{ fontWeight: '800' }}>Total</span>
                  <span
                    style={{
                      textAlign: 'right',
                      color: '#6B635D',
                      textDecoration: 'line-through',
                      textDecorationColor: '#FF0000',
                      textDecorationThickness: '2px',
                    }}
                  >
                    ₦9,100
                  </span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#FF0000', fontSize: '20px' }}>₦8,167</span>
                </div>
              </div>
            </div>
            <div
              style={{
                background: '#3DB0E4',
                color: '#111',
                borderRadius: '30px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                transform: 'rotate(1deg)',
                transition: 'transform .3s',
              }}
              className="scp8"
            >
              <div
                style={{
                  position: 'absolute',
                  right: '22px',
                  top: '-30px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  transformOrigin: '50% 0',
                  animation: 'wzTagSwing 1.7000000000000002s ease-in-out infinite',
                }}
              >
                <span style={{ width: '2px', height: '20px', background: '#111' }}></span>
                <span
                  style={{
                    background: '#111',
                    color: '#fff',
                    fontWeight: '800',
                    fontSize: '15px',
                    padding: '9px 14px 9px 22px',
                    borderRadius: '8px',
                    position: 'relative',
                    clipPath: 'polygon(12px 0,100% 0,100% 100%,12px 100%,0 50%)',
                    textTransform: 'uppercase',
                  }}
                >
                  Save ₦800
                </span>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '8px' }}>
                <span
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '16px',
                    background: '#fff url(/assets/illus/suya-night.svg) center/80% no-repeat',
                    flex: 'none',
                    border: '2px solid #111',
                  }}
                ></span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                  <span
                    style={{
                      fontSize: '22px',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      lineHeight: '1',
                    }}
                  >
                    Suya platter
                  </span>
                  <span style={{ fontSize: '14px', lineHeight: '1.3' }}>Beef &amp; chicken suya · Ikeja</span>
                </div>
              </div>
              <div
                style={{
                  background: '#fff',
                  color: '#111',
                  borderRadius: '20px',
                  padding: '14px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    fontSize: '12px',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '.04em',
                    color: '#6B635D',
                    alignItems: 'end',
                  }}
                >
                  <span></span>
                  <span style={{ textAlign: 'right', lineHeight: '1.2' }}>Chowdeck / Glovo</span>
                  <span style={{ textAlign: 'right', color: '#FF0000' }}>Wheez</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Food</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦6,000</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦5,300</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Service fee</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦350</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦250</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Delivery</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦1,000</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦1,000</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                    fontWeight: '800',
                    borderTop: '2px dashed #E2DDD8',
                    paddingTop: '10px',
                  }}
                >
                  <span style={{ fontWeight: '800' }}>Total</span>
                  <span
                    style={{
                      textAlign: 'right',
                      color: '#6B635D',
                      textDecoration: 'line-through',
                      textDecorationColor: '#FF0000',
                      textDecorationThickness: '2px',
                    }}
                  >
                    ₦7,350
                  </span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#FF0000', fontSize: '20px' }}>₦6,550</span>
                </div>
              </div>
            </div>
            <div
              style={{
                background: '#C7B8E5',
                color: '#111',
                borderRadius: '30px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                transform: 'rotate(-1deg)',
                transition: 'transform .3s',
              }}
              className="scp8"
            >
              <div
                style={{
                  position: 'absolute',
                  right: '22px',
                  top: '-30px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  transformOrigin: '50% 0',
                  animation: 'wzTagSwing 1.8s ease-in-out infinite',
                }}
              >
                <span style={{ width: '2px', height: '20px', background: '#111' }}></span>
                <span
                  style={{
                    background: '#111',
                    color: '#fff',
                    fontWeight: '800',
                    fontSize: '15px',
                    padding: '9px 14px 9px 22px',
                    borderRadius: '8px',
                    position: 'relative',
                    clipPath: 'polygon(12px 0,100% 0,100% 100%,12px 100%,0 50%)',
                    textTransform: 'uppercase',
                  }}
                >
                  Save ₦650
                </span>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '8px' }}>
                <span
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '16px',
                    background: '#fff url(/assets/illus/small-chops.svg) center/80% no-repeat',
                    flex: 'none',
                    border: '2px solid #111',
                  }}
                ></span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                  <span
                    style={{
                      fontSize: '22px',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      lineHeight: '1',
                    }}
                  >
                    Small chops box
                  </span>
                  <span style={{ fontSize: '14px', lineHeight: '1.3' }}>Puff-puff, samosa, spring rolls · Yaba</span>
                </div>
              </div>
              <div
                style={{
                  background: '#fff',
                  color: '#111',
                  borderRadius: '20px',
                  padding: '14px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    fontSize: '12px',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '.04em',
                    color: '#6B635D',
                    alignItems: 'end',
                  }}
                >
                  <span></span>
                  <span style={{ textAlign: 'right', lineHeight: '1.2' }}>Chowdeck / Glovo</span>
                  <span style={{ textAlign: 'right', color: '#FF0000' }}>Wheez</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Food</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦5,500</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦4,900</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Service fee</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦300</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦250</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Delivery</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦1,000</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦1,000</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                    fontWeight: '800',
                    borderTop: '2px dashed #E2DDD8',
                    paddingTop: '10px',
                  }}
                >
                  <span style={{ fontWeight: '800' }}>Total</span>
                  <span
                    style={{
                      textAlign: 'right',
                      color: '#6B635D',
                      textDecoration: 'line-through',
                      textDecorationColor: '#FF0000',
                      textDecorationThickness: '2px',
                    }}
                  >
                    ₦6,800
                  </span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#FF0000', fontSize: '20px' }}>₦6,150</span>
                </div>
              </div>
            </div>
            <div
              style={{
                background: '#FF4F00',
                color: '#111',
                borderRadius: '30px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                transform: 'rotate(1.5deg)',
                transition: 'transform .3s',
              }}
              className="scp8"
            >
              <div
                style={{
                  position: 'absolute',
                  right: '22px',
                  top: '-30px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  transformOrigin: '50% 0',
                  animation: 'wzTagSwing 1.6s ease-in-out infinite',
                }}
              >
                <span style={{ width: '2px', height: '20px', background: '#111' }}></span>
                <span
                  style={{
                    background: '#111',
                    color: '#fff',
                    fontWeight: '800',
                    fontSize: '15px',
                    padding: '9px 14px 9px 22px',
                    borderRadius: '8px',
                    position: 'relative',
                    clipPath: 'polygon(12px 0,100% 0,100% 100%,12px 100%,0 50%)',
                    textTransform: 'uppercase',
                  }}
                >
                  Save ₦1,050
                </span>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '8px' }}>
                <span
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '16px',
                    background: '#fff url(/assets/illus/jollof-chicken.svg) center/80% no-repeat',
                    flex: 'none',
                    border: '2px solid #111',
                  }}
                ></span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                  <span
                    style={{
                      fontSize: '22px',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      lineHeight: '1',
                    }}
                  >
                    Fried rice &amp; turkey
                  </span>
                  <span style={{ fontSize: '14px', lineHeight: '1.3' }}>2 plates · Victoria Island</span>
                </div>
              </div>
              <div
                style={{
                  background: '#fff',
                  color: '#111',
                  borderRadius: '20px',
                  padding: '14px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    fontSize: '12px',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '.04em',
                    color: '#6B635D',
                    alignItems: 'end',
                  }}
                >
                  <span></span>
                  <span style={{ textAlign: 'right', lineHeight: '1.2' }}>Chowdeck / Glovo</span>
                  <span style={{ textAlign: 'right', color: '#FF0000' }}>Wheez</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Food</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦8,400</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦7,450</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Service fee</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦400</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦300</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Delivery</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦1,200</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦1,200</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                    fontWeight: '800',
                    borderTop: '2px dashed #E2DDD8',
                    paddingTop: '10px',
                  }}
                >
                  <span style={{ fontWeight: '800' }}>Total</span>
                  <span
                    style={{
                      textAlign: 'right',
                      color: '#6B635D',
                      textDecoration: 'line-through',
                      textDecorationColor: '#FF0000',
                      textDecorationThickness: '2px',
                    }}
                  >
                    ₦10,000
                  </span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#FF0000', fontSize: '20px' }}>₦8,950</span>
                </div>
              </div>
            </div>
            <div
              style={{
                background: '#FFC72C',
                color: '#111',
                borderRadius: '30px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                transform: 'rotate(1deg)',
                transition: 'transform .3s',
              }}
              className="scp8"
            >
              <div
                style={{
                  position: 'absolute',
                  right: '22px',
                  top: '-30px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  transformOrigin: '50% 0',
                  animation: 'wzTagSwing 1.7000000000000002s ease-in-out infinite',
                }}
              >
                <span style={{ width: '2px', height: '20px', background: '#111' }}></span>
                <span
                  style={{
                    background: '#111',
                    color: '#fff',
                    fontWeight: '800',
                    fontSize: '15px',
                    padding: '9px 14px 9px 22px',
                    borderRadius: '8px',
                    position: 'relative',
                    clipPath: 'polygon(12px 0,100% 0,100% 100%,12px 100%,0 50%)',
                    textTransform: 'uppercase',
                  }}
                >
                  Save ₦1,200
                </span>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '8px' }}>
                <span
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '16px',
                    background: '#fff url(/assets/illus/suya-night.svg) center/80% no-repeat',
                    flex: 'none',
                    border: '2px solid #111',
                  }}
                ></span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                  <span
                    style={{
                      fontSize: '22px',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      lineHeight: '1',
                    }}
                  >
                    Asun &amp; ofada rice
                  </span>
                  <span style={{ fontSize: '14px', lineHeight: '1.3' }}>Ofada sauce, plantain · Surulere</span>
                </div>
              </div>
              <div
                style={{
                  background: '#fff',
                  color: '#111',
                  borderRadius: '20px',
                  padding: '14px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    fontSize: '12px',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '.04em',
                    color: '#6B635D',
                    alignItems: 'end',
                  }}
                >
                  <span></span>
                  <span style={{ textAlign: 'right', lineHeight: '1.2' }}>Chowdeck / Glovo</span>
                  <span style={{ textAlign: 'right', color: '#FF0000' }}>Wheez</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Food</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦9,200</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦8,150</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Service fee</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦450</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦300</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Delivery</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦1,300</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦1,300</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                    fontWeight: '800',
                    borderTop: '2px dashed #E2DDD8',
                    paddingTop: '10px',
                  }}
                >
                  <span style={{ fontWeight: '800' }}>Total</span>
                  <span
                    style={{
                      textAlign: 'right',
                      color: '#6B635D',
                      textDecoration: 'line-through',
                      textDecorationColor: '#FF0000',
                      textDecorationThickness: '2px',
                    }}
                  >
                    ₦10,950
                  </span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#FF0000', fontSize: '20px' }}>₦9,750</span>
                </div>
              </div>
            </div>
            <div
              style={{
                background: '#3DB0E4',
                color: '#111',
                borderRadius: '30px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                transform: 'rotate(-1.5deg)',
                transition: 'transform .3s',
              }}
              className="scp8"
            >
              <div
                style={{
                  position: 'absolute',
                  right: '22px',
                  top: '-30px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  transformOrigin: '50% 0',
                  animation: 'wzTagSwing 1.8s ease-in-out infinite',
                }}
              >
                <span style={{ width: '2px', height: '20px', background: '#111' }}></span>
                <span
                  style={{
                    background: '#111',
                    color: '#fff',
                    fontWeight: '800',
                    fontSize: '15px',
                    padding: '9px 14px 9px 22px',
                    borderRadius: '8px',
                    position: 'relative',
                    clipPath: 'polygon(12px 0,100% 0,100% 100%,12px 100%,0 50%)',
                    textTransform: 'uppercase',
                  }}
                >
                  Save ₦1,550
                </span>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '8px' }}>
                <span
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '16px',
                    background: '#fff url(/assets/illus/small-chops.svg) center/80% no-repeat',
                    flex: 'none',
                    border: '2px solid #111',
                  }}
                ></span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                  <span
                    style={{
                      fontSize: '22px',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      lineHeight: '1',
                    }}
                  >
                    Party pack
                  </span>
                  <span style={{ fontSize: '14px', lineHeight: '1.3' }}>Jollof, chicken, small chops · Ajah</span>
                </div>
              </div>
              <div
                style={{
                  background: '#fff',
                  color: '#111',
                  borderRadius: '20px',
                  padding: '14px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    fontSize: '12px',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '.04em',
                    color: '#6B635D',
                    alignItems: 'end',
                  }}
                >
                  <span></span>
                  <span style={{ textAlign: 'right', lineHeight: '1.2' }}>Chowdeck / Glovo</span>
                  <span style={{ textAlign: 'right', color: '#FF0000' }}>Wheez</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Food</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦12,800</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦11,400</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Service fee</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦500</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦350</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                  }}
                >
                  <span style={{ fontWeight: '600' }}>Delivery</span>
                  <span style={{ textAlign: 'right', color: '#6B635D' }}>₦1,500</span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#111' }}>₦1,500</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1fr) 84px 84px',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '15px',
                    fontWeight: '800',
                    borderTop: '2px dashed #E2DDD8',
                    paddingTop: '10px',
                  }}
                >
                  <span style={{ fontWeight: '800' }}>Total</span>
                  <span
                    style={{
                      textAlign: 'right',
                      color: '#6B635D',
                      textDecoration: 'line-through',
                      textDecorationColor: '#FF0000',
                      textDecorationThickness: '2px',
                    }}
                  >
                    ₦14,800
                  </span>
                  <span style={{ textAlign: 'right', fontWeight: '800', color: '#FF0000', fontSize: '20px' }}>₦13,250</span>
                </div>
              </div>
            </div>
          </div>
          <span
            style={{
              textAlign: 'center',
              fontSize: '14px',
              color: '#6B635D',
              maxWidth: '560px',
              margin: '0 auto',
              lineHeight: '1.5',
            }}
          >
            Carts priced on Chowdeck, Glovo and Wheez at the same Lagos restaurants, October 2026. Prices and savings
            vary by store and cart.
            <br />
            *Highest saving on a real cart checked in the last 30 days. Most carts save less.
          </span>
        </div>
      </section>
      <div style={{ background: '#231F20', color: '#fff', overflow: 'hidden', padding: '20px 0' }}>
        <div
          style={{
            display: 'flex',
            gap: '18px',
            width: 'max-content',
            animation: 'wzMarq 34s linear infinite',
          }}
        >
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(255,255,255,.08)',
              borderRadius: '999px',
              padding: '8px 18px 8px 8px',
              fontSize: '18px',
              fontWeight: '700',
              whiteSpace: 'nowrap',
            }}
          >
            <img
              src="/assets/illus/jollof-chicken.svg"
              alt=""
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                objectFit: 'contain',
                background: '#fff',
              }}
            />
            Bring your cart from any delivery app
          </span>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(255,255,255,.08)',
              borderRadius: '999px',
              padding: '8px 18px 8px 8px',
              fontSize: '18px',
              fontWeight: '700',
              whiteSpace: 'nowrap',
            }}
          >
            <img
              src="/assets/illus/suya-night.svg"
              alt=""
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                objectFit: 'contain',
                background: '#fff',
              }}
            />
            Upload a screenshot, pay less
          </span>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(255,255,255,.08)',
              borderRadius: '999px',
              padding: '8px 18px 8px 8px',
              fontSize: '18px',
              fontWeight: '700',
              whiteSpace: 'nowrap',
            }}
          >
            <img
              src="/assets/illus/weekly-groceries.svg"
              alt=""
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                objectFit: 'contain',
                background: '#fff',
              }}
            />
            Same store, same items
          </span>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(255,255,255,.08)',
              borderRadius: '999px',
              padding: '8px 18px 8px 8px',
              fontSize: '18px',
              fontWeight: '700',
              whiteSpace: 'nowrap',
            }}
          >
            <img
              src="/assets/illus/pharmacy-refill.svg"
              alt=""
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                objectFit: 'contain',
                background: '#fff',
              }}
            />
            Pay securely
          </span>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(255,255,255,.08)',
              borderRadius: '999px',
              padding: '8px 18px 8px 8px',
              fontSize: '18px',
              fontWeight: '700',
              whiteSpace: 'nowrap',
            }}
          >
            <img
              src="/assets/illus/small-chops.svg"
              alt=""
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                objectFit: 'contain',
                background: '#fff',
              }}
            />
            Track it live
          </span>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(255,255,255,.08)',
              borderRadius: '999px',
              padding: '8px 18px 8px 8px',
              fontSize: '18px',
              fontWeight: '700',
              whiteSpace: 'nowrap',
            }}
          >
            <img
              src="/assets/illus/jollof-chicken.svg"
              alt=""
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                objectFit: 'contain',
                background: '#fff',
              }}
            />
            Bring your cart from any delivery app
          </span>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(255,255,255,.08)',
              borderRadius: '999px',
              padding: '8px 18px 8px 8px',
              fontSize: '18px',
              fontWeight: '700',
              whiteSpace: 'nowrap',
            }}
          >
            <img
              src="/assets/illus/suya-night.svg"
              alt=""
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                objectFit: 'contain',
                background: '#fff',
              }}
            />
            Upload a screenshot, pay less
          </span>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(255,255,255,.08)',
              borderRadius: '999px',
              padding: '8px 18px 8px 8px',
              fontSize: '18px',
              fontWeight: '700',
              whiteSpace: 'nowrap',
            }}
          >
            <img
              src="/assets/illus/weekly-groceries.svg"
              alt=""
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                objectFit: 'contain',
                background: '#fff',
              }}
            />
            Same store, same items
          </span>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(255,255,255,.08)',
              borderRadius: '999px',
              padding: '8px 18px 8px 8px',
              fontSize: '18px',
              fontWeight: '700',
              whiteSpace: 'nowrap',
            }}
          >
            <img
              src="/assets/illus/pharmacy-refill.svg"
              alt=""
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                objectFit: 'contain',
                background: '#fff',
              }}
            />
            Pay securely
          </span>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(255,255,255,.08)',
              borderRadius: '999px',
              padding: '8px 18px 8px 8px',
              fontSize: '18px',
              fontWeight: '700',
              whiteSpace: 'nowrap',
            }}
          >
            <img
              src="/assets/illus/small-chops.svg"
              alt=""
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                objectFit: 'contain',
                background: '#fff',
              }}
            />
            Track it live
          </span>
        </div>
      </div>
      <section
        style={{
          background: '#FAF9F7',
          padding: 'clamp(40px,6vw,80px) 0 clamp(70px,9vw,120px)',
          textAlign: 'center',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '22px',
            padding: '0 20px',
          }}
        >
          <span style={{ fontSize: 'clamp(20px,2vw,28px)', fontWeight: '800', textTransform: 'uppercase' }}>
            Why wheez
          </span>
          <h2
            style={{
              margin: '0',
              fontSize: 'clamp(46px,7.4vw,120px)',
              fontWeight: '800',
              fontStretch: '100%',
              textTransform: 'uppercase',
              lineHeight: '.92',
              letterSpacing: '-.025em',
              color: '#111',
            }}
          >
            Why Lagos is
            <br />
            wheezing
          </h2>
          <button
            onClick={$.G_how}
            style={{
              height: '50px',
              padding: '0 14px 0 20px',
              borderRadius: '12px',
              border: '2px solid #231F20',
              background: '#231F20',
              color: '#fff',
              fontSize: '16px',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'transform .2s',
            }}
            className="scp3"
          >
            View more
            <span
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '6px',
                background: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
                transition: 'transform .25s',
              }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#231F20"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ animation: 'wzNudge 1.6s ease-in-out infinite' }}
              >
                <path d="m9 6 6 6-6 6"></path>
              </svg>
            </span>
          </button>
        </div>
        <div
          style={{
            display: 'flex',
            gap: 'clamp(14px,2vw,28px)',
            marginTop: '48px',
            padding: '20px clamp(16px,4vw,60px)',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              flex: 'none',
              width: 'min(400px,80vw)',
              scrollSnapAlign: 'center',
              background: '#3DB0E4',
              borderRadius: '32px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              textAlign: 'left',
              transform: 'translateY(0)',
              transition: 'transform .3s',
              color: '#231F20',
            }}
            className="scp9"
          >
            <div
              style={{
                height: '240px',
                borderRadius: '24px',
                background: '#E2DDD8 url(/assets/people/pay-less.jpg) center/cover no-repeat',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '14px',
                  background: '#fff',
                  color: '#231F20',
                  borderRadius: '12px',
                  padding: '8px 12px',
                  fontWeight: '700',
                  fontSize: '15px',
                }}
              >
                Savings
              </span>
              <span
                style={{
                  position: 'absolute',
                  left: '14px',
                  bottom: '14px',
                  width: '58px',
                  height: '58px',
                  borderRadius: '18px',
                  background: '#fff',
                  color: '#231F20',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 24px rgba(0,0,0,.22)',
                  animation: 'wzFloat 4s ease-in-out infinite',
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
                  style={{ flex: 'none' }}
                >
                  <path d="M3 12.6V4.5A1.5 1.5 0 0 1 4.5 3h8.1l8.4 8.4-9.6 9.6z"></path>
                  <circle cx="7.5" cy="7.5" r="1.4"></circle>
                  <path d="m9 15 6-6"></path>
                </svg>
              </span>
            </div>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '700' }}>
              Wheez
            </span>
            <span
              style={{
                fontSize: 'clamp(30px,3vw,42px)',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                lineHeight: '.92',
                letterSpacing: '-.025em',
              }}
            >
              Pay less
            </span>
            <span style={{ fontSize: '17px', lineHeight: '1.45', minHeight: '50px' }}>
              Same cart, same store, smaller bill.
            </span>
            <div>
              <button
                onClick={$.G_how}
                style={{
                  height: '50px',
                  padding: '0 14px 0 20px',
                  borderRadius: '12px',
                  border: 'none',
                  background: '#fff',
                  color: '#231F20',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'transform .2s',
                }}
                className="scp3"
              >
                Learn more
                <span
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '6px',
                    background: '#231F20',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
                    transition: 'transform .25s',
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ animation: 'wzNudge 1.6s ease-in-out infinite' }}
                  >
                    <path d="m9 6 6 6-6 6"></path>
                  </svg>
                </span>
              </button>
            </div>
          </div>
          <div
            style={{
              flex: 'none',
              width: 'min(400px,80vw)',
              scrollSnapAlign: 'center',
              background: '#C7B8E5',
              borderRadius: '32px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              textAlign: 'left',
              transform: 'translateY(-20px)',
              transition: 'transform .3s',
              color: '#231F20',
            }}
            className="scp9"
          >
            <div
              style={{
                height: '240px',
                borderRadius: '24px',
                background: '#E2DDD8 url(/assets/people/keep-apps.jpg) center/cover no-repeat',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '14px',
                  background: '#fff',
                  color: '#231F20',
                  borderRadius: '12px',
                  padding: '8px 12px',
                  fontWeight: '700',
                  fontSize: '15px',
                }}
              >
                Easy
              </span>
              <span
                style={{
                  position: 'absolute',
                  left: '14px',
                  bottom: '14px',
                  width: '58px',
                  height: '58px',
                  borderRadius: '18px',
                  background: '#fff',
                  color: '#231F20',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 24px rgba(0,0,0,.22)',
                  animation: 'wzFloat 4s ease-in-out infinite',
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
                  style={{ animation: 'wzFloat 5s ease-in-out infinite', flex: 'none' }}
                >
                  <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"></path>
                </svg>
              </span>
            </div>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '700' }}>
              Wheez
            </span>
            <span
              style={{
                fontSize: 'clamp(30px,3vw,42px)',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                lineHeight: '.92',
                letterSpacing: '-.025em',
              }}
            >
              Keep your apps
            </span>
            <span style={{ fontSize: '17px', lineHeight: '1.45', minHeight: '50px' }}>
              Bring your cart from Chowdeck, Glovo or any delivery app. Upload a screenshot, pay less.
            </span>
            <div>
              <button
                onClick={$.G_how}
                style={{
                  height: '50px',
                  padding: '0 14px 0 20px',
                  borderRadius: '12px',
                  border: 'none',
                  background: '#fff',
                  color: '#231F20',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'transform .2s',
                }}
                className="scp3"
              >
                Learn more
                <span
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '6px',
                    background: '#231F20',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
                    transition: 'transform .25s',
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ animation: 'wzNudge 1.6s ease-in-out infinite' }}
                  >
                    <path d="m9 6 6 6-6 6"></path>
                  </svg>
                </span>
              </button>
            </div>
          </div>
          <div
            style={{
              flex: 'none',
              width: 'min(400px,80vw)',
              scrollSnapAlign: 'center',
              background: '#FFC72C',
              borderRadius: '32px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              textAlign: 'left',
              transform: 'translateY(0)',
              transition: 'transform .3s',
              color: '#231F20',
            }}
            className="scp9"
          >
            <div
              style={{
                height: '240px',
                borderRadius: '24px',
                background: '#E2DDD8 url(/assets/people/pay-safely.jpg) center/cover no-repeat',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '14px',
                  background: '#fff',
                  color: '#231F20',
                  borderRadius: '12px',
                  padding: '8px 12px',
                  fontWeight: '700',
                  fontSize: '15px',
                }}
              >
                Secure
              </span>
              <span
                style={{
                  position: 'absolute',
                  left: '14px',
                  bottom: '14px',
                  width: '58px',
                  height: '58px',
                  borderRadius: '18px',
                  background: '#fff',
                  color: '#231F20',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 24px rgba(0,0,0,.22)',
                  animation: 'wzFloat 4s ease-in-out infinite',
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
                  style={{ animation: 'wzFloat 6s ease-in-out infinite', flex: 'none' }}
                >
                  <rect x="3" y="4" width="18" height="15" rx="3"></rect>
                  <circle cx="12" cy="11.5" r="3.5"></circle>
                  <path d="M12 8v1.2M12 13.8V15M8.5 11.5h1.2M14.3 11.5h1.2M6.5 19v2M17.5 19v2"></path>
                </svg>
              </span>
            </div>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '700' }}>
              Wheez
            </span>
            <span
              style={{
                fontSize: 'clamp(30px,3vw,42px)',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                lineHeight: '.92',
                letterSpacing: '-.025em',
              }}
            >
              Pay safely
            </span>
            <span style={{ fontSize: '17px', lineHeight: '1.45', minHeight: '50px' }}>
              Every order gets its own secure account, so your money is always protected.
            </span>
            <div>
              <button
                onClick={$.G_how}
                style={{
                  height: '50px',
                  padding: '0 14px 0 20px',
                  borderRadius: '12px',
                  border: 'none',
                  background: '#fff',
                  color: '#231F20',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'transform .2s',
                }}
                className="scp3"
              >
                Learn more
                <span
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '6px',
                    background: '#231F20',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
                    transition: 'transform .25s',
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ animation: 'wzNudge 1.6s ease-in-out infinite' }}
                  >
                    <path d="m9 6 6 6-6 6"></path>
                  </svg>
                </span>
              </button>
            </div>
          </div>
          <div
            style={{
              flex: 'none',
              width: 'min(400px,80vw)',
              scrollSnapAlign: 'center',
              background: '#8E1F55',
              borderRadius: '32px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              textAlign: 'left',
              transform: 'translateY(0)',
              transition: 'transform .3s',
              color: '#fff',
            }}
            className="scp9"
          >
            <div
              style={{
                height: '240px',
                borderRadius: '24px',
                background: '#E2DDD8 url(/assets/people/track.jpg) center/cover no-repeat',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '14px',
                  background: '#fff',
                  color: '#231F20',
                  borderRadius: '12px',
                  padding: '8px 12px',
                  fontWeight: '700',
                  fontSize: '15px',
                }}
              >
                Live
              </span>
              <span
                style={{
                  position: 'absolute',
                  left: '14px',
                  bottom: '14px',
                  width: '58px',
                  height: '58px',
                  borderRadius: '18px',
                  background: '#fff',
                  color: '#231F20',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 24px rgba(0,0,0,.22)',
                  animation: 'wzFloat 4s ease-in-out infinite',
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
                  style={{ animation: 'wzFloat 7s ease-in-out infinite', flex: 'none' }}
                >
                  <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"></path>
                  <circle cx="12" cy="9" r="2.5"></circle>
                </svg>
              </span>
            </div>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '700' }}>
              Wheez
            </span>
            <span
              style={{
                fontSize: 'clamp(30px,3vw,42px)',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                lineHeight: '.92',
                letterSpacing: '-.025em',
              }}
            >
              Track everything
            </span>
            <span style={{ fontSize: '17px', lineHeight: '1.45', minHeight: '50px' }}>
              Watch your order go from the store to your gate, live.
            </span>
            <div>
              <button
                onClick={$.G_how}
                style={{
                  height: '50px',
                  padding: '0 14px 0 20px',
                  borderRadius: '12px',
                  border: 'none',
                  background: '#fff',
                  color: '#231F20',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'transform .2s',
                }}
                className="scp3"
              >
                Learn more
                <span
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '6px',
                    background: '#231F20',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
                    transition: 'transform .25s',
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ animation: 'wzNudge 1.6s ease-in-out infinite' }}
                  >
                    <path d="m9 6 6 6-6 6"></path>
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{
          background: '#FAF9F7',
          padding: 'clamp(40px,6vw,80px) clamp(16px,4vw,60px) clamp(70px,9vw,120px)',
          position: 'relative',
        }}
      >
        <div
          style={{
            maxWidth: '1300px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: $.calcCols ?? '',
            gap: 'clamp(24px,4vw,56px)',
            alignItems: 'center',
          }}
        >
          <div style={{ position: 'relative' }}>
            <h2
              style={{
                margin: '0 0 -0.35em',
                fontSize: 'clamp(46px,7vw,120px)',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                lineHeight: '.92',
                letterSpacing: '-.025em',
                position: 'relative',
                zIndex: '2',
              }}
            >
              Save more,
            </h2>
            <div
              style={{
                background: '#F7F2E9',
                borderRadius: '28px',
                padding: 'clamp(24px,4vw,48px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                position: 'relative',
              }}
            >
              <label style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
                <span style={{ fontWeight: '700', fontSize: '17px' }}>
                  How much do you spend on delivery a month?
                </span>
                <span
                  style={{
                    fontSize: 'clamp(40px,5vw,64px)',
                    fontWeight: '800',
                    fontStretch: '100%',
                    textTransform: 'uppercase',
                    lineHeight: '.92',
                    letterSpacing: '-.025em',
                  }}
                >
                  {t($.spendF)}
                </span>
                <input
                  type="range"
                  min="5000"
                  max="300000"
                  step="1000"
                  value={$.spend ?? ''}
                  onChange={$.onSpend}
                  style={{ width: '100%', accentColor: '#FF4F00', height: '28px', cursor: 'pointer' }}
                />
              </label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {each($.ccats, (c, i9) => (
                  <Fragment key={i9}>
                    <button
                      onClick={c?.onClick}
                      style={{
                        height: '44px',
                        padding: '0 16px',
                        borderRadius: '12px',
                        border: 'none',
                        background: c?.bg ?? '',
                        color: c?.fg ?? '',
                        fontWeight: '700',
                        fontSize: '15px',
                        cursor: 'pointer',
                      }}
                    >
                      {t(c?.l)}
                    </button>
                  </Fragment>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '17px' }}>You could save about</span>
                <span
                  style={{
                    fontSize: 'clamp(44px,5vw,72px)',
                    fontWeight: '800',
                    fontStretch: '100%',
                    textTransform: 'uppercase',
                    lineHeight: '.92',
                    letterSpacing: '-.025em',
                    color: '#FF4F00',
                  }}
                >
                  {t($.save)}
                </span>
                <span style={{ fontSize: '17px' }}>a month</span>
              </div>
              <div style={{ position: 'absolute', right: '-36px', top: '-70px', zIndex: '3' }}>
                <div
                  style={{
                    width: '150px',
                    height: '150px',
                    position: 'relative',
                    flex: 'none',
                    animation: 'wzFloat 5s ease-in-out infinite',
                    '--r': '-10deg',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      inset: '10%',
                      background: '#FF4F00',
                      borderRadius: '30%',
                      transform: 'rotate(0deg)',
                    }}
                  ></div>
                  <div
                    style={{
                      position: 'absolute',
                      inset: '10%',
                      background: '#FF4F00',
                      borderRadius: '30%',
                      transform: 'rotate(15deg)',
                    }}
                  ></div>
                  <div
                    style={{
                      position: 'absolute',
                      inset: '10%',
                      background: '#FF4F00',
                      borderRadius: '30%',
                      transform: 'rotate(30deg)',
                    }}
                  ></div>
                  <div
                    style={{
                      position: 'absolute',
                      inset: '10%',
                      background: '#FF4F00',
                      borderRadius: '30%',
                      transform: 'rotate(45deg)',
                    }}
                  ></div>
                  <div
                    style={{
                      position: 'absolute',
                      inset: '10%',
                      background: '#FF4F00',
                      borderRadius: '30%',
                      transform: 'rotate(60deg)',
                    }}
                  ></div>
                  <div
                    style={{
                      position: 'absolute',
                      inset: '10%',
                      background: '#FF4F00',
                      borderRadius: '30%',
                      transform: 'rotate(75deg)',
                    }}
                  ></div>
                  <div
                    style={{
                      position: 'absolute',
                      inset: '0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span
                      style={{
                        color: '#231F20',
                        fontWeight: '800',
                        textTransform: 'uppercase',
                        fontSize: '16px',
                        lineHeight: '1',
                        textAlign: 'center',
                      }}
                    >
                      Sapa
                      <br />
                      who?
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <h2
              style={{
                margin: '-0.3em 0 0 clamp(40px,10vw,160px)',
                fontSize: 'clamp(46px,7vw,120px)',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                lineHeight: '.92',
                letterSpacing: '-.025em',
                position: 'relative',
                zIndex: '2',
              }}
            >
              Worry less.
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', alignItems: 'flex-start' }}>
            <p style={{ margin: '0', fontSize: 'clamp(17px,1.5vw,20px)', lineHeight: '1.55' }}>
              Illustrative estimate, not a promise. Prices and savings vary by store and cart. Fees and delivery are
              shown at checkout.
            </p>
            <button
              onClick={$.dl}
              style={{
                height: '50px',
                padding: '0 14px 0 20px',
                borderRadius: '12px',
                border: '2px solid #231F20',
                background: '#231F20',
                color: '#fff',
                fontSize: '16px',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'transform .2s',
              }}
              className="scp3"
            >
              {'Download Wheez & start saving'}
              <span
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '6px',
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flex: 'none',
                  transition: 'transform .25s',
                }}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#231F20"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animation: 'wzNudge 1.6s ease-in-out infinite' }}
                >
                  <path d="m9 6 6 6-6 6"></path>
                </svg>
              </span>
            </button>
          </div>
        </div>
      </section>
      <section style={{ background: '#F7F2E9', padding: 'clamp(60px,8vw,110px) 20px' }}>
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            width: '100%',
          }}
        >
          {each($.faqHome, (f, i10) => (
            <Fragment key={i10}>
              <div
                style={{
                  background: f?.bg ?? '',
                  border: 'none',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  transition: 'background .25s',
                }}
              >
                <button
                  onClick={f?.toggle}
                  style={{
                    width: '100%',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '20px 22px',
                    textAlign: 'left',
                    fontSize: 'clamp(17px,2vw,21px)',
                    fontWeight: '800',
                  }}
                >
                  {t(f?.q)}
                  <span
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: '#111',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 'none',
                      fontSize: '22px',
                      transform: `rotate(${f?.rot ?? ''})`,
                      transition: 'transform .3s',
                    }}
                  >
                    +
                  </span>
                </button>
                {f?.open ? (
                  <>
                    <p
                      style={{
                        margin: '0',
                        padding: '0 22px 22px',
                        fontSize: '17px',
                        lineHeight: '1.55',
                        animation: 'wzFade .3s',
                      }}
                    >
                      {t(f?.a)}
                    </p>
                  </>
                ) : null}
              </div>
            </Fragment>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '24px' }}>
          <button
            onClick={$.G_faq}
            style={{
              height: '50px',
              padding: '0 14px 0 20px',
              borderRadius: '12px',
              border: '2px solid #231F20',
              background: '#231F20',
              color: '#fff',
              fontSize: '16px',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'transform .2s',
            }}
            className="scp3"
          >
            See all questions
            <span
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '6px',
                background: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
                transition: 'transform .25s',
              }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#231F20"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ animation: 'wzNudge 1.6s ease-in-out infinite' }}
              >
                <path d="m9 6 6 6-6 6"></path>
              </svg>
            </span>
          </button>
        </div>
      </section>
      <section
        style={{
          background: '#FF4F00',
          padding: 'clamp(70px,9vw,130px) 20px clamp(60px,7vw,100px)',
          textAlign: 'center',
          color: '#fff',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '28px',
          }}
        >
          <span
            style={{
              background: 'rgba(0,0,0,.18)',
              borderRadius: '14px',
              padding: '12px 20px',
              fontSize: 'clamp(18px,2vw,26px)',
              fontWeight: '800',
              textTransform: 'uppercase',
            }}
          >
            Partner with us
          </span>
          <h2
            style={{
              margin: '0',
              fontSize: 'clamp(42px,7vw,110px)',
              fontWeight: '800',
              fontStretch: '100%',
              textTransform: 'uppercase',
              lineHeight: '.92',
              letterSpacing: '-.025em',
              color: '#fff',
            }}
          >
            Own a store?
            <br />
            Ride a bike?
            <br />
            Grow with us
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: $.grid3 ?? '', gap: '14px', width: '100%' }}>
            <button
              onClick={$.G_apply}
              style={{
                height: '76px',
                border: 'none',
                borderRadius: '16px',
                background: 'rgba(0,0,0,.18)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '0 16px 0 22px',
                cursor: 'pointer',
                fontSize: '17px',
                fontWeight: '700',
                transition: 'background .2s,transform .2s',
              }}
              className="scpa"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ animation: 'wzWiggle 2.6s infinite', flex: 'none' }}
              >
                <path d="M3 9l1.5-5h15L21 9M4 9v11h16V9M3 9h18M9 20v-6h6v6"></path>
              </svg>
              <span style={{ flex: '1', textAlign: 'left' }}>Become a vendor</span>
              <span
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '8px',
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FF4F00"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animation: 'wzNudge 1.6s infinite' }}
                >
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </span>
            </button>
            <button
              onClick={$.G_rideApply}
              style={{
                height: '76px',
                border: 'none',
                borderRadius: '16px',
                background: 'rgba(0,0,0,.18)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '0 16px 0 22px',
                cursor: 'pointer',
                fontSize: '17px',
                fontWeight: '700',
                transition: 'background .2s,transform .2s',
              }}
              className="scpa"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ animation: 'wzWiggle 2.6s infinite', flex: 'none' }}
              >
                <circle cx="6" cy="17" r="3"></circle>
                <circle cx="18" cy="17" r="3"></circle>
                <path d="M6 17l4-7h5l3 7M10 10 8 6H5M15 10l1-3h3"></path>
              </svg>
              <span style={{ flex: '1', textAlign: 'left' }}>Ride with Wheez</span>
              <span
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '8px',
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FF4F00"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animation: 'wzNudge 1.6s infinite' }}
                >
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </span>
            </button>
            <button
              onClick={$.G_status}
              style={{
                height: '76px',
                border: 'none',
                borderRadius: '16px',
                background: 'rgba(0,0,0,.18)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '0 16px 0 22px',
                cursor: 'pointer',
                fontSize: '17px',
                fontWeight: '700',
                transition: 'background .2s,transform .2s',
              }}
              className="scpa"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ animation: 'wzWiggle 2.6s infinite', flex: 'none' }}
              >
                <path d="M6 3h8l4 4v14H6z"></path>
                <path d="M14 3v4h4M9 12h6M9 16h6"></path>
              </svg>
              <span style={{ flex: '1', textAlign: 'left' }}>Check application</span>
              <span
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '8px',
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FF4F00"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animation: 'wzNudge 1.6s infinite' }}
                >
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
