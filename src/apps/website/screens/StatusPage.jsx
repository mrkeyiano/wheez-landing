import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "status"
export default function StatusPage({ $ }) {
  return (
    <>
      <section
        style={{
          background: '#F7F2E9',
          padding: 'calc(86px + 40px) clamp(14px,4vw,32px) 120px',
          marginTop: '-86px',
          minHeight: '80vh',
        }}
      >
        <div
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <h2
            style={{
              margin: '0',
              fontSize: 'clamp(40px,7vw,80px)',
              fontWeight: '800',
              fontStretch: '100%',
              textTransform: 'uppercase',
              lineHeight: '.92',
              letterSpacing: '-.025em',
              color: '#111',
              textAlign: 'center',
              textWrap: 'balance',
            }}
          >
            {'Check your '}
            <span style={{ color: '#FF0000' }}>application</span>
          </h2>
          <div
            style={{
              background: '#fff',
              borderRadius: '28px',
              padding: 'clamp(18px,4vw,32px)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              width: '100%',
              boxSizing: 'border-box',
              textAlign: 'left',
            }}
          >
            <label style={{ fontWeight: '700' }}>Application ID or phone number</label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <input
                value={$.stQ ?? ''}
                onChange={$.onStQ}
                placeholder="WZV-482913 or 0803 123 4567"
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
                  flex: '1',
                  minWidth: '220px',
                }}
              />
              <button
                onClick={$.lookup}
                style={{
                  height: '58px',
                  padding: '0 10px 0 20px',
                  borderRadius: '14px',
                  border: '2px solid #111',
                  background: '#FFC72C',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                Verify with OTP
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
            {$.hasStErr ? (
              <>
                <span style={{ color: '#FF0000', fontWeight: '600' }}>
                  {'● '}
                  {t($.stErr)}
                </span>
              </>
            ) : null}
            <span style={{ fontSize: '13px', color: '#8C847E' }}>
              Demo IDs: WZV-482913 (under review) · WZV-310557 (more info) · WZV-771204 (approved) ·
              WZV-129930 (not approved)
            </span>
            {$.stOtpSent ? (
              <>
                <div
                  style={{
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'center',
                    background: '#FFF4D6',
                    borderRadius: '14px',
                    padding: '12px',
                    animation: 'wzUp .3s',
                    flexWrap: 'wrap',
                  }}
                >
                  <input
                    value={$.stOtp ?? ''}
                    onChange={$.onStOtp}
                    inputMode="numeric"
                    placeholder="6-digit code"
                    autoFocus={true}
                    style={{
                      height: '52px',
                      border: '2px solid #111',
                      borderRadius: '12px',
                      padding: '0 14px',
                      fontSize: '20px',
                      letterSpacing: '.3em',
                      width: '200px',
                      outline: 'none',
                    }}
                  />
                  <span style={{ fontSize: '14px', color: '#5C5550' }}>Any 6 digits work in this demo.</span>
                </div>
              </>
            ) : null}
            {$.noneResult ? (
              <>
                <div
                  style={{ background: '#FFE9E9', borderRadius: '14px', padding: '14px', fontWeight: '600' }}
                >
                  {"We couldn't find that application. Check the ID or "}
                  <button
                    onClick={$.G_contact}
                    style={{
                      border: 'none',
                      background: 'none',
                      fontWeight: '800',
                      textDecoration: 'underline',
                      cursor: 'pointer',
                      padding: '0',
                    }}
                  >
                    contact us
                  </button>
                  .
                </div>
              </>
            ) : null}
            {$.hasResult ? (
              <>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '18px',
                    borderTop: '2px solid #F0EBE6',
                    paddingTop: '18px',
                    animation: 'wzUp .4s',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '30px',
                        fontWeight: '800',
                        fontStretch: '100%',
                        textTransform: 'uppercase',
                      }}
                    >
                      {t($.resTitle)}
                    </span>
                    <button
                      onClick={$.resetSt}
                      style={{
                        border: 'none',
                        background: 'none',
                        fontWeight: '700',
                        textDecoration: 'underline',
                        cursor: 'pointer',
                      }}
                    >
                      Check another
                    </button>
                  </div>
                  <div style={{ display: 'flex' }}>
                    {each($.stSteps, (p, i36) => (
                      <Fragment key={i36}>
                        <div
                          style={{
                            flex: '1',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '6px',
                          }}
                        >
                          <span
                            style={{
                              width: '40px',
                              height: '40px',
                              borderRadius: '50%',
                              border: `2px solid ${p?.bd ?? ''}`,
                              background: p?.bg ?? '',
                              color: p?.fg ?? '',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: '800',
                              animation: 'wzPop .4s both',
                            }}
                          >
                            {t(p?.mark)}
                          </span>
                          <span style={{ fontSize: '12.5px', fontWeight: '700', textAlign: 'center' }}>
                            {t(p?.l)}
                          </span>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  {$.isReview ? (
                    <>
                      <p style={{ margin: '0', fontSize: '17px' }}>
                        We're checking your details. Usually [2–3] working days.
                      </p>
                    </>
                  ) : null}
                  {$.isInfo ? (
                    <>
                      <div
                        style={{
                          background: '#FFF4D6',
                          border: '2px solid #111',
                          borderRadius: '16px',
                          padding: '16px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '12px',
                        }}
                      >
                        <b>Please re-upload a clearer CAC certificate.</b>
                        <label
                          style={{
                            position: 'relative',
                            height: '52px',
                            borderRadius: '12px',
                            border: '2px dashed #111',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            fontWeight: '700',
                            cursor: 'pointer',
                            background: '#fff',
                          }}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#111"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{ animation: 'wzBounce 2s infinite', flex: 'none' }}
                          >
                            <path d="M6 3h8l4 4v14H6z"></path>
                            <path d="M14 3v4h4M9 12h6M9 16h6"></path>
                          </svg>
                          Upload CAC certificate
                          <input
                            type="file"
                            accept="application/pdf,image/png,image/jpeg"
                            onChange={$.reupload}
                            style={{ position: 'absolute', inset: '0', opacity: '0', cursor: 'pointer' }}
                          />
                        </label>
                      </div>
                    </>
                  ) : null}
                  {$.isApproved ? (
                    <>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <p style={{ margin: '0', fontSize: '17px' }}>
                          You're in! Download the Wheez Vendor app and log in with your phone number.
                        </p>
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
                                <path
                                  d="M4 3.5 13.5 12 4 20.5"
                                  fill="none"
                                  stroke="#0E7A45"
                                  strokeWidth="1.6"
                                ></path>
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
                            <span
                              style={{ display: 'flex', animation: 'wzBounce 2s ease-in-out .3s infinite' }}
                            >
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
                    </>
                  ) : null}
                  {$.isRejected ? (
                    <>
                      <p style={{ margin: '0', fontSize: '17px' }}>
                        {"We couldn't verify your CAC registration against the business name provided. "}
                        <button
                          onClick={$.G_contact}
                          style={{
                            border: 'none',
                            background: 'none',
                            fontWeight: '800',
                            textDecoration: 'underline',
                            cursor: 'pointer',
                            padding: '0',
                            fontSize: '17px',
                          }}
                        >
                          Contact us
                        </button>
                      </p>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
