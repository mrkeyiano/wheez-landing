// Screen: page "how"
export default function HowPage({ $ }) {
  return (
    <>
      <section
        style={{
          background: '#FAF9F7',
          padding: 'calc(86px + clamp(40px,6vw,80px)) clamp(20px,4vw,48px) clamp(64px,8vw,110px)',
          marginTop: '-86px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: '480px',
            height: '480px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,.1)',
            right: '-120px',
            top: '-100px',
          }}
        ></div>
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '24px',
          }}
        >
          <h1
            style={{
              margin: '0',
              fontSize: $.hero?.h1 ?? '',
              fontWeight: '800',
              fontStretch: '100%',
              textTransform: 'uppercase',
              lineHeight: '.92',
              letterSpacing: '-.025em',
              color: '#231F20',
              animation: 'wzUp .6s .1s both',
              textWrap: 'balance',
            }}
          >
            {'From cart to gate, '}
            <span style={{ color: '#FF4F00' }}>for less.</span>
          </h1>
          <p
            style={{
              margin: '0',
              fontSize: 'clamp(18px,2vw,22px)',
              lineHeight: '1.45',
              color: '#231F20',
              maxWidth: '640px',
              fontWeight: '500',
              animation: 'wzUp .6s .2s both',
            }}
          >
            Here's exactly what happens when you Wheez a cart.
          </p>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
              justifyContent: 'center',
              animation: 'wzUp .6s .3s both',
            }}
          >
            <button
              onClick={$.dl}
              style={{
                height: '56px',
                padding: '0 10px 0 22px',
                borderRadius: '13px',
                border: '2px solid #111',
                background: '#FFC72C',
                color: '#111',
                fontSize: '16.5px',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'transform .2s,box-shadow .2s',
              }}
              className="scpb"
            >
              Download the app
              <span
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '7px',
                  background: '#111',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flex: 'none',
                  animation: 'wzNudge 1.4s ease-in-out infinite',
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFC72C"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 6 6 6-6 6"></path>
                </svg>
              </span>
            </button>
          </div>
        </div>
      </section>
      <section
        style={{ background: '#FAF9F7', padding: $.pad ?? '', position: 'relative', overflow: 'hidden' }}
      >
        <div
          style={{
            maxWidth: '1180px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
              marginBottom: '12px',
              textAlign: 'center',
            }}
          >
            <h2
              style={{
                margin: '0',
                fontSize: $.h2 ?? '',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                lineHeight: '.92',
                letterSpacing: '-.025em',
                textWrap: 'balance',
              }}
            >
              {'The full '}
              <span style={{ color: '#FF0000' }}>journey</span>
            </h2>
            <p style={{ margin: '0', fontSize: '19px', maxWidth: '520px', color: '#3A3430' }}>
              Eight steps, straight from the app. Same cart, smaller bill.
            </p>
          </div>
          <div
            style={{
              background: '#FFC72C',
              borderRadius: '40px',
              padding: 'clamp(24px,4vw,56px)',
              display: 'flex',
              flexWrap: 'wrap',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'clamp(24px,4vw,64px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                flex: '1 1 300px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                zIndex: '1',
                maxWidth: '520px',
              }}
            >
              <span
                style={{
                  fontSize: 'clamp(90px,12vw,170px)',
                  fontWeight: '800',
                  lineHeight: '.8',
                  letterSpacing: '-.04em',
                  color: '#111',
                }}
              >
                01
              </span>
              <span
                style={{
                  fontSize: 'clamp(34px,4.4vw,60px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.92',
                  letterSpacing: '-.02em',
                  textWrap: 'balance',
                }}
              >
                Fill your cart.
              </span>
              <span style={{ fontSize: 'clamp(17px,1.5vw,20px)', lineHeight: '1.5', maxWidth: '420px' }}>
                Shop on Chowdeck, Glovo or Heyfood like you always do. Just don't check out.
              </span>
            </div>
            <div
              style={{
                flex: '0 1 auto',
                margin: '0 auto',
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                padding: '10px 30px',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: '380px',
                  height: '380px',
                  transform: 'translate(-50%,-50%)',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,.28)',
                }}
              ></div>
              <div
                style={{
                  width: '252px',
                  height: '520px',
                  flex: 'none',
                  background: '#1E1E1E',
                  borderRadius: '44px',
                  padding: '10px',
                  boxSizing: 'border-box',
                  boxShadow: '0 30px 60px rgba(0,0,0,.22)',
                  position: 'relative',
                  zIndex: '1',
                  transition: 'transform .35s',
                }}
                className="scpc"
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '35px',
                    background: '#F7F6F3',
                    overflow: 'hidden',
                    position: 'relative',
                    fontFamily: "'Poppins',sans-serif",
                    color: '#1E1E1E',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      height: '34px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0 22px',
                      fontSize: '11px',
                      fontWeight: '600',
                      flex: 'none',
                      position: 'relative',
                      zIndex: '2',
                    }}
                  >
                    <span>9:41</span>
                    <span
                      style={{ width: '70px', height: '20px', borderRadius: '12px', background: '#1E1E1E' }}
                    ></span>
                    <span>●●●</span>
                  </div>
                  <div
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '6px 14px 16px',
                      gap: '10px',
                      position: 'relative',
                      minHeight: '0',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <img
                        src="/assets/chowdeck.png"
                        alt=""
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '8px',
                          objectFit: 'contain',
                          background: '#fff',
                        }}
                      />
                      <span style={{ fontSize: '15px', fontWeight: '700' }}>Your cart</span>
                    </div>
                    <div
                      style={{
                        height: '96px',
                        borderRadius: '16px',
                        background: '#fff url(/assets/yakojeun.png) center/cover',
                        flex: 'none',
                      }}
                    ></div>
                    <span style={{ fontSize: '14px', fontWeight: '700' }}>Yakojeun</span>
                    <div
                      style={{
                        background: '#fff',
                        borderRadius: '14px',
                        padding: '10px 12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '7px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '11.5px',
                        }}
                      >
                        <span>2× Bibimbap</span>
                        <span style={{ fontWeight: '600' }}>₦4,200</span>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '11.5px',
                        }}
                      >
                        <span>2× Korean fried chicken</span>
                        <span style={{ fontWeight: '600' }}>₦3,400</span>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '11.5px',
                        }}
                      >
                        <span>1× Kimchi</span>
                        <span style={{ fontWeight: '600' }}>₦800</span>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '11.5px',
                        }}
                      >
                        <span>1× Iced barley tea</span>
                        <span style={{ fontWeight: '600' }}>₦1,000</span>
                      </div>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '13px',
                        fontWeight: '700',
                        padding: '0 2px',
                      }}
                    >
                      <span>Total incl. fees</span>
                      <span style={{ fontWeight: '600' }}>₦12,450</span>
                    </div>
                    <div
                      style={{
                        marginTop: 'auto',
                        height: '44px',
                        borderRadius: '14px',
                        background: '#1E1E1E',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '13px',
                        fontWeight: '600',
                        flex: 'none',
                      }}
                    >
                      Checkout · ₦12,450
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              background: '#C7B8E5',
              borderRadius: '40px',
              padding: 'clamp(24px,4vw,56px)',
              display: 'flex',
              flexWrap: 'wrap',
              flexDirection: 'row-reverse',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'clamp(24px,4vw,64px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                flex: '1 1 300px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                zIndex: '1',
                maxWidth: '520px',
              }}
            >
              <span
                style={{
                  fontSize: 'clamp(90px,12vw,170px)',
                  fontWeight: '800',
                  lineHeight: '.8',
                  letterSpacing: '-.04em',
                  color: '#111',
                }}
              >
                02
              </span>
              <span
                style={{
                  fontSize: 'clamp(34px,4.4vw,60px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.92',
                  letterSpacing: '-.02em',
                  textWrap: 'balance',
                }}
              >
                Open wheez.
              </span>
              <span style={{ fontSize: 'clamp(17px,1.5vw,20px)', lineHeight: '1.5', maxWidth: '420px' }}>
                Connect your app and we pull your cart, or upload a screenshot and we read it.
              </span>
            </div>
            <div
              style={{
                flex: '0 1 auto',
                margin: '0 auto',
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                padding: '10px 30px',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: '380px',
                  height: '380px',
                  transform: 'translate(-50%,-50%)',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,.28)',
                }}
              ></div>
              <div
                style={{
                  width: '252px',
                  height: '520px',
                  flex: 'none',
                  background: '#1E1E1E',
                  borderRadius: '44px',
                  padding: '10px',
                  boxSizing: 'border-box',
                  boxShadow: '0 30px 60px rgba(0,0,0,.22)',
                  position: 'relative',
                  zIndex: '1',
                  transition: 'transform .35s',
                }}
                className="scpc"
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '35px',
                    background: '#F7F6F3',
                    overflow: 'hidden',
                    position: 'relative',
                    fontFamily: "'Poppins',sans-serif",
                    color: '#1E1E1E',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      height: '34px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0 22px',
                      fontSize: '11px',
                      fontWeight: '600',
                      flex: 'none',
                      position: 'relative',
                      zIndex: '2',
                    }}
                  >
                    <span>9:41</span>
                    <span
                      style={{ width: '70px', height: '20px', borderRadius: '12px', background: '#1E1E1E' }}
                    ></span>
                    <span>●●●</span>
                  </div>
                  <div
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '6px 14px 16px',
                      gap: '10px',
                      position: 'relative',
                      minHeight: '0',
                    }}
                  >
                    <span style={{ fontSize: '17px', fontWeight: '700', lineHeight: '1.25' }}>
                      How do you want
                      <br />
                      to add your cart?
                    </span>
                    <div
                      style={{
                        background: '#fff',
                        border: '2px solid #F2622E',
                        borderRadius: '18px',
                        padding: '14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        animation: 'wzTap2 2s infinite',
                      }}
                    >
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <img
                          src="/assets/chowdeck.png"
                          alt=""
                          style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '10px',
                            objectFit: 'contain',
                            background: '#F7F6F3',
                          }}
                        />
                        <img
                          src="/assets/glovo.png"
                          alt=""
                          style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '10px',
                            objectFit: 'contain',
                            background: '#F7F6F3',
                          }}
                        />
                        <img
                          src="/assets/heyfood.png"
                          alt=""
                          style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '10px',
                            objectFit: 'contain',
                            background: '#F7F6F3',
                          }}
                        />
                      </div>
                      <span style={{ fontSize: '13.5px', fontWeight: '700' }}>Connect an app</span>
                      <span style={{ fontSize: '11px', color: '#8A8784' }}>
                        We pull your carts automatically
                      </span>
                    </div>
                    <div
                      style={{
                        background: '#fff',
                        borderRadius: '18px',
                        padding: '14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                      }}
                    >
                      <span
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '10px',
                          background: '#FFF1C7',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#1E1E1E"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="4" width="18" height="16" rx="3"></rect>
                          <circle cx="9" cy="10" r="2"></circle>
                          <path d="M21 16l-5-5-9 9"></path>
                        </svg>
                      </span>
                      <span style={{ fontSize: '13.5px', fontWeight: '700' }}>Upload a screenshot</span>
                      <span style={{ fontSize: '11px', color: '#8A8784' }}>We read it for you</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              background: '#3DB0E4',
              borderRadius: '40px',
              padding: 'clamp(24px,4vw,56px)',
              display: 'flex',
              flexWrap: 'wrap',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'clamp(24px,4vw,64px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                flex: '1 1 300px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                zIndex: '1',
                maxWidth: '520px',
              }}
            >
              <span
                style={{
                  fontSize: 'clamp(90px,12vw,170px)',
                  fontWeight: '800',
                  lineHeight: '.8',
                  letterSpacing: '-.04em',
                  color: '#111',
                }}
              >
                03
              </span>
              <span
                style={{
                  fontSize: 'clamp(34px,4.4vw,60px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.92',
                  letterSpacing: '-.02em',
                  textWrap: 'balance',
                }}
              >
                Get your wheez price.
              </span>
              <span style={{ fontSize: 'clamp(17px,1.5vw,20px)', lineHeight: '1.5', maxWidth: '420px' }}>
                See the app's price next to yours, and exactly how much you save.
              </span>
            </div>
            <div
              style={{
                flex: '0 1 auto',
                margin: '0 auto',
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                padding: '10px 30px',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: '380px',
                  height: '380px',
                  transform: 'translate(-50%,-50%)',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,.28)',
                }}
              ></div>
              <div
                style={{
                  width: '252px',
                  height: '520px',
                  flex: 'none',
                  background: '#1E1E1E',
                  borderRadius: '44px',
                  padding: '10px',
                  boxSizing: 'border-box',
                  boxShadow: '0 30px 60px rgba(0,0,0,.22)',
                  position: 'relative',
                  zIndex: '1',
                  transition: 'transform .35s',
                }}
                className="scpc"
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '35px',
                    background: '#F7F6F3',
                    overflow: 'hidden',
                    position: 'relative',
                    fontFamily: "'Poppins',sans-serif",
                    color: '#1E1E1E',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      height: '34px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0 22px',
                      fontSize: '11px',
                      fontWeight: '600',
                      flex: 'none',
                      position: 'relative',
                      zIndex: '2',
                    }}
                  >
                    <span>9:41</span>
                    <span
                      style={{ width: '70px', height: '20px', borderRadius: '12px', background: '#1E1E1E' }}
                    ></span>
                    <span>●●●</span>
                  </div>
                  <div
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '6px 14px 16px',
                      gap: '10px',
                      position: 'relative',
                      minHeight: '0',
                    }}
                  >
                    <span style={{ fontSize: '15px', fontWeight: '700' }}>Your wheez price</span>
                    <div
                      style={{
                        background: '#fff',
                        borderRadius: '16px',
                        padding: '12px',
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'center',
                      }}
                    >
                      <span
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '12px',
                          background: '#fff url(/assets/yakojeun.png) center/cover',
                          flex: 'none',
                        }}
                      ></span>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '13px', fontWeight: '700' }}>Yakojeun</span>
                        <span style={{ fontSize: '10.5px', color: '#8A8784' }}>6 items · from Chowdeck</span>
                      </div>
                    </div>
                    <div
                      style={{
                        background: '#fff',
                        borderRadius: '18px',
                        padding: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        position: 'relative',
                        marginTop: '6px',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          right: '12px',
                          top: '-12px',
                          background: '#5DAA7D',
                          color: '#fff',
                          fontSize: '11px',
                          fontWeight: '700',
                          padding: '5px 10px',
                          borderRadius: '999px',
                          transformOrigin: '50% 0',
                          animation: 'wzTagSwing 1.6s ease-in-out infinite',
                        }}
                      >
                        Save ₦1,850
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '11.5px',
                        }}
                      >
                        <span>
                          <span style={{ color: '#8A8784' }}>Chowdeck price</span>
                        </span>
                        <span style={{ fontWeight: '600' }}>
                          <s style={{ color: '#A8A4A0' }}>₦12,450</s>
                        </span>
                      </div>
                      <span style={{ fontSize: '11px', color: '#8A8784', marginTop: '6px' }}>You pay</span>
                      <span
                        style={{ fontSize: '32px', fontWeight: '800', color: '#F2622E', lineHeight: '1' }}
                      >
                        ₦10,600
                      </span>
                    </div>
                    <div
                      style={{
                        background: '#FFF1C7',
                        borderRadius: '12px',
                        padding: '9px 12px',
                        fontSize: '11px',
                        fontWeight: '600',
                      }}
                    >
                      Same store · same items · same address
                    </div>
                    <div
                      style={{
                        marginTop: 'auto',
                        height: '44px',
                        borderRadius: '14px',
                        background: '#F2622E',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '13px',
                        fontWeight: '600',
                        flex: 'none',
                      }}
                    >
                      Checkout
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              background: '#FF4F00',
              borderRadius: '40px',
              padding: 'clamp(24px,4vw,56px)',
              display: 'flex',
              flexWrap: 'wrap',
              flexDirection: 'row-reverse',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'clamp(24px,4vw,64px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                flex: '1 1 300px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                zIndex: '1',
                maxWidth: '520px',
              }}
            >
              <span
                style={{
                  fontSize: 'clamp(90px,12vw,170px)',
                  fontWeight: '800',
                  lineHeight: '.8',
                  letterSpacing: '-.04em',
                  color: '#111',
                }}
              >
                04
              </span>
              <span
                style={{
                  fontSize: 'clamp(34px,4.4vw,60px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.92',
                  letterSpacing: '-.02em',
                  textWrap: 'balance',
                }}
              >
                Pay securely.
              </span>
              <span style={{ fontSize: 'clamp(17px,1.5vw,20px)', lineHeight: '1.5', maxWidth: '420px' }}>
                Transfer to the secure account made just for your order, before the timer runs out.
              </span>
            </div>
            <div
              style={{
                flex: '0 1 auto',
                margin: '0 auto',
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                padding: '10px 30px',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: '380px',
                  height: '380px',
                  transform: 'translate(-50%,-50%)',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,.28)',
                }}
              ></div>
              <div
                style={{
                  width: '252px',
                  height: '520px',
                  flex: 'none',
                  background: '#1E1E1E',
                  borderRadius: '44px',
                  padding: '10px',
                  boxSizing: 'border-box',
                  boxShadow: '0 30px 60px rgba(0,0,0,.22)',
                  position: 'relative',
                  zIndex: '1',
                  transition: 'transform .35s',
                }}
                className="scpc"
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '35px',
                    background: '#F7F6F3',
                    overflow: 'hidden',
                    position: 'relative',
                    fontFamily: "'Poppins',sans-serif",
                    color: '#1E1E1E',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      height: '34px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0 22px',
                      fontSize: '11px',
                      fontWeight: '600',
                      flex: 'none',
                      position: 'relative',
                      zIndex: '2',
                    }}
                  >
                    <span>9:41</span>
                    <span
                      style={{ width: '70px', height: '20px', borderRadius: '12px', background: '#1E1E1E' }}
                    ></span>
                    <span>●●●</span>
                  </div>
                  <div
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '6px 14px 16px',
                      gap: '10px',
                      position: 'relative',
                      minHeight: '0',
                    }}
                  >
                    <span style={{ fontSize: '15px', fontWeight: '700' }}>Pay securely</span>
                    <div
                      style={{
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 0',
                      }}
                    >
                      <span style={{ fontSize: '11px', color: '#8A8784' }}>Amount to send</span>
                      <span style={{ fontSize: '30px', fontWeight: '800', lineHeight: '1' }}>₦10,600</span>
                      <span
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontSize: '10.5px',
                          fontWeight: '600',
                          background: '#E7F3EC',
                          color: '#2F7A50',
                          padding: '4px 10px',
                          borderRadius: '999px',
                        }}
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#2F7A50"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                          <path d="M8 11V8a4 4 0 0 1 8 0v3"></path>
                        </svg>
                        Secured payment
                      </span>
                    </div>
                    <div
                      style={{
                        background: '#fff',
                        borderRadius: '16px',
                        padding: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '9px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '11.5px',
                        }}
                      >
                        <span>
                          <span style={{ color: '#8A8784' }}>Account no.</span>
                        </span>
                        <span style={{ fontWeight: '600' }}>
                          {'9012482130 '}
                          <span style={{ color: '#F2622E' }}>Copy</span>
                        </span>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '11.5px',
                        }}
                      >
                        <span>
                          <span style={{ color: '#8A8784' }}>Account name</span>
                        </span>
                        <span style={{ fontWeight: '600' }}>Wheez · WZ-48213</span>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '11.5px',
                        }}
                      >
                        <span>
                          <span style={{ color: '#8A8784' }}>Order</span>
                        </span>
                        <span style={{ fontWeight: '600' }}>WZ-48213</span>
                      </div>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        background: '#FDE3D8',
                        borderRadius: '12px',
                        padding: '9px',
                        fontSize: '11.5px',
                        fontWeight: '600',
                      }}
                    >
                      {'Account expires in '}
                      <span style={{ color: '#E0551F', fontSize: '14px', fontWeight: '800' }}>29:41</span>
                    </div>
                    <div
                      style={{
                        marginTop: 'auto',
                        height: '44px',
                        borderRadius: '14px',
                        background: '#F2622E',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '13px',
                        fontWeight: '600',
                        flex: 'none',
                      }}
                    >
                      I've sent the money
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              background: '#FFC72C',
              borderRadius: '40px',
              padding: 'clamp(24px,4vw,56px)',
              display: 'flex',
              flexWrap: 'wrap',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'clamp(24px,4vw,64px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                flex: '1 1 300px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                zIndex: '1',
                maxWidth: '520px',
              }}
            >
              <span
                style={{
                  fontSize: 'clamp(90px,12vw,170px)',
                  fontWeight: '800',
                  lineHeight: '.8',
                  letterSpacing: '-.04em',
                  color: '#111',
                }}
              >
                05
              </span>
              <span
                style={{
                  fontSize: 'clamp(34px,4.4vw,60px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.92',
                  letterSpacing: '-.02em',
                  textWrap: 'balance',
                }}
              >
                The store confirms.
              </span>
              <span style={{ fontSize: 'clamp(17px,1.5vw,20px)', lineHeight: '1.5', maxWidth: '420px' }}>
                The store accepts your order. If it declines, you get a full refund.
              </span>
            </div>
            <div
              style={{
                flex: '0 1 auto',
                margin: '0 auto',
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                padding: '10px 30px',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: '380px',
                  height: '380px',
                  transform: 'translate(-50%,-50%)',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,.28)',
                }}
              ></div>
              <div
                style={{
                  width: '252px',
                  height: '520px',
                  flex: 'none',
                  background: '#1E1E1E',
                  borderRadius: '44px',
                  padding: '10px',
                  boxSizing: 'border-box',
                  boxShadow: '0 30px 60px rgba(0,0,0,.22)',
                  position: 'relative',
                  zIndex: '1',
                  transition: 'transform .35s',
                }}
                className="scpc"
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '35px',
                    background: '#F7F6F3',
                    overflow: 'hidden',
                    position: 'relative',
                    fontFamily: "'Poppins',sans-serif",
                    color: '#1E1E1E',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      height: '34px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0 22px',
                      fontSize: '11px',
                      fontWeight: '600',
                      flex: 'none',
                      position: 'relative',
                      zIndex: '2',
                    }}
                  >
                    <span>9:41</span>
                    <span
                      style={{ width: '70px', height: '20px', borderRadius: '12px', background: '#1E1E1E' }}
                    ></span>
                    <span>●●●</span>
                  </div>
                  <div
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '6px 14px 16px',
                      gap: '10px',
                      position: 'relative',
                      minHeight: '0',
                    }}
                  >
                    <div
                      style={{
                        flex: '1',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '12px',
                        textAlign: 'center',
                      }}
                    >
                      <span
                        style={{
                          width: '84px',
                          height: '84px',
                          borderRadius: '50%',
                          background: '#5DAA7D',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          animation: 'wzPop .6s both',
                        }}
                      >
                        <svg
                          width="44"
                          height="44"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span style={{ fontSize: '16px', fontWeight: '700', lineHeight: '1.3' }}>
                        Yakojeun accepted
                        <br />
                        your order
                      </span>
                      <span style={{ fontSize: '11px', color: '#8A8784' }}>Order WZ-48213</span>
                    </div>
                    <div
                      style={{
                        background: '#fff',
                        borderRadius: '16px',
                        padding: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          fontSize: '12px',
                          fontWeight: '600',
                        }}
                      >
                        <span
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            background: '#5DAA7D',
                            border: '2px solid #5DAA7D',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxSizing: 'border-box',
                            flex: 'none',
                          }}
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#fff"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        Payment received
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          fontSize: '12px',
                          fontWeight: '600',
                        }}
                      >
                        <span
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            background: '#5DAA7D',
                            border: '2px solid #5DAA7D',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxSizing: 'border-box',
                            flex: 'none',
                          }}
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#fff"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        Store accepted
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          fontSize: '12px',
                          fontWeight: '600',
                        }}
                      >
                        <span
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            background: '#fff',
                            border: '2px solid #E6E3DF',
                            borderTopColor: '#F2622E',
                            animation: 'wzSpin .9s linear infinite',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxSizing: 'border-box',
                            flex: 'none',
                          }}
                        ></span>
                        Finding a rider
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              background: '#C7B8E5',
              borderRadius: '40px',
              padding: 'clamp(24px,4vw,56px)',
              display: 'flex',
              flexWrap: 'wrap',
              flexDirection: 'row-reverse',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'clamp(24px,4vw,64px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                flex: '1 1 300px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                zIndex: '1',
                maxWidth: '520px',
              }}
            >
              <span
                style={{
                  fontSize: 'clamp(90px,12vw,170px)',
                  fontWeight: '800',
                  lineHeight: '.8',
                  letterSpacing: '-.04em',
                  color: '#111',
                }}
              >
                06
              </span>
              <span
                style={{
                  fontSize: 'clamp(34px,4.4vw,60px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.92',
                  letterSpacing: '-.02em',
                  textWrap: 'balance',
                }}
              >
                We find your rider.
              </span>
              <span style={{ fontSize: 'clamp(17px,1.5vw,20px)', lineHeight: '1.5', maxWidth: '420px' }}>
                The closest, best-priced courier from our delivery partners.
              </span>
            </div>
            <div
              style={{
                flex: '0 1 auto',
                margin: '0 auto',
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                padding: '10px 30px',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: '380px',
                  height: '380px',
                  transform: 'translate(-50%,-50%)',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,.28)',
                }}
              ></div>
              <div
                style={{
                  width: '252px',
                  height: '520px',
                  flex: 'none',
                  background: '#1E1E1E',
                  borderRadius: '44px',
                  padding: '10px',
                  boxSizing: 'border-box',
                  boxShadow: '0 30px 60px rgba(0,0,0,.22)',
                  position: 'relative',
                  zIndex: '1',
                  transition: 'transform .35s',
                }}
                className="scpc"
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '35px',
                    background: '#F7F6F3',
                    overflow: 'hidden',
                    position: 'relative',
                    fontFamily: "'Poppins',sans-serif",
                    color: '#1E1E1E',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      height: '34px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0 22px',
                      fontSize: '11px',
                      fontWeight: '600',
                      flex: 'none',
                      position: 'relative',
                      zIndex: '2',
                    }}
                  >
                    <span>9:41</span>
                    <span
                      style={{ width: '70px', height: '20px', borderRadius: '12px', background: '#1E1E1E' }}
                    ></span>
                    <span>●●●</span>
                  </div>
                  <div
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '6px 14px 16px',
                      gap: '10px',
                      position: 'relative',
                      minHeight: '0',
                    }}
                  >
                    <span style={{ fontSize: '15px', fontWeight: '700' }}>Finding your rider…</span>
                    <div
                      style={{
                        flex: '1',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          width: '150px',
                          height: '150px',
                          borderRadius: '50%',
                          background: '#F2622E',
                          opacity: '0',
                          animation: 'wzRadar2 2.1s 0s infinite',
                        }}
                      ></span>
                      <span
                        style={{
                          position: 'absolute',
                          width: '150px',
                          height: '150px',
                          borderRadius: '50%',
                          background: '#F2622E',
                          opacity: '0',
                          animation: 'wzRadar2 2.1s 0.7s infinite',
                        }}
                      ></span>
                      <span
                        style={{
                          position: 'absolute',
                          width: '150px',
                          height: '150px',
                          borderRadius: '50%',
                          background: '#F2622E',
                          opacity: '0',
                          animation: 'wzRadar2 2.1s 1.4s infinite',
                        }}
                      ></span>
                      <span
                        style={{
                          width: '62px',
                          height: '62px',
                          borderRadius: '50%',
                          background: '#F2622E',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          position: 'relative',
                        }}
                      >
                        <svg
                          width="32"
                          height="32"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="5.5" cy="17" r="3"></circle>
                          <circle cx="18.5" cy="17" r="3"></circle>
                          <path d="M5.5 17l4-7h5l4 7M9.5 10L8 6H5.5M14.5 10l1.5-4h2.5"></path>
                        </svg>
                      </span>
                    </div>
                    <div
                      style={{
                        background: '#fff',
                        borderRadius: '16px',
                        padding: '12px',
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'center',
                        animation: 'wzUp .6s 1s both',
                      }}
                    >
                      <span
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          background: '#FFC83D',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '13px',
                          fontWeight: '700',
                          flex: 'none',
                        }}
                      >
                        TA
                      </span>
                      <div style={{ display: 'flex', flexDirection: 'column', flex: '1' }}>
                        <span style={{ fontSize: '13px', fontWeight: '700' }}>Tunde A.</span>
                        <span style={{ fontSize: '10.5px', color: '#8A8784' }}>Honda CG 125 · ★ 4.8</span>
                      </div>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: '700',
                          color: '#2F7A50',
                          background: '#E7F3EC',
                          padding: '4px 8px',
                          borderRadius: '999px',
                        }}
                      >
                        Assigned
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              background: '#3DB0E4',
              borderRadius: '40px',
              padding: 'clamp(24px,4vw,56px)',
              display: 'flex',
              flexWrap: 'wrap',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'clamp(24px,4vw,64px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                flex: '1 1 300px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                zIndex: '1',
                maxWidth: '520px',
              }}
            >
              <span
                style={{
                  fontSize: 'clamp(90px,12vw,170px)',
                  fontWeight: '800',
                  lineHeight: '.8',
                  letterSpacing: '-.04em',
                  color: '#111',
                }}
              >
                07
              </span>
              <span
                style={{
                  fontSize: 'clamp(34px,4.4vw,60px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.92',
                  letterSpacing: '-.02em',
                  textWrap: 'balance',
                }}
              >
                Track it live.
              </span>
              <span style={{ fontSize: 'clamp(17px,1.5vw,20px)', lineHeight: '1.5', maxWidth: '420px' }}>
                Rider details and a live map, all the way to your gate.
              </span>
            </div>
            <div
              style={{
                flex: '0 1 auto',
                margin: '0 auto',
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                padding: '10px 30px',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: '380px',
                  height: '380px',
                  transform: 'translate(-50%,-50%)',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,.28)',
                }}
              ></div>
              <div
                style={{
                  width: '252px',
                  height: '520px',
                  flex: 'none',
                  background: '#1E1E1E',
                  borderRadius: '44px',
                  padding: '10px',
                  boxSizing: 'border-box',
                  boxShadow: '0 30px 60px rgba(0,0,0,.22)',
                  position: 'relative',
                  zIndex: '1',
                  transition: 'transform .35s',
                }}
                className="scpc"
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '35px',
                    background: '#F7F6F3',
                    overflow: 'hidden',
                    position: 'relative',
                    fontFamily: "'Poppins',sans-serif",
                    color: '#1E1E1E',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      height: '34px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0 22px',
                      fontSize: '11px',
                      fontWeight: '600',
                      flex: 'none',
                      position: 'relative',
                      zIndex: '2',
                    }}
                  >
                    <span>9:41</span>
                    <span
                      style={{ width: '70px', height: '20px', borderRadius: '12px', background: '#1E1E1E' }}
                    ></span>
                    <span>●●●</span>
                  </div>
                  <div
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '6px 14px 16px',
                      gap: '10px',
                      position: 'relative',
                      minHeight: '0',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        inset: '-34px 0 0',
                        background: '#EDEBE7',
                        backgroundImage:
                          'linear-gradient(#fff 5px,transparent 5px),linear-gradient(90deg,#fff 5px,transparent 5px)',
                        backgroundSize: '58px 48px',
                      }}
                    ></div>
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
                    >
                      <path
                        d="M18 78 L18 40 L62 40 L76 20"
                        fill="none"
                        stroke="#F2622E"
                        strokeWidth="1.6"
                        strokeDasharray="3 2"
                      ></path>
                    </svg>
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      style={{
                        position: 'absolute',
                        left: '76%',
                        top: '20%',
                        transform: 'translate(-50%,-100%)',
                      }}
                    >
                      <path
                        d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"
                        fill="#F2622E"
                        stroke="#1E1E1E"
                        strokeWidth="1.4"
                      ></path>
                      <circle cx="12" cy="10" r="2.6" fill="#fff"></circle>
                    </svg>
                    <span
                      style={{
                        position: 'absolute',
                        left: '40px',
                        top: '367px',
                        width: '30px',
                        height: '30px',
                        margin: '-15px 0 0 -15px',
                        borderRadius: '50%',
                        background: '#1E1E1E',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        animation: 'wzRoute2 6s ease-in-out infinite alternate',
                        willChange: 'transform',
                        boxShadow: '0 0 0 6px rgba(30,30,30,.15)',
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="5.5" cy="17" r="3"></circle>
                        <circle cx="18.5" cy="17" r="3"></circle>
                        <path d="M5.5 17l4-7h5l4 7M9.5 10L8 6H5.5M14.5 10l1.5-4h2.5"></path>
                      </svg>
                    </span>
                    <div
                      style={{
                        marginTop: 'auto',
                        position: 'relative',
                        background: '#fff',
                        borderRadius: '18px',
                        padding: '14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        boxShadow: '0 -6px 20px rgba(0,0,0,.08)',
                      }}
                    >
                      <span style={{ fontSize: '11px', color: '#8A8784' }}>Arriving in</span>
                      <span style={{ fontSize: '22px', fontWeight: '800', lineHeight: '1' }}>12 min</span>
                      <div
                        style={{
                          height: '6px',
                          borderRadius: '3px',
                          background: '#F1EFEC',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{ width: '64%', height: '100%', background: '#F2622E', borderRadius: '3px' }}
                        ></div>
                      </div>
                      <span style={{ fontSize: '11.5px', fontWeight: '600' }}>
                        Tunde is on the way · Yakojeun
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              background: '#FF4F00',
              borderRadius: '40px',
              padding: 'clamp(24px,4vw,56px)',
              display: 'flex',
              flexWrap: 'wrap',
              flexDirection: 'row-reverse',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'clamp(24px,4vw,64px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                flex: '1 1 300px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                zIndex: '1',
                maxWidth: '520px',
              }}
            >
              <span
                style={{
                  fontSize: 'clamp(90px,12vw,170px)',
                  fontWeight: '800',
                  lineHeight: '.8',
                  letterSpacing: '-.04em',
                  color: '#111',
                }}
              >
                08
              </span>
              <span
                style={{
                  fontSize: 'clamp(34px,4.4vw,60px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.92',
                  letterSpacing: '-.02em',
                  textWrap: 'balance',
                }}
              >
                Delivered.
              </span>
              <span style={{ fontSize: 'clamp(17px,1.5vw,20px)', lineHeight: '1.5', maxWidth: '420px' }}>
                Enjoy. Then check how much you saved.
              </span>
            </div>
            <div
              style={{
                flex: '0 1 auto',
                margin: '0 auto',
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                padding: '10px 30px',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: '380px',
                  height: '380px',
                  transform: 'translate(-50%,-50%)',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,.28)',
                }}
              ></div>
              <div
                style={{
                  width: '252px',
                  height: '520px',
                  flex: 'none',
                  background: '#1E1E1E',
                  borderRadius: '44px',
                  padding: '10px',
                  boxSizing: 'border-box',
                  boxShadow: '0 30px 60px rgba(0,0,0,.22)',
                  position: 'relative',
                  zIndex: '1',
                  transition: 'transform .35s',
                }}
                className="scpc"
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '35px',
                    background: '#F7F6F3',
                    overflow: 'hidden',
                    position: 'relative',
                    fontFamily: "'Poppins',sans-serif",
                    color: '#1E1E1E',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      height: '34px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0 22px',
                      fontSize: '11px',
                      fontWeight: '600',
                      flex: 'none',
                      position: 'relative',
                      zIndex: '2',
                    }}
                  >
                    <span>9:41</span>
                    <span
                      style={{ width: '70px', height: '20px', borderRadius: '12px', background: '#1E1E1E' }}
                    ></span>
                    <span>●●●</span>
                  </div>
                  <div
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '6px 14px 16px',
                      gap: '10px',
                      position: 'relative',
                      minHeight: '0',
                    }}
                  >
                    <div
                      style={{
                        flex: '1',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '12px',
                        textAlign: 'center',
                        position: 'relative',
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          left: '10%',
                          top: '12%',
                          width: '9px',
                          height: '9px',
                          borderRadius: '2px',
                          background: '#F2622E',
                          animation: 'wzFloat 2s ease-in-out infinite',
                          '--r': '0deg',
                        }}
                      ></span>
                      <span
                        style={{
                          position: 'absolute',
                          left: '25%',
                          top: '22%',
                          width: '9px',
                          height: '9px',
                          borderRadius: '50%',
                          background: '#FFC83D',
                          animation: 'wzFloat 2.3s ease-in-out infinite',
                          '--r': '30deg',
                        }}
                      ></span>
                      <span
                        style={{
                          position: 'absolute',
                          left: '40%',
                          top: '32%',
                          width: '9px',
                          height: '9px',
                          borderRadius: '2px',
                          background: '#5DAA7D',
                          animation: 'wzFloat 2.6s ease-in-out infinite',
                          '--r': '60deg',
                        }}
                      ></span>
                      <span
                        style={{
                          position: 'absolute',
                          left: '55%',
                          top: '12%',
                          width: '9px',
                          height: '9px',
                          borderRadius: '50%',
                          background: '#C7B8E5',
                          animation: 'wzFloat 2.9s ease-in-out infinite',
                          '--r': '90deg',
                        }}
                      ></span>
                      <span
                        style={{
                          position: 'absolute',
                          left: '70%',
                          top: '22%',
                          width: '9px',
                          height: '9px',
                          borderRadius: '2px',
                          background: '#3DB0E4',
                          animation: 'wzFloat 3.2s ease-in-out infinite',
                          '--r': '120deg',
                        }}
                      ></span>
                      <span
                        style={{
                          position: 'absolute',
                          left: '85%',
                          top: '32%',
                          width: '9px',
                          height: '9px',
                          borderRadius: '50%',
                          background: '#F2622E',
                          animation: 'wzFloat 3.5s ease-in-out infinite',
                          '--r': '150deg',
                        }}
                      ></span>
                      <span
                        style={{
                          width: '84px',
                          height: '84px',
                          borderRadius: '50%',
                          background: '#1E1E1E',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          animation: 'wzPop .6s both',
                        }}
                      >
                        <svg
                          width="44"
                          height="44"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#FFC83D"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span style={{ fontSize: '20px', fontWeight: '800' }}>Delivered!</span>
                      <span style={{ fontSize: '12px', color: '#5C5955' }}>Enjoy your Yakojeun.</span>
                    </div>
                    <div
                      style={{
                        background: '#5DAA7D',
                        color: '#fff',
                        borderRadius: '18px',
                        padding: '14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2px',
                        alignItems: 'center',
                      }}
                    >
                      <span style={{ fontSize: '11px' }}>You saved on this order</span>
                      <span style={{ fontSize: '26px', fontWeight: '800' }}>₦1,850</span>
                    </div>
                    <div
                      style={{
                        marginTop: 'auto',
                        height: '44px',
                        borderRadius: '14px',
                        background: '#1E1E1E',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '13px',
                        fontWeight: '600',
                        flex: 'none',
                      }}
                    >
                      Rate your order
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{ background: '#FFC72C', padding: $.pad ?? '', position: 'relative', overflow: 'hidden' }}
      >
        <div
          style={{
            maxWidth: '1180px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(28px,4vw,48px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
              textAlign: 'center',
            }}
          >
            <h2
              style={{
                margin: '0',
                fontSize: $.h2 ?? '',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                lineHeight: '.92',
                letterSpacing: '-.025em',
                textWrap: 'balance',
              }}
            >
              {'Two ways '}
              <span style={{ color: '#FF0000' }}>to wheez</span>
            </h2>
            <p style={{ margin: '0', fontSize: '19px', maxWidth: '520px' }}>
              Pick whichever is easier. Same discount either way, and your password is never shared.
            </p>
          </div>
          <div
            style={{
              position: 'relative',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,400px),1fr))',
              gap: 'clamp(20px,3vw,36px)',
            }}
          >
            <div
              style={{
                background: '#231F20',
                color: '#fff',
                borderRadius: '36px',
                padding: 'clamp(24px,3.5vw,40px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                transform: 'rotate(-1deg)',
                transition: 'transform .3s',
              }}
              className="scpd"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    fontSize: '13px',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '.08em',
                    background: '#FF0000',
                    padding: '7px 14px',
                    borderRadius: '999px',
                  }}
                >
                  Option 1
                </span>
                <span style={{ fontSize: '13px', fontWeight: '700', color: '#FFC72C' }}>Fastest</span>
              </div>
              <span
                style={{
                  fontSize: 'clamp(38px,4.6vw,62px)',
                  fontWeight: '800',
                  textTransform: 'uppercase',
                  lineHeight: '.9',
                  letterSpacing: '-.02em',
                }}
              >
                Connect
                <br />
                your app
              </span>
              <div
                style={{ height: '260px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <div
                  style={{
                    width: '200px',
                    height: '200px',
                    position: 'relative',
                    borderRadius: '50%',
                    border: '2px dashed rgba(255,255,255,.25)',
                  }}
                >
                  <div
                    style={{ position: 'absolute', inset: '0', animation: 'wzOrbit2 14s linear infinite' }}
                  >
                    <div style={{ position: 'absolute', inset: '0', transform: 'rotate(0deg)' }}>
                      <div
                        style={{
                          position: 'absolute',
                          left: '50%',
                          top: '-29px',
                          marginLeft: '-29px',
                          width: '58px',
                          height: '58px',
                          transform: 'rotate(-0deg)',
                        }}
                      >
                        <img
                          src="/assets/chowdeck.png"
                          alt="chowdeck"
                          style={{
                            width: '58px',
                            height: '58px',
                            borderRadius: '18px',
                            objectFit: 'contain',
                            background: '#fff',
                            boxShadow: '0 8px 20px rgba(0,0,0,.25)',
                            animation: 'wzUnorbit2 14s linear infinite',
                          }}
                        />
                      </div>
                    </div>
                    <div style={{ position: 'absolute', inset: '0', transform: 'rotate(120deg)' }}>
                      <div
                        style={{
                          position: 'absolute',
                          left: '50%',
                          top: '-29px',
                          marginLeft: '-29px',
                          width: '58px',
                          height: '58px',
                          transform: 'rotate(-120deg)',
                        }}
                      >
                        <img
                          src="/assets/glovo.png"
                          alt="glovo"
                          style={{
                            width: '58px',
                            height: '58px',
                            borderRadius: '18px',
                            objectFit: 'contain',
                            background: '#fff',
                            boxShadow: '0 8px 20px rgba(0,0,0,.25)',
                            animation: 'wzUnorbit2 14s linear infinite',
                          }}
                        />
                      </div>
                    </div>
                    <div style={{ position: 'absolute', inset: '0', transform: 'rotate(240deg)' }}>
                      <div
                        style={{
                          position: 'absolute',
                          left: '50%',
                          top: '-29px',
                          marginLeft: '-29px',
                          width: '58px',
                          height: '58px',
                          transform: 'rotate(-240deg)',
                        }}
                      >
                        <img
                          src="/assets/heyfood.png"
                          alt="heyfood"
                          style={{
                            width: '58px',
                            height: '58px',
                            borderRadius: '18px',
                            objectFit: 'contain',
                            background: '#fff',
                            boxShadow: '0 8px 20px rgba(0,0,0,.25)',
                            animation: 'wzUnorbit2 14s linear infinite',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '50%',
                      width: '88px',
                      height: '88px',
                      margin: '-44px 0 0 -44px',
                      borderRadius: '26px',
                      background: '#FF0000',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      animation: 'wzPulse 2.4s infinite',
                    }}
                  >
                    <img src="/assets/wheez-w-white.png" alt="wheez" style={{ width: '54px' }} />
                  </div>
                </div>
              </div>
              <p style={{ margin: '0', fontSize: '17px', lineHeight: '1.5', color: '#E2DDD8' }}>
                Approve once and your carts show up in wheez on their own, ready to discount.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div
                  style={{
                    background: 'rgba(255,255,255,.08)',
                    borderRadius: '18px',
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12.5px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                      opacity: '.75',
                    }}
                  >
                    Setup
                  </span>
                  <span style={{ fontSize: '20px', fontWeight: '800', lineHeight: '1.1' }}>
                    One-time approval
                  </span>
                </div>
                <div
                  style={{
                    background: 'rgba(255,255,255,.08)',
                    borderRadius: '18px',
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12.5px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                      opacity: '.75',
                    }}
                  >
                    Speed
                  </span>
                  <span style={{ fontSize: '20px', fontWeight: '800', lineHeight: '1.1' }}>Instant</span>
                </div>
                <div
                  style={{
                    background: 'rgba(255,255,255,.08)',
                    borderRadius: '18px',
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12.5px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                      opacity: '.75',
                    }}
                  >
                    Best for
                  </span>
                  <span style={{ fontSize: '20px', fontWeight: '800', lineHeight: '1.1' }}>
                    Regular orders
                  </span>
                </div>
                <div
                  style={{
                    background: 'rgba(255,255,255,.08)',
                    borderRadius: '18px',
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12.5px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                      opacity: '.75',
                    }}
                  >
                    Password
                  </span>
                  <span style={{ fontSize: '20px', fontWeight: '800', lineHeight: '1.1' }}>Never shared</span>
                </div>
              </div>
            </div>
            <div
              style={{
                background: '#C7B8E5',
                color: '#111',
                borderRadius: '36px',
                padding: 'clamp(24px,3.5vw,40px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                transform: 'rotate(1deg)',
                transition: 'transform .3s',
              }}
              className="scpd"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    fontSize: '13px',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '.08em',
                    background: '#111',
                    color: '#fff',
                    padding: '7px 14px',
                    borderRadius: '999px',
                  }}
                >
                  Option 2
                </span>
                <span style={{ fontSize: '13px', fontWeight: '700', color: '#8E1F55' }}>No setup</span>
              </div>
              <span
                style={{
                  fontSize: 'clamp(38px,4.6vw,62px)',
                  fontWeight: '800',
                  textTransform: 'uppercase',
                  lineHeight: '.9',
                  letterSpacing: '-.02em',
                }}
              >
                Upload a<br />
                screenshot
              </span>
              <div
                style={{
                  height: '260px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '18px',
                }}
              >
                <div
                  style={{
                    width: '150px',
                    height: '230px',
                    background: '#fff',
                    borderRadius: '22px',
                    border: '3px solid #111',
                    padding: '14px 12px',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    position: 'relative',
                    overflow: 'hidden',
                    transform: 'rotate(-6deg)',
                    flex: 'none',
                    fontFamily: "'Poppins',sans-serif",
                  }}
                >
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <img
                      src="/assets/heyfood.png"
                      alt=""
                      style={{ width: '20px', height: '20px', borderRadius: '6px', objectFit: 'contain' }}
                    />
                    <span style={{ fontSize: '10px', fontWeight: '700' }}>Suya Spot</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9.5px' }}>
                    <span>Beef suya</span>
                    <b>₦3,800</b>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9.5px' }}>
                    <span>Chicken suya</span>
                    <b>₦1,800</b>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9.5px' }}>
                    <span>Delivery</span>
                    <b>₦900</b>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9.5px' }}>
                    <span>Service</span>
                    <b>₦300</b>
                  </div>
                  <div
                    style={{
                      borderTop: '1.5px dashed #ccc',
                      paddingTop: '6px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '10.5px',
                      fontWeight: '700',
                    }}
                  >
                    <span>Total</span>
                    <span>₦8,000</span>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      left: '0',
                      right: '0',
                      height: '3px',
                      background: '#FF0000',
                      boxShadow: '0 0 14px 4px rgba(255,0,0,.45)',
                      animation: 'wzScan2 2.6s ease-in-out infinite',
                    }}
                  ></div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    fontFamily: "'Poppins',sans-serif",
                  }}
                >
                  <span
                    style={{
                      background: '#111',
                      color: '#fff',
                      fontSize: '12px',
                      fontWeight: '600',
                      padding: '8px 12px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      animation: 'wzBounce 2s infinite',
                    }}
                  >
                    <span
                      style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        border: '2px solid rgba(255,255,255,.3)',
                        borderTopColor: '#fff',
                        animation: 'wzSpin .8s linear infinite',
                      }}
                    ></span>
                    Reading your cart…
                  </span>
                  <span
                    style={{
                      background: '#fff',
                      fontSize: '12px',
                      fontWeight: '700',
                      padding: '8px 12px',
                      borderRadius: '12px',
                      border: '2px solid #111',
                    }}
                  >
                    You pay ₦6,800
                  </span>
                </div>
              </div>
              <p style={{ margin: '0', fontSize: '17px', lineHeight: '1.5' }}>
                Snap your cart from any app. We read it and send you a price, usually within minutes.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div
                  style={{
                    background: 'rgba(255,255,255,.55)',
                    borderRadius: '18px',
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12.5px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                      opacity: '.75',
                    }}
                  >
                    Setup
                  </span>
                  <span style={{ fontSize: '20px', fontWeight: '800', lineHeight: '1.1' }}>None</span>
                </div>
                <div
                  style={{
                    background: 'rgba(255,255,255,.55)',
                    borderRadius: '18px',
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12.5px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                      opacity: '.75',
                    }}
                  >
                    Speed
                  </span>
                  <span style={{ fontSize: '20px', fontWeight: '800', lineHeight: '1.1' }}>
                    A few minutes
                  </span>
                </div>
                <div
                  style={{
                    background: 'rgba(255,255,255,.55)',
                    borderRadius: '18px',
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12.5px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                      opacity: '.75',
                    }}
                  >
                    Best for
                  </span>
                  <span style={{ fontSize: '20px', fontWeight: '800', lineHeight: '1.1' }}>Trying wheez</span>
                </div>
                <div
                  style={{
                    background: 'rgba(255,255,255,.55)',
                    borderRadius: '18px',
                    padding: '14px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12.5px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '.06em',
                      opacity: '.75',
                    }}
                  >
                    Password
                  </span>
                  <span style={{ fontSize: '20px', fontWeight: '800', lineHeight: '1.1' }}>Never shared</span>
                </div>
              </div>
            </div>
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: '96px',
                height: '96px',
                margin: '-48px 0 0 -48px',
                zIndex: '3',
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  width: '96px',
                  height: '96px',
                  borderRadius: '50%',
                  background: '#FF0000',
                  border: '4px solid #FFC72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: '34px',
                  fontWeight: '800',
                  animation: 'wzWiggle 2.4s ease-in-out infinite',
                }}
              >
                VS
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{ background: '#FF4F00', padding: $.pad ?? '', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '24px',
              textAlign: 'center',
            }}
          >
            <h2
              style={{
                margin: '0',
                fontSize: $.h2 ?? '',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                lineHeight: '.92',
                letterSpacing: '-.025em',
                color: '#fff',
                textAlign: 'center',
                textWrap: 'balance',
              }}
            >
              {'Ready to '}
              <span style={{ color: '#FFC72C' }}>wheez</span>
              {' your first cart?'}
            </h2>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                onClick={$.play}
                style={{
                  height: '54px',
                  padding: '0 18px 0 14px',
                  borderRadius: '12px',
                  background: '#111',
                  color: '#fff',
                  border: '2px solid #111',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  cursor: 'pointer',
                  transition: 'transform .2s',
                }}
                className="scpe"
              >
                <span style={{ display: 'flex', animation: 'wzBounce 2s ease-in-out infinite' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24">
                    <path
                      d="M4 3.5v17c0 .6.6.9 1.1.6l14.6-8.5c.5-.3.5-.9 0-1.2L5.1 2.9C4.6 2.6 4 2.9 4 3.5z"
                      fill="#FFC72C"
                    ></path>
                    <path d="M4 3.5 13.5 12 4 20.5" fill="none" stroke="#0E7A45" strokeWidth="1.6"></path>
                  </svg>
                </span>
                <span
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    lineHeight: '1.05',
                  }}
                >
                  <span style={{ fontSize: '10.5px', fontWeight: '500' }}>GET IT ON</span>
                  <span style={{ fontSize: '17px', fontWeight: '800' }}>Google Play</span>
                </span>
              </button>
              <button
                onClick={$.ios}
                style={{
                  height: '54px',
                  padding: '0 18px 0 14px',
                  borderRadius: '12px',
                  background: '#111',
                  color: '#fff',
                  border: '2px solid #111',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  cursor: 'pointer',
                  transition: 'transform .2s',
                }}
                className="scpf"
              >
                <span style={{ display: 'flex', animation: 'wzBounce 2s ease-in-out .3s infinite' }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16.5 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.9-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.5-1-2.5-3.7zM14.2 5.6c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3z"></path>
                  </svg>
                </span>
                <span
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    lineHeight: '1.05',
                  }}
                >
                  <span style={{ fontSize: '10.5px', fontWeight: '500' }}>Download on the</span>
                  <span style={{ fontSize: '17px', fontWeight: '800' }}>App Store</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
