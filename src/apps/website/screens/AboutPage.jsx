// Screen: page "about"
export default function AboutPage({ $ }) {
  return (
    <>
      <section
        style={{
          background: '#FF4F00',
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
              color: '#fff',
              animation: 'wzUp .6s .1s both',
              textWrap: 'balance',
            }}
          >
            {'We built wheez because '}
            <span style={{ color: '#FFC72C' }}>delivery</span>
            {' got expensive.'}
          </h1>
          <p
            style={{
              margin: '0',
              fontSize: 'clamp(18px,2vw,22px)',
              lineHeight: '1.45',
              color: '#fff',
              maxWidth: '640px',
              fontWeight: '500',
              animation: 'wzUp .6s .2s both',
            }}
          >
            Order through a delivery app and the same meal often arrives smaller, at a higher price than you
            would pay walking into the restaurant. Groceries and essentials carry the same quiet markup, all
            before service and delivery fees are added. Wheez closes that gap, so you keep the apps and stores
            you love and pay what things should actually cost.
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
                background: '#111',
                color: '#fff',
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
                  background: '#fff',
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
                  stroke="#111"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 6 6 6-6 6"></path>
                </svg>
              </span>
            </button>
            <button
              onClick={$.G_apply}
              style={{
                alignSelf: 'flex-start',
                height: '56px',
                padding: '0 10px 0 22px',
                borderRadius: '13px',
                border: '2px solid #111',
                background: '#fff',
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
              Become a vendor
              <span
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '7px',
                  background: '#fff',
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
                  stroke="#111"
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
        style={{
          background: '#111',
          color: '#fff',
          padding: 'clamp(70px,9vw,130px) clamp(20px,4vw,48px)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: '520px',
            height: '520px',
            borderRadius: '50%',
            border: '2px dashed rgba(255,199,44,.25)',
            left: '-180px',
            bottom: '-220px',
          }}
        ></div>
        <div
          style={{
            position: 'absolute',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'rgba(255,0,0,.18)',
            right: '-80px',
            top: '-90px',
          }}
        ></div>
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(40px,6vw,72px)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', maxWidth: '1000px' }}>
            <span
              style={{
                alignSelf: 'flex-start',
                background: '#FFC72C',
                color: '#111',
                borderRadius: '999px',
                padding: '10px 18px',
                fontWeight: '800',
                fontSize: '15px',
                textTransform: 'uppercase',
                letterSpacing: '.06em',
                transform: 'rotate(-2deg)',
              }}
            >
              Our mission
            </span>
            <h2
              style={{
                margin: '0',
                fontSize: 'clamp(44px,7vw,108px)',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                lineHeight: '.9',
                letterSpacing: '-.03em',
                textWrap: 'balance',
              }}
            >
              {'Make everyday delivery '}
              <span
                style={{
                  background: '#FF0000',
                  color: '#fff',
                  padding: '0 .14em',
                  borderRadius: '.12em',
                  display: 'inline-block',
                  transform: 'rotate(-1.5deg)',
                }}
              >
                cheaper
              </span>
              {' for '}
              <span style={{ color: '#FFC72C' }}>everyone.</span>
            </h2>
            <p
              style={{
                margin: '0',
                fontSize: 'clamp(18px,1.8vw,22px)',
                lineHeight: '1.5',
                color: '#E2DDD8',
                maxWidth: '720px',
              }}
            >
              Food, groceries and pharmacy, without asking anyone to change the apps and stores they already
              love.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: $.grid3 ?? '', gap: '20px' }}>
            <div
              style={{
                background: '#FFC72C',
                borderRadius: '28px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                color: '#111',
                transform: 'rotate(-1.5deg)',
                transition: 'transform .3s',
                animation: 'wzUp .6s 0s both',
              }}
              className="scpl"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '18px',
                    background: '#111',
                    color: '#FFC72C',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    style={{ animation: 'wzFloat 3.6s ease-in-out infinite' }}
                  >
                    <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"></path>
                  </svg>
                </span>
                <span
                  style={{
                    fontSize: 'clamp(44px,5vw,64px)',
                    fontWeight: '800',
                    fontStretch: '100%',
                    lineHeight: '.8',
                    opacity: '.25',
                  }}
                >
                  01
                </span>
              </div>
              <span
                style={{
                  fontSize: 'clamp(24px,2.4vw,32px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.95',
                  letterSpacing: '-.02em',
                }}
              >
                Your favourite food shouldn't cost a fortune
              </span>
              <span style={{ fontSize: '16.5px', lineHeight: '1.5' }}>
                Same restaurant, same portion, a smaller bill. That is the whole point.
              </span>
            </div>
            <div
              style={{
                background: '#3DB0E4',
                borderRadius: '28px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                color: '#111',
                transform: 'rotate(1.5deg)',
                transition: 'transform .3s',
                animation: 'wzUp .6s 0.12s both',
              }}
              className="scpl"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '18px',
                    background: '#111',
                    color: '#3DB0E4',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    style={{ animation: 'wzFloat 3.6s ease-in-out infinite' }}
                  >
                    <path
                      fillRule="evenodd"
                      d="M6 3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm6 4.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 2.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"
                    ></path>
                    <rect x="5" y="18.5" width="3" height="3.5" rx="1"></rect>
                    <rect x="16" y="18.5" width="3" height="3.5" rx="1"></rect>
                  </svg>
                </span>
                <span
                  style={{
                    fontSize: 'clamp(44px,5vw,64px)',
                    fontWeight: '800',
                    fontStretch: '100%',
                    lineHeight: '.8',
                    opacity: '.25',
                  }}
                >
                  02
                </span>
              </div>
              <span
                style={{
                  fontSize: 'clamp(24px,2.4vw,32px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.95',
                  letterSpacing: '-.02em',
                }}
              >
                Paying safely should be the default
              </span>
              <span style={{ fontSize: '16.5px', lineHeight: '1.5' }}>
                Every order gets its own secure account, and refunds go straight back to you.
              </span>
            </div>
            <div
              style={{
                background: '#C7B8E5',
                borderRadius: '28px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                color: '#111',
                transform: 'rotate(-1.5deg)',
                transition: 'transform .3s',
                animation: 'wzUp .6s 0.24s both',
              }}
              className="scpl"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '18px',
                    background: '#111',
                    color: '#C7B8E5',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    style={{ animation: 'wzFloat 3.6s ease-in-out infinite' }}
                  >
                    <path d="M7 2v11h3v9l7-12h-4l4-8z"></path>
                  </svg>
                </span>
                <span
                  style={{
                    fontSize: 'clamp(44px,5vw,64px)',
                    fontWeight: '800',
                    fontStretch: '100%',
                    lineHeight: '.8',
                    opacity: '.25',
                  }}
                >
                  03
                </span>
              </div>
              <span
                style={{
                  fontSize: 'clamp(24px,2.4vw,32px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.95',
                  letterSpacing: '-.02em',
                }}
              >
                Simple beats complicated, every time
              </span>
              <span style={{ fontSize: '16.5px', lineHeight: '1.5' }}>
                Bring your cart, see your price, pay, done. No new habits to learn.
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
