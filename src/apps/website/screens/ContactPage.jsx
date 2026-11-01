import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "contact"
export default function ContactPage({ $ }) {
  return (
    <>
      <section
        style={{
          background: '#C7B8E5',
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
              color: '#111',
              animation: 'wzUp .6s .1s both',
              textWrap: 'balance',
            }}
          >
            {'Talk to '}
            <span style={{ color: '#FF0000' }}>us</span>
          </h1>
          <p
            style={{
              margin: '0',
              fontSize: 'clamp(18px,2vw,22px)',
              lineHeight: '1.45',
              color: '#111',
              maxWidth: '640px',
              fontWeight: '500',
              animation: 'wzUp .6s .2s both',
            }}
          >
            We reply fast. Promise.
          </p>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
              justifyContent: 'center',
              animation: 'wzUp .6s .3s both',
            }}
          ></div>
        </div>
      </section>
      <section
        style={{ background: '#F7F2E9', padding: $.pad ?? '', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative' }}>
          <div
            style={{ display: 'grid', gridTemplateColumns: $.grid2 ?? '', gap: '24px', alignItems: 'start' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div
                style={{
                  background: '#fff',
                  border: 'none',
                  borderRadius: '20px',
                  padding: '16px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  transition: 'transform .2s',
                }}
                className="scps"
              >
                <span
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '14px',
                    background: '#FFC72C',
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
                    stroke="#111"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ animation: 'wzWiggle 2.5s infinite', flex: 'none' }}
                  >
                    <path d="M6 3h8l4 4v14H6z"></path>
                    <path d="M14 3v4h4M9 12h6M9 16h6"></path>
                  </svg>
                </span>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    style={{
                      fontSize: '13px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      color: '#6B635D',
                    }}
                  >
                    Email
                  </span>
                  <span style={{ fontSize: '17px', fontWeight: '700' }}>support@sendrail.co</span>
                </div>
              </div>
              <div
                style={{
                  background: '#fff',
                  border: 'none',
                  borderRadius: '20px',
                  padding: '16px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                }}
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FF0000"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flex: 'none' }}
                >
                  <path d="M12 21s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12z"></path>
                  <circle cx="12" cy="9" r="2.5"></circle>
                </svg>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    style={{
                      fontSize: '13px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      color: '#6B635D',
                    }}
                  >
                    Address
                  </span>
                  <span style={{ fontSize: '17px', fontWeight: '700', lineHeight: '1.4' }}>
                    No 7 Road D, Banana Estate, Igbe Laara, Ikorodu, Lagos
                  </span>
                </div>
              </div>
              <div
                style={{
                  background: '#fff',
                  border: 'none',
                  borderRadius: '20px',
                  padding: '16px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  transition: 'transform .2s',
                }}
                className="scps"
              >
                <span
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '14px',
                    background: '#FFC72C',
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
                    stroke="#111"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ animation: 'wzWiggle 2.8s infinite', flex: 'none' }}
                  >
                    <circle cx="12" cy="12" r="9"></circle>
                    <path d="M12 7v5l3 2"></path>
                  </svg>
                </span>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    style={{
                      fontSize: '13px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      color: '#6B635D',
                    }}
                  >
                    Hours
                  </span>
                  <span style={{ fontSize: '17px', fontWeight: '700' }}>Mon – Sun, 9 AM – 5 PM</span>
                </div>
              </div>
            </div>
            <div
              style={{
                background: '#C9B8E8',
                border: 'none',
                borderRadius: '30px',
                padding: 'clamp(20px,4vw,34px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                position: 'relative',
              }}
            >
              {$.cNotSent ? (
                <>
                  <span
                    style={{
                      fontSize: '32px',
                      fontWeight: '800',
                      fontStretch: '100%',
                      textTransform: 'uppercase',
                    }}
                  >
                    Send a message
                  </span>
                  <input
                    value={$.cName ?? ''}
                    onChange={$.onCName}
                    placeholder="Name*"
                    style={{
                      height: '58px',
                      border: '2px solid #111',
                      borderRadius: '14px',
                      padding: '0 18px',
                      fontSize: '16px',
                      outline: 'none',
                      background: '#fff',
                      width: '100%',
                      boxSizing: 'border-box',
                    }}
                  />
                  <input
                    value={$.cContact ?? ''}
                    onChange={$.onCContact}
                    placeholder="Phone or email*"
                    style={{
                      height: '58px',
                      border: '2px solid #111',
                      borderRadius: '14px',
                      padding: '0 18px',
                      fontSize: '16px',
                      outline: 'none',
                      background: '#fff',
                      width: '100%',
                      boxSizing: 'border-box',
                    }}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ fontWeight: '700' }}>I am a</span>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {each($.cIam, (x, i35) => (
                        <Fragment key={i35}>
                          <button
                            onClick={x?.onClick}
                            style={{
                              height: '44px',
                              padding: '0 16px',
                              borderRadius: '999px',
                              border: '2px solid #111',
                              background: x?.bg ?? '',
                              color: x?.fg ?? '',
                              fontWeight: '700',
                              cursor: 'pointer',
                            }}
                          >
                            {t(x?.l)}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  <input
                    value={$.cTopic ?? ''}
                    onChange={$.onCTopic}
                    placeholder="Topic"
                    style={{
                      height: '58px',
                      border: '2px solid #111',
                      borderRadius: '14px',
                      padding: '0 18px',
                      fontSize: '16px',
                      outline: 'none',
                      background: '#fff',
                      width: '100%',
                      boxSizing: 'border-box',
                    }}
                  />
                  <textarea
                    value={$.cMsg ?? ''}
                    onChange={$.onCMsg}
                    placeholder="Message*"
                    rows="4"
                    style={{
                      border: '2px solid #111',
                      borderRadius: '14px',
                      padding: '14px 18px',
                      fontSize: '16px',
                      outline: 'none',
                      resize: 'vertical',
                    }}
                  ></textarea>
                  {$.cErr ? (
                    <>
                      <span style={{ color: '#FF0000', fontWeight: '700', animation: 'wzShake .4s' }}>
                        ● Fill in your name, contact and message.
                      </span>
                    </>
                  ) : null}
                  <div>
                    <button
                      onClick={$.sendC}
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
                      Send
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
                </>
              ) : null}
              {$.cSent ? (
                <>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '16px',
                      textAlign: 'center',
                      padding: '30px 0',
                      animation: 'wzPop .4s',
                    }}
                  >
                    <span
                      style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        background: '#0E7A45',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg
                        width="42"
                        height="42"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ animation: 'none', flex: 'none' }}
                      >
                        <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                      </svg>
                    </span>
                    <span
                      style={{
                        fontSize: '36px',
                        fontWeight: '800',
                        fontStretch: '100%',
                        textTransform: 'uppercase',
                      }}
                    >
                      Got it!
                    </span>
                    <span>We'll get back to you shortly.</span>
                    <button
                      onClick={$.resetC}
                      style={{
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
                      Send another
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
                </>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
