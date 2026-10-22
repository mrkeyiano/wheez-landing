import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "apply"
export default function ApplyPage({ $ }) {
  return (
    <>
      <section
        style={{
          background: '#F7F2E9',
          padding: 'calc(86px + 32px) clamp(14px,4vw,32px) 120px',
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
            gap: '18px',
          }}
        >
          {$.vDone ? (
            <>
              <div
                style={{
                  background: '#fff',
                  borderRadius: '32px',
                  padding: 'clamp(24px,5vw,48px)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '20px',
                  textAlign: 'center',
                  position: 'relative',
                  animation: 'wzPop .5s',
                }}
              >
                <div style={{ position: 'absolute', right: '-10px', top: '-24px' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      background: '#FF0000',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '14px',
                      padding: '10px 16px',
                      fontSize: '20px',
                      fontWeight: '800',
                      fontStretch: '100%',
                      textTransform: 'uppercase',
                      transform: 'rotate(10deg)',
                      boxShadow: 'none',
                      animation: 'wzWiggle 3s ease-in-out infinite',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Welcome!
                  </span>
                </div>
                <span
                  style={{
                    width: '96px',
                    height: '96px',
                    borderRadius: '50%',
                    background: '#0E7A45',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    animation: 'wzPop .6s .2s both',
                  }}
                >
                  <svg
                    width="52"
                    height="52"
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
                <h2
                  style={{
                    margin: '0',
                    fontSize: 'clamp(40px,6vw,64px)',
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
                  {'Application '}
                  <span style={{ color: '#FF0000' }}>received!</span>
                </h2>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: '#FFF4D6',
                    border: '2px solid #111',
                    borderRadius: '14px',
                    padding: '10px 10px 10px 18px',
                  }}
                >
                  <span style={{ fontSize: '13px', color: '#6B635D' }}>Application ID</span>
                  <b style={{ fontSize: '22px', letterSpacing: '.04em' }}>{t($.appId)}</b>
                  <button
                    onClick={$.copyId}
                    style={{
                      height: '40px',
                      padding: '0 14px',
                      borderRadius: '10px',
                      border: 'none',
                      background: '#111',
                      color: '#fff',
                      fontWeight: '700',
                      cursor: 'pointer',
                    }}
                  >
                    Copy
                  </button>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    textAlign: 'left',
                    width: '100%',
                    maxWidth: '440px',
                  }}
                >
                  <span style={{ fontWeight: '800', textTransform: 'uppercase' }}>What happens next</span>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      alignItems: 'center',
                      animation: 'wzUp .4s 0.3s both',
                    }}
                  >
                    <span
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        background: '#FFC72C',
                        border: '2px solid #111',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '800',
                        flex: 'none',
                      }}
                    >
                      1
                    </span>
                    <span>
                      <b>We review your details</b>
                      {' · [2–3] working days'}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      alignItems: 'center',
                      animation: 'wzUp .4s 0.42s both',
                    }}
                  >
                    <span
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        background: '#FFC72C',
                        border: '2px solid #111',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '800',
                        flex: 'none',
                      }}
                    >
                      2
                    </span>
                    <span>
                      <b>We call you</b>
                      {' · to set up your vendor app'}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      alignItems: 'center',
                      animation: 'wzUp .4s 0.54s both',
                    }}
                  >
                    <span
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        background: '#FFC72C',
                        border: '2px solid #111',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '800',
                        flex: 'none',
                      }}
                    >
                      3
                    </span>
                    <span>
                      <b>You go live</b>
                      {' · and start receiving orders'}
                    </span>
                  </div>
                </div>
                <span style={{ color: '#5C5550' }}>
                  We've sent a confirmation to your email and WhatsApp.
                </span>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <button
                    onClick={$.checkMine}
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
                    Check application status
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
                  <button
                    onClick={$.G_home}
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
                    Back to home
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
            </>
          ) : null}
          {$.vNotDone ? (
            <>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                  textAlign: 'center',
                }}
              >
                <span
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '18px',
                    background: '#FF0000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    animation: 'wzWiggle 3s infinite',
                  }}
                >
                  <img src="/assets/wheez-w-white.png" alt="wheez" style={{ width: '40px' }} />
                </span>
                <h2
                  style={{
                    margin: '0',
                    fontSize: 'clamp(36px,6vw,56px)',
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
                  Become a wheez vendor
                </h2>
                <span style={{ color: '#5C5550', fontSize: '16px' }}>
                  {'Takes about 10 minutes. '}
                  <button
                    onClick={$.openSave}
                    style={{
                      border: 'none',
                      background: 'none',
                      fontWeight: '700',
                      textDecoration: 'underline',
                      cursor: 'pointer',
                      padding: '0',
                      fontSize: '16px',
                    }}
                  >
                    Save and finish later
                  </button>
                </span>
              </div>
              <div
                style={{
                  background: '#fff',
                  borderRadius: '28px',
                  padding: 'clamp(18px,4vw,36px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '22px',
                  boxShadow: '0 2px 0 #E2DDD8',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0',
                    overflow: 'hidden',
                    paddingBottom: '4px',
                  }}
                >
                  {each($.vProg, (p, i13) => (
                    <Fragment key={i13}>
                      <div
                        style={{
                          flex: '1',
                          minWidth: '64px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '6px',
                          position: 'relative',
                        }}
                      >
                        <span
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            border: `2px solid ${p?.bd ?? ''}`,
                            background: p?.bg ?? '',
                            color: p?.fg ?? '',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: '800',
                            fontSize: '14px',
                            zIndex: '1',
                            transition: 'all .3s',
                          }}
                        >
                          {t(p?.mark)}
                        </span>
                        <span
                          style={{
                            fontSize: '11.5px',
                            fontWeight: '700',
                            textAlign: 'center',
                            lineHeight: '1.2',
                            color: '#3A3430',
                          }}
                        >
                          {t(p?.l)}
                        </span>
                        <span
                          style={{
                            position: 'absolute',
                            top: '17px',
                            left: 'calc(50% + 18px)',
                            right: 'calc(-50% + 18px)',
                            height: '3px',
                            background: p?.line ?? '',
                            borderRadius: '2px',
                          }}
                        ></span>
                      </div>
                    </Fragment>
                  ))}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span
                    style={{
                      fontSize: '13px',
                      fontWeight: '700',
                      color: '#FF0000',
                      textTransform: 'uppercase',
                      letterSpacing: '.04em',
                    }}
                  >
                    {t($.vStepN)}
                  </span>
                  <span
                    style={{
                      fontSize: '30px',
                      fontWeight: '800',
                      fontStretch: '100%',
                      textTransform: 'uppercase',
                    }}
                  >
                    {t($.vStepT)}
                  </span>
                </div>
                {$.vIsForm ? (
                  <>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                      {each($.vFields, (f, i14) => (
                        <Fragment key={i14}>
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '8px',
                              animation: 'wzUp .35s both',
                            }}
                          >
                            {f?.isCheck ? (
                              <>
                                <button
                                  onClick={f?.toggle}
                                  style={{
                                    border: 'none',
                                    background: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    cursor: 'pointer',
                                    padding: '4px 0',
                                    textAlign: 'left',
                                    fontSize: '16px',
                                    fontWeight: '600',
                                  }}
                                >
                                  <span
                                    style={{
                                      width: '26px',
                                      height: '26px',
                                      borderRadius: '8px',
                                      border: '2px solid #111',
                                      background: '#fff',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      flex: 'none',
                                    }}
                                  >
                                    {f?.on ? (
                                      <>
                                        <svg
                                          width="16"
                                          height="16"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="#111"
                                          strokeWidth="2"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          style={{ animation: 'wzPop .3s both', flex: 'none' }}
                                        >
                                          <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                                        </svg>
                                      </>
                                    ) : null}
                                  </span>
                                  {t(f?.label)}
                                </button>
                              </>
                            ) : null}
                            {f?.label ? (
                              <>
                                {f?.isNote ? (
                                  <>
                                    <span style={{ fontSize: '18px', fontWeight: '800', marginTop: '6px' }}>
                                      {t(f?.label)}
                                    </span>
                                  </>
                                ) : null}
                              </>
                            ) : null}
                            {f?.isText ? (
                              <>
                                <label style={{ fontSize: '15px', fontWeight: '700' }}>
                                  {t(f?.label)}
                                  <span style={{ color: '#FF0000' }}>{t(f?.reqMark)}</span>
                                </label>
                                <input
                                  value={f?.value ?? ''}
                                  onChange={f?.onChange}
                                  placeholder={f?.placeholder}
                                  inputMode={f?.inputMode}
                                  style={{
                                    height: '56px',
                                    border: `2px solid ${f?.bd ?? ''}`,
                                    borderRadius: '14px',
                                    padding: '0 16px',
                                    fontSize: '16px',
                                    outline: 'none',
                                    background: '#fff',
                                    width: '100%',
                                    boxSizing: 'border-box',
                                    transition: 'border-color .2s',
                                  }}
                                />
                                {each(f?.sugg, (sg, i15) => (
                                  <Fragment key={i15}>
                                    <button
                                      onClick={sg?.onClick}
                                      style={{
                                        border: 'none',
                                        background: '#F6F3F1',
                                        borderRadius: '10px',
                                        padding: '10px 14px',
                                        textAlign: 'left',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        gap: '8px',
                                        alignItems: 'center',
                                        fontSize: '14.5px',
                                      }}
                                      className="scpm"
                                    >
                                      <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="#FF0000"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        style={{ animation: 'none', flex: 'none' }}
                                      >
                                        <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"></path>
                                        <circle cx="12" cy="9" r="2.5"></circle>
                                      </svg>
                                      {t(sg?.l)}
                                    </button>
                                  </Fragment>
                                ))}
                              </>
                            ) : null}
                            {f?.isArea ? (
                              <>
                                <label style={{ fontSize: '15px', fontWeight: '700' }}>{t(f?.label)}</label>
                                <textarea
                                  value={f?.value ?? ''}
                                  onChange={f?.onChange}
                                  placeholder={f?.placeholder}
                                  rows="3"
                                  style={{
                                    border: `2px solid ${f?.bd ?? ''}`,
                                    borderRadius: '14px',
                                    padding: '14px 16px',
                                    fontSize: '16px',
                                    outline: 'none',
                                    resize: 'vertical',
                                    lineHeight: '1.5',
                                  }}
                                ></textarea>
                              </>
                            ) : null}
                            {f?.isChips ? (
                              <>
                                <label style={{ fontSize: '15px', fontWeight: '700' }}>
                                  {t(f?.label)}
                                  <span style={{ color: '#FF0000' }}>{t(f?.reqMark)}</span>
                                </label>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                  {each(f?.options, (o, i16) => (
                                    <Fragment key={i16}>
                                      <button
                                        onClick={o?.onClick}
                                        style={{
                                          minHeight: '46px',
                                          padding: '0 16px',
                                          borderRadius: '999px',
                                          border: `2px solid ${o?.bd ?? ''}`,
                                          background: o?.bg ?? '',
                                          color: o?.fg ?? '',
                                          fontSize: '15px',
                                          fontWeight: '600',
                                          cursor: 'pointer',
                                          transition: 'transform .15s,background .15s',
                                        }}
                                        className="scpn scpo"
                                      >
                                        {t(o?.tick)}
                                        {t(o?.l)}
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                              </>
                            ) : null}
                            {f?.isCards ? (
                              <>
                                <label style={{ fontSize: '15px', fontWeight: '700' }}>
                                  {t(f?.label)}
                                  <span style={{ color: '#FF0000' }}>{t(f?.reqMark)}</span>
                                </label>
                                <div
                                  style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))',
                                    gap: '10px',
                                  }}
                                >
                                  {each(f?.options, (o, i17) => (
                                    <Fragment key={i17}>
                                      <button
                                        onClick={o?.onClick}
                                        style={{
                                          minHeight: '76px',
                                          padding: '12px 14px',
                                          borderRadius: '16px',
                                          border: `2px solid ${o?.bd ?? ''}`,
                                          background: o?.bg ?? '',
                                          color: o?.fg ?? '',
                                          fontSize: '15.5px',
                                          fontWeight: '700',
                                          cursor: 'pointer',
                                          textAlign: 'left',
                                          transition: 'transform .15s',
                                        }}
                                        className="scpp scpq"
                                      >
                                        {t(o?.l)}
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                              </>
                            ) : null}
                            {f?.isPhone ? (
                              <>
                                <label style={{ fontSize: '15px', fontWeight: '700' }}>
                                  {t(f?.label)}
                                  <span style={{ color: '#FF0000' }}>{t(f?.reqMark)}</span>
                                </label>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                  <span
                                    style={{
                                      height: '56px',
                                      padding: '0 14px',
                                      borderRadius: '14px',
                                      background: '#F6F3F1',
                                      display: 'flex',
                                      alignItems: 'center',
                                      fontWeight: '700',
                                      flex: 'none',
                                    }}
                                  >
                                    +234
                                  </span>
                                  <input
                                    value={f?.value ?? ''}
                                    onChange={f?.onChange}
                                    inputMode="tel"
                                    placeholder="803 123 4567"
                                    style={{
                                      height: '56px',
                                      border: `2px solid ${f?.bd ?? ''}`,
                                      borderRadius: '14px',
                                      padding: '0 16px',
                                      fontSize: '16px',
                                      outline: 'none',
                                      background: '#fff',
                                      width: '100%',
                                      boxSizing: 'border-box',
                                      transition: 'border-color .2s',
                                      flex: '1',
                                      minWidth: '0',
                                    }}
                                  />
                                  {f?.canVerify ? (
                                    <>
                                      <button
                                        onClick={f?.verify}
                                        style={{
                                          height: '56px',
                                          padding: '0 18px',
                                          borderRadius: '14px',
                                          border: '2px solid #111',
                                          background: '#111',
                                          color: '#fff',
                                          fontWeight: '700',
                                          cursor: 'pointer',
                                          flex: 'none',
                                        }}
                                      >
                                        Verify
                                      </button>
                                    </>
                                  ) : null}
                                  {f?.verified ? (
                                    <>
                                      <span
                                        style={{
                                          height: '56px',
                                          padding: '0 14px',
                                          borderRadius: '14px',
                                          background: '#E7F6EC',
                                          color: '#0E7A45',
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '6px',
                                          fontWeight: '700',
                                          flex: 'none',
                                        }}
                                      >
                                        <svg
                                          width="18"
                                          height="18"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="2"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          style={{ animation: 'wzPop .4s both', flex: 'none' }}
                                        >
                                          <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                                        </svg>
                                        Verified
                                      </span>
                                    </>
                                  ) : null}
                                </div>
                                {f?.otpSent ? (
                                  <>
                                    <div
                                      style={{
                                        display: 'flex',
                                        gap: '10px',
                                        alignItems: 'center',
                                        background: '#FFF4D6',
                                        borderRadius: '14px',
                                        padding: '12px',
                                        animation: 'wzUp .3s',
                                      }}
                                    >
                                      <input
                                        value={f?.otp ?? ''}
                                        onChange={f?.onOtp}
                                        inputMode="numeric"
                                        placeholder="6-digit code"
                                        autoFocus={true}
                                        style={{
                                          height: '48px',
                                          border: '2px solid #111',
                                          borderRadius: '12px',
                                          padding: '0 14px',
                                          fontSize: '18px',
                                          letterSpacing: '.3em',
                                          width: '180px',
                                          outline: 'none',
                                        }}
                                      />
                                      <span style={{ fontSize: '13.5px', color: '#5C5550' }}>
                                        Enter the code we texted. (Demo: any 6 digits.)
                                      </span>
                                    </div>
                                  </>
                                ) : null}
                              </>
                            ) : null}
                            {f?.isUpload ? (
                              <>
                                <label style={{ fontSize: '15px', fontWeight: '700' }}>
                                  {t(f?.label)}
                                  <span style={{ color: '#FF0000' }}>{t(f?.reqMark)}</span>
                                </label>
                                {f?.has ? (
                                  <>
                                    <div
                                      style={{
                                        display: 'flex',
                                        gap: '12px',
                                        alignItems: 'center',
                                        border: '2px solid #0E7A45',
                                        background: '#F2FAF5',
                                        borderRadius: '16px',
                                        padding: '10px',
                                        animation: 'wzPop .3s',
                                      }}
                                    >
                                      {f?.isImg ? (
                                        <>
                                          <div
                                            style={{
                                              width: '56px',
                                              height: '56px',
                                              borderRadius: '10px',
                                              background: `#fff ${f?.thumb ?? ''} center/cover`,
                                              flex: 'none',
                                            }}
                                          ></div>
                                        </>
                                      ) : null}
                                      {f?.noImg ? (
                                        <>
                                          <span
                                            style={{
                                              width: '56px',
                                              height: '56px',
                                              borderRadius: '10px',
                                              background: '#111',
                                              color: '#fff',
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'center',
                                              flex: 'none',
                                            }}
                                          >
                                            <svg
                                              width="26"
                                              height="26"
                                              viewBox="0 0 24 24"
                                              fill="none"
                                              stroke="currentColor"
                                              strokeWidth="2"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              style={{ animation: 'none', flex: 'none' }}
                                            >
                                              <path d="M6 3h8l4 4v14H6z"></path>
                                              <path d="M14 3v4h4M9 12h6M9 16h6"></path>
                                            </svg>
                                          </span>
                                        </>
                                      ) : null}
                                      <div
                                        style={{
                                          flex: '1',
                                          minWidth: '0',
                                          display: 'flex',
                                          flexDirection: 'column',
                                        }}
                                      >
                                        <span
                                          style={{
                                            fontWeight: '700',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                          }}
                                        >
                                          {t(f?.name)}
                                        </span>
                                        <span style={{ fontSize: '13px', color: '#5C5550' }}>
                                          {t(f?.size)}
                                        </span>
                                      </div>
                                      <label
                                        style={{
                                          position: 'relative',
                                          fontWeight: '700',
                                          fontSize: '14px',
                                          cursor: 'pointer',
                                          textDecoration: 'underline',
                                        }}
                                      >
                                        Replace
                                        <input
                                          type="file"
                                          accept={f?.accept}
                                          onChange={f?.onFile}
                                          style={{
                                            position: 'absolute',
                                            inset: '0',
                                            opacity: '0',
                                            cursor: 'pointer',
                                          }}
                                        />
                                      </label>
                                      <button
                                        onClick={f?.remove}
                                        style={{
                                          border: 'none',
                                          background: 'none',
                                          color: '#FF0000',
                                          fontWeight: '700',
                                          fontSize: '14px',
                                          cursor: 'pointer',
                                        }}
                                      >
                                        Remove
                                      </button>
                                    </div>
                                  </>
                                ) : null}
                                {f?.noImg ? <>{f?.has ? <></> : null}</> : null}
                                {f?.has ? <></> : null}
                              </>
                            ) : null}
                            {f?.isUpload ? (
                              <>
                                {f?.empty ? (
                                  <>
                                    <label
                                      style={{
                                        border: `2px dashed ${f?.bd ?? ''}`,
                                        borderRadius: '16px',
                                        padding: '20px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '14px',
                                        cursor: 'pointer',
                                        position: 'relative',
                                        transition: 'background .2s',
                                      }}
                                      className="scpm"
                                    >
                                      <span
                                        style={{
                                          width: '48px',
                                          height: '48px',
                                          borderRadius: '12px',
                                          background: '#FFC72C',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          flex: 'none',
                                          animation: 'wzBounce 2s infinite',
                                        }}
                                      >
                                        <svg
                                          width="24"
                                          height="24"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="#111"
                                          strokeWidth="2.2"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        >
                                          <path d="M12 16V4M7 9l5-5 5 5M4 20h16"></path>
                                        </svg>
                                      </span>
                                      <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                        <b style={{ fontWeight: '700' }}>{'Drag & drop or tap to upload'}</b>
                                        <span style={{ fontSize: '13px', color: '#6B635D' }}>
                                          PDF, JPG or PNG · max 5MB
                                        </span>
                                      </span>
                                      <input
                                        type="file"
                                        accept={f?.accept}
                                        onChange={f?.onFile}
                                        style={{
                                          position: 'absolute',
                                          inset: '0',
                                          opacity: '0',
                                          cursor: 'pointer',
                                        }}
                                      />
                                    </label>
                                  </>
                                ) : null}
                              </>
                            ) : null}
                            {f?.isMap ? (
                              <>
                                <label style={{ fontSize: '15px', fontWeight: '700' }}>
                                  {t(f?.label)}
                                  <span style={{ color: '#FF0000' }}>{t(f?.reqMark)}</span>
                                </label>
                                <div
                                  onClick={f?.onMap}
                                  style={{
                                    height: '220px',
                                    borderRadius: '18px',
                                    border: `2px solid ${f?.bd ?? ''}`,
                                    position: 'relative',
                                    overflow: 'hidden',
                                    cursor: 'crosshair',
                                    background: '#EFEDEA',
                                    backgroundImage:
                                      'linear-gradient(#fff 4px,transparent 4px),linear-gradient(90deg,#fff 4px,transparent 4px)',
                                    backgroundSize: '64px 52px',
                                  }}
                                >
                                  {f?.hasPin ? (
                                    <>
                                      <div
                                        style={{
                                          position: 'absolute',
                                          left: f?.px ?? '',
                                          top: f?.py ?? '',
                                          transform: 'translate(-50%,-100%)',
                                          color: '#FF0000',
                                          animation: 'wzBounce 1.4s infinite',
                                          pointerEvents: 'none',
                                        }}
                                      >
                                        <svg
                                          width="40"
                                          height="40"
                                          viewBox="0 0 24 24"
                                          fill="#FF0000"
                                          stroke="#111"
                                          strokeWidth="1.4"
                                        >
                                          <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"></path>
                                          <circle cx="12" cy="10" r="2.6" fill="#fff"></circle>
                                        </svg>
                                      </div>
                                    </>
                                  ) : null}
                                </div>
                              </>
                            ) : null}
                            {f?.isHours ? (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    gap: '10px',
                                  }}
                                >
                                  <label style={{ fontSize: '15px', fontWeight: '700' }}>
                                    {t(f?.label)}
                                    <span style={{ color: '#FF0000' }}>{t(f?.reqMark)}</span>
                                  </label>
                                  <button
                                    onClick={f?.copyMon}
                                    style={{
                                      border: 'none',
                                      background: 'none',
                                      fontWeight: '700',
                                      fontSize: '14px',
                                      cursor: 'pointer',
                                      textDecoration: 'underline',
                                    }}
                                  >
                                    Copy Monday to all days
                                  </button>
                                </div>
                                <div
                                  style={{
                                    border: '2px solid #E2DDD8',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                  }}
                                >
                                  {each(f?.rows, (r, i18) => (
                                    <Fragment key={i18}>
                                      <div
                                        style={{
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '10px',
                                          padding: '10px 14px',
                                          borderTop: '1px solid #F0EBE6',
                                          flexWrap: 'wrap',
                                        }}
                                      >
                                        <span style={{ width: '44px', fontWeight: '700' }}>{t(r?.day)}</span>
                                        <button
                                          onClick={r?.toggle}
                                          style={{
                                            width: '42px',
                                            height: '26px',
                                            border: 'none',
                                            borderRadius: '999px',
                                            background: r?.track ?? '',
                                            position: 'relative',
                                            cursor: 'pointer',
                                            flex: 'none',
                                            transition: 'background .2s',
                                          }}
                                        >
                                          <span
                                            style={{
                                              position: 'absolute',
                                              top: '3px',
                                              left: `${r?.knob ?? ''}px`,
                                              width: '20px',
                                              height: '20px',
                                              borderRadius: '50%',
                                              background: '#fff',
                                              transition: 'left .2s',
                                            }}
                                          ></span>
                                        </button>
                                        <span style={{ width: '56px', fontSize: '14px', color: '#5C5550' }}>
                                          {t(r?.label)}
                                        </span>
                                        {r?.open ? (
                                          <>
                                            <input
                                              type="time"
                                              value={r?.from ?? ''}
                                              onChange={r?.onFrom}
                                              style={{
                                                height: '40px',
                                                border: '2px solid #E2DDD8',
                                                borderRadius: '10px',
                                                padding: '0 8px',
                                                fontSize: '15px',
                                              }}
                                            />
                                            <span>to</span>
                                            <input
                                              type="time"
                                              value={r?.to ?? ''}
                                              onChange={r?.onTo}
                                              style={{
                                                height: '40px',
                                                border: '2px solid #E2DDD8',
                                                borderRadius: '10px',
                                                padding: '0 8px',
                                                fontSize: '15px',
                                              }}
                                            />
                                          </>
                                        ) : null}
                                      </div>
                                    </Fragment>
                                  ))}
                                </div>
                              </>
                            ) : null}
                            {f?.isBank ? (
                              <>
                                <label style={{ fontSize: '15px', fontWeight: '700' }}>
                                  {t(f?.label)}
                                  <span style={{ color: '#FF0000' }}>{t(f?.reqMark)}</span>
                                </label>
                                <div style={{ position: 'relative' }}>
                                  <input
                                    value={f?.q ?? ''}
                                    onChange={f?.onQ}
                                    placeholder="Search banks, e.g. GTBank"
                                    style={{
                                      height: '56px',
                                      border: `2px solid ${f?.bd ?? ''}`,
                                      borderRadius: '14px',
                                      padding: '0 16px',
                                      fontSize: '16px',
                                      outline: 'none',
                                      background: '#fff',
                                      width: '100%',
                                      boxSizing: 'border-box',
                                      transition: 'border-color .2s',
                                    }}
                                  />
                                  {f?.hasPicked ? (
                                    <>
                                      <button
                                        onClick={f?.clear}
                                        style={{
                                          position: 'absolute',
                                          right: '10px',
                                          top: '12px',
                                          border: 'none',
                                          background: '#F6F3F1',
                                          borderRadius: '8px',
                                          height: '32px',
                                          padding: '0 10px',
                                          cursor: 'pointer',
                                          fontWeight: '700',
                                        }}
                                      >
                                        Change
                                      </button>
                                    </>
                                  ) : null}
                                  {f?.showList ? (
                                    <>
                                      <div
                                        style={{
                                          position: 'absolute',
                                          left: '0',
                                          right: '0',
                                          top: '62px',
                                          zIndex: '5',
                                          background: '#fff',
                                          border: '2px solid #111',
                                          borderRadius: '14px',
                                          padding: '6px',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          maxHeight: '260px',
                                          overflow: 'auto',
                                          boxShadow: '0 12px 30px rgba(0,0,0,.12)',
                                        }}
                                      >
                                        {each(f?.list, (b, i19) => (
                                          <Fragment key={i19}>
                                            <button
                                              onClick={b?.onClick}
                                              style={{
                                                border: 'none',
                                                background: 'none',
                                                textAlign: 'left',
                                                padding: '12px',
                                                borderRadius: '10px',
                                                cursor: 'pointer',
                                                fontSize: '15.5px',
                                              }}
                                              className="scpm"
                                            >
                                              {t(b?.l)}
                                            </button>
                                          </Fragment>
                                        ))}
                                      </div>
                                    </>
                                  ) : null}
                                </div>
                              </>
                            ) : null}
                            {f?.isAcct ? (
                              <>
                                <label style={{ fontSize: '15px', fontWeight: '700' }}>
                                  {t(f?.label)}
                                  <span style={{ color: '#FF0000' }}>{t(f?.reqMark)}</span>
                                </label>
                                <input
                                  value={f?.value ?? ''}
                                  onChange={f?.onChange}
                                  inputMode="numeric"
                                  placeholder="10-digit account number"
                                  style={{
                                    height: '56px',
                                    border: `2px solid ${f?.bd ?? ''}`,
                                    borderRadius: '14px',
                                    padding: '0 16px',
                                    fontSize: '16px',
                                    outline: 'none',
                                    background: '#fff',
                                    width: '100%',
                                    boxSizing: 'border-box',
                                    transition: 'border-color .2s',
                                    letterSpacing: '.08em',
                                  }}
                                />
                                {f?.checking ? (
                                  <>
                                    <span
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        fontSize: '14px',
                                        color: '#5C5550',
                                      }}
                                    >
                                      <span
                                        style={{
                                          width: '16px',
                                          height: '16px',
                                          borderRadius: '50%',
                                          border: '2.5px solid #E2DDD8',
                                          borderTopColor: '#111',
                                          animation: 'wzSpin .8s linear infinite',
                                        }}
                                      ></span>
                                      Checking account…
                                    </span>
                                  </>
                                ) : null}
                                {f?.hasName ? (
                                  <>
                                    <div
                                      style={{
                                        background: '#E7F6EC',
                                        border: '2px solid #0E7A45',
                                        color: '#0E7A45',
                                        borderRadius: '14px',
                                        padding: '12px 14px',
                                        fontWeight: '800',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        animation: 'wzPop .3s',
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
                                        style={{ animation: 'none', flex: 'none' }}
                                      >
                                        <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                                      </svg>
                                      {t(f?.name)}
                                      <span
                                        style={{ marginLeft: 'auto', fontSize: '12px', fontWeight: '600' }}
                                      >
                                        Verified
                                      </span>
                                    </div>
                                  </>
                                ) : null}
                              </>
                            ) : null}
                            {f?.isNote ? (
                              <>
                                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                  {each(f?.photos, (p, i20) => (
                                    <Fragment key={i20}>
                                      <div
                                        style={{
                                          width: '84px',
                                          height: '84px',
                                          borderRadius: '14px',
                                          background: `#fff ${p?.thumb ?? ''} center/cover`,
                                          border: '2px solid #111',
                                          position: 'relative',
                                          animation: 'wzPop .3s',
                                        }}
                                      >
                                        <button
                                          onClick={p?.remove}
                                          style={{
                                            position: 'absolute',
                                            top: '-8px',
                                            right: '-8px',
                                            width: '24px',
                                            height: '24px',
                                            borderRadius: '50%',
                                            border: '2px solid #111',
                                            background: '#fff',
                                            cursor: 'pointer',
                                            fontSize: '11px',
                                            fontWeight: '800',
                                          }}
                                        >
                                          ✕
                                        </button>
                                      </div>
                                    </Fragment>
                                  ))}
                                  {f?.canAdd ? (
                                    <>
                                      <label
                                        style={{
                                          width: '84px',
                                          height: '84px',
                                          borderRadius: '14px',
                                          border: '2px dashed #111',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          cursor: 'pointer',
                                          position: 'relative',
                                          fontSize: '28px',
                                          fontWeight: '800',
                                        }}
                                        className="scpm"
                                      >
                                        +
                                        <input
                                          type="file"
                                          accept="image/png,image/jpeg,image/webp"
                                          onChange={f?.onFile}
                                          style={{
                                            position: 'absolute',
                                            inset: '0',
                                            opacity: '0',
                                            cursor: 'pointer',
                                          }}
                                        />
                                      </label>
                                    </>
                                  ) : null}
                                </div>
                              </>
                            ) : null}
                            {f?.hasHint ? (
                              <>
                                <span style={{ fontSize: '13.5px', color: '#6B635D' }}>{t(f?.hint)}</span>
                              </>
                            ) : null}
                            {f?.hasErr ? (
                              <>
                                <span
                                  style={{
                                    fontSize: '14px',
                                    color: '#FF0000',
                                    fontWeight: '600',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    animation: 'wzShake .4s',
                                  }}
                                >
                                  {'● '}
                                  {t(f?.err)}
                                </span>
                              </>
                            ) : null}
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </>
                ) : null}
                {$.vIsReview ? (
                  <>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {each($.vSum, (c, i21) => (
                        <Fragment key={i21}>
                          <div
                            style={{
                              border: '2px solid #E2DDD8',
                              borderRadius: '18px',
                              padding: '16px 18px',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '6px',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: '18px',
                                  fontWeight: '800',
                                  fontStretch: '100%',
                                  textTransform: 'uppercase',
                                }}
                              >
                                {t(c?.t)}
                              </span>
                              <button
                                onClick={c?.edit}
                                style={{
                                  border: 'none',
                                  background: 'none',
                                  fontWeight: '700',
                                  cursor: 'pointer',
                                  textDecoration: 'underline',
                                }}
                              >
                                Edit
                              </button>
                            </div>
                            {each(c?.rows, (r, i22) => (
                              <Fragment key={i22}>
                                <div
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    gap: '16px',
                                    fontSize: '14.5px',
                                    padding: '3px 0',
                                  }}
                                >
                                  <span style={{ color: '#6B635D', flex: 'none' }}>{t(r?.k)}</span>
                                  <span
                                    style={{ textAlign: 'right', fontWeight: '600', wordBreak: 'break-word' }}
                                  >
                                    {t(r?.x)}
                                  </span>
                                </div>
                              </Fragment>
                            ))}
                          </div>
                        </Fragment>
                      ))}
                      <button
                        onClick={$.vConfirm?.toggle}
                        style={{
                          border: 'none',
                          background: 'none',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '12px',
                          cursor: 'pointer',
                          padding: '4px 0',
                          textAlign: 'left',
                          fontSize: '15.5px',
                          lineHeight: '1.4',
                        }}
                      >
                        <span
                          style={{
                            width: '26px',
                            height: '26px',
                            borderRadius: '8px',
                            border: `2px solid ${$.vConfirm?.bd ?? ''}`,
                            background: $.vConfirm?.bg ?? '',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flex: 'none',
                            transition: 'background .2s',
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
                            style={{ animation: 'none', flex: 'none' }}
                          >
                            <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span>
                          {'I confirm the information above is correct. '}
                          <span style={{ color: '#FF0000' }}>*</span>
                        </span>
                      </button>
                      <button
                        onClick={$.vAgree?.toggle}
                        style={{
                          border: 'none',
                          background: 'none',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '12px',
                          cursor: 'pointer',
                          padding: '4px 0',
                          textAlign: 'left',
                          fontSize: '15.5px',
                          lineHeight: '1.4',
                        }}
                      >
                        <span
                          style={{
                            width: '26px',
                            height: '26px',
                            borderRadius: '8px',
                            border: `2px solid ${$.vAgree?.bd ?? ''}`,
                            background: $.vAgree?.bg ?? '',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flex: 'none',
                            transition: 'background .2s',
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
                            style={{ animation: 'none', flex: 'none' }}
                          >
                            <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span>
                          {'I agree to the '}
                          <u>Vendor Terms</u>
                          {' and '}
                          <u>Privacy Policy</u>
                          {'. '}
                          <span style={{ color: '#FF0000' }}>*</span>
                        </span>
                      </button>
                      <button
                        onClick={$.vTips?.toggle}
                        style={{
                          border: 'none',
                          background: 'none',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '12px',
                          cursor: 'pointer',
                          padding: '4px 0',
                          textAlign: 'left',
                          fontSize: '15.5px',
                          lineHeight: '1.4',
                        }}
                      >
                        <span
                          style={{
                            width: '26px',
                            height: '26px',
                            borderRadius: '8px',
                            border: `2px solid ${$.vTips?.bd ?? ''}`,
                            background: $.vTips?.bg ?? '',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flex: 'none',
                            transition: 'background .2s',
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
                            style={{ animation: 'none', flex: 'none' }}
                          >
                            <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                          </svg>
                        </span>
                        <span>Send me tips and updates for Wheez vendors.</span>
                      </button>
                      {$.dupErr ? (
                        <>
                          <div
                            style={{
                              background: '#FFE9E9',
                              border: '2px solid #FF0000',
                              borderRadius: '14px',
                              padding: '14px',
                              fontWeight: '600',
                              animation: 'wzShake .4s',
                            }}
                          >
                            {"Looks like you've already applied. "}
                            <button
                              onClick={$.G_status}
                              style={{
                                border: 'none',
                                background: 'none',
                                fontWeight: '800',
                                textDecoration: 'underline',
                                cursor: 'pointer',
                                padding: '0',
                              }}
                            >
                              Check your status →
                            </button>
                          </div>
                        </>
                      ) : null}
                      {$.netErr ? (
                        <>
                          <div
                            style={{
                              background: '#FFE9E9',
                              border: '2px solid #FF0000',
                              borderRadius: '14px',
                              padding: '14px',
                              fontWeight: '600',
                              animation: 'wzShake .4s',
                            }}
                          >
                            Couldn't submit. Your answers are saved. Try again.
                          </div>
                        </>
                      ) : null}
                      <button
                        onClick={$.submitV}
                        style={{
                          height: '60px',
                          borderRadius: '14px',
                          border: '2px solid #111',
                          background: '#FFC72C',
                          fontSize: '18px',
                          fontWeight: '800',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '12px',
                          transition: 'transform .2s',
                        }}
                        className="scpr"
                      >
                        {$.submitting ? (
                          <>
                            <span
                              style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                border: '3px solid rgba(0,0,0,.2)',
                                borderTopColor: '#111',
                                animation: 'wzSpin .8s linear infinite',
                              }}
                            ></span>
                          </>
                        ) : null}
                        {t($.submitL)}
                      </button>
                      {$.demoNet ? (
                        <>
                          <button
                            onClick={$.toggleNet}
                            style={{
                              alignSelf: 'center',
                              border: 'none',
                              background: 'none',
                              fontSize: '12.5px',
                              color: '#8C847E',
                              cursor: 'pointer',
                            }}
                          >
                            {'Demo · simulate network error: '}
                            {t($.netL)}
                          </button>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    borderTop: '2px solid #F0EBE6',
                    paddingTop: '18px',
                    flexWrap: 'wrap',
                  }}
                >
                  <button
                    onClick={$.vBack}
                    style={{
                      border: 'none',
                      background: 'none',
                      fontSize: '16px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      padding: '10px 4px',
                    }}
                  >
                    {'← '}
                    {t($.vBackL)}
                  </button>
                  {$.vIsForm ? (
                    <>
                      <button
                        onClick={$.vNext}
                        style={{
                          height: '56px',
                          padding: '0 10px 0 22px',
                          borderRadius: '13px',
                          border: `2px solid ${$.vNextBd ?? ''}`,
                          background: $.vNextBg ?? '',
                          color: $.vNextFg ?? '',
                          fontSize: '16.5px',
                          fontWeight: '800',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '12px',
                          transition: 'transform .2s,background .2s',
                        }}
                        className="scp3"
                      >
                        Continue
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
                    </>
                  ) : null}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </section>
    </>
  );
}
