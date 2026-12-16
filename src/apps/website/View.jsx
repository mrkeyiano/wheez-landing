import { Fragment } from 'react';
import { t, each } from '../../runtime/template';
import HomePage from './screens/HomePage';
import HowPage from './screens/HowPage';
import SellPage from './screens/SellPage';
import RidersPage from './screens/RidersPage';
import AboutPage from './screens/AboutPage';
import ApplyPage from './screens/ApplyPage';
import RideApplyPage from './screens/RideApplyPage';
import FaqPage from './screens/FaqPage';
import ContactPage from './screens/ContactPage';
import StatusPage from './screens/StatusPage';
import LegalPage from './screens/LegalPage';

// Generated from the design template. Each screen lives in ./screens.
export default function View($) {
  return (
    <>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ position: 'sticky', top: '0', zIndex: '50', padding: '14px clamp(10px,2vw,28px) 0' }}>
          <nav
            style={{
              background: '#231F20',
              borderRadius: '22px',
              height: '76px',
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'center',
              padding: '0 clamp(14px,2vw,28px)',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', minWidth: '0' }}>
              {$.navWide ? (
                <>
                  <div style={{ position: 'relative' }}>
                    <button
                      onClick={$.toggleCust}
                      style={{
                        border: 'none',
                        background: 'none',
                        color: '#fff',
                        fontSize: '16px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        padding: '10px 10px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                      className="scp0"
                    >
                      Customers
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        style={{ transform: `rotate(${$.custRot ?? ''})`, transition: 'transform .25s' }}
                      >
                        <path d="m6 9 6 6 6-6"></path>
                      </svg>
                    </button>
                    {$.custOpen ? (
                      <>
                        <div
                          style={{
                            position: 'absolute',
                            top: '52px',
                            left: '0',
                            background: '#fff',
                            borderRadius: '16px',
                            padding: '8px',
                            minWidth: '220px',
                            boxShadow: '0 16px 40px rgba(0,0,0,.18)',
                            display: 'flex',
                            flexDirection: 'column',
                            animation: 'wzUp .2s',
                          }}
                        >
                          <a data-nav href={$.href.how}
                            onClick={$.G_how}
                            style={{
                              border: 'none',
                              background: 'none',
                              textAlign: 'left',
                              padding: '12px 14px',
                              borderRadius: '10px',
                              fontWeight: '700',
                              fontSize: '15px',
                              cursor: 'pointer',
                            }}
                            className="scp1"
                          >
                            How it works
                          </a>
                          <a data-nav href={$.href.faq}
                            onClick={$.G_faq}
                            style={{
                              border: 'none',
                              background: 'none',
                              textAlign: 'left',
                              padding: '12px 14px',
                              borderRadius: '10px',
                              fontWeight: '700',
                              fontSize: '15px',
                              cursor: 'pointer',
                            }}
                            className="scp1"
                          >
                            FAQ
                          </a>
                          <button
                            onClick={$.dl}
                            style={{
                              border: 'none',
                              background: 'none',
                              textAlign: 'left',
                              padding: '12px 14px',
                              borderRadius: '10px',
                              fontWeight: '700',
                              fontSize: '15px',
                              cursor: 'pointer',
                            }}
                            className="scp1"
                          >
                            Download the app
                          </button>
                        </div>
                      </>
                    ) : null}
                  </div>
                  <a data-nav href={$.href.sell}
                    onClick={$.G_sell}
                    style={{
                      border: 'none',
                      background: 'none',
                      color: '#fff',
                      fontSize: '16px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      padding: '10px',
                      whiteSpace: 'nowrap',
                    }}
                    className="scp0"
                  >
                    Sell on Wheez
                  </a>
                  <a data-nav href={$.href.riders}
                    onClick={$.G_riders}
                    style={{
                      border: 'none',
                      background: 'none',
                      color: '#fff',
                      fontSize: '16px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      padding: '10px',
                      whiteSpace: 'nowrap',
                    }}
                    className="scp0"
                  >
                    Riders
                  </a>
                  <a data-nav href={$.href.about}
                    onClick={$.G_about}
                    style={{
                      border: 'none',
                      background: 'none',
                      color: '#fff',
                      fontSize: '16px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      padding: '10px',
                      whiteSpace: 'nowrap',
                    }}
                    className="scp0"
                  >
                    About Us
                  </a>
                </>
              ) : null}
              {$.navNarrow ? (
                <>
                  <button
                    onClick={$.toggleMenu}
                    aria-label="Menu"
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '11px',
                      border: '2px solid #fff',
                      background: 'transparent',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '5px',
                    }}
                  >
                    <span
                      style={{ width: '18px', height: '2.5px', background: '#fff', borderRadius: '2px' }}
                    ></span>
                    <span
                      style={{ width: '18px', height: '2.5px', background: '#fff', borderRadius: '2px' }}
                    ></span>
                  </button>
                </>
              ) : null}
            </div>
            <a data-nav href={$.href.home}
              onClick={$.G_home}
              onMouseEnter={$.logoIn}
              onMouseLeave={$.logoOut}
              aria-label="wheez home"
              style={{
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                padding: '0',
                display: 'flex',
                transition: 'transform .25s',
              }}
              className="scp2"
            >
              <span
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  fontFamily: "'Nunito',sans-serif",
                  fontWeight: '900',
                  fontSize: '34px',
                  lineHeight: '.8',
                  letterSpacing: '-.035em',
                  color: $.logoColor ?? '',
                  transition: 'color .2s',
                }}
              >
                <img src={$.logoSrc} alt="w" style={{ height: '28px', width: 'auto', marginBottom: '1px' }} />
                heez
              </span>
            </a>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', alignItems: 'center' }}>
              {$.notM ? (
                <>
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
                </>
              ) : null}
              {$.navWide ? (
                <>
                  <a data-nav href={$.href.apply}
                    onClick={$.G_apply}
                    style={{
                      height: '50px',
                      padding: '0 14px 0 20px',
                      borderRadius: '12px',
                      border: '2px solid #fff',
                      background: 'transparent',
                      color: '#fff',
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
                    Become a vendor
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
                  </a>
                </>
              ) : null}
              {$.M ? (
                <>
                  <button
                    onClick={$.dl}
                    style={{
                      height: '44px',
                      padding: '0 14px',
                      borderRadius: '11px',
                      border: 'none',
                      background: '#fff',
                      fontWeight: '700',
                      cursor: 'pointer',
                    }}
                  >
                    Get app
                  </button>
                </>
              ) : null}
            </div>
          </nav>
          {$.menu ? (
            <>
              <div
                style={{
                  marginTop: '8px',
                  background: '#231F20',
                  borderRadius: '22px',
                  padding: '14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                  animation: 'wzUp .25s ease',
                }}
              >
                {each($.navLinks, (n, i1) => (
                  <Fragment key={i1}>
                    <a data-nav href={n?.href}
                      onClick={n?.onClick}
                      style={{
                        border: 'none',
                        background: 'none',
                        color: '#fff',
                        fontSize: '22px',
                        fontWeight: '800',
                        textTransform: 'uppercase',
                        textAlign: 'left',
                        padding: '12px',
                        cursor: 'pointer',
                        borderRadius: '12px',
                      }}
                      className="scp4"
                    >
                      {t(n?.l)}
                    </a>
                  </Fragment>
                ))}
                <a data-nav href={$.href.contact}
                  onClick={$.G_contact}
                  style={{
                    border: 'none',
                    background: 'none',
                    color: '#fff',
                    fontSize: '22px',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    textAlign: 'left',
                    padding: '12px',
                    cursor: 'pointer',
                  }}
                >
                  Contact
                </a>
                <div style={{ display: 'flex', gap: '10px', marginTop: '8px', flexWrap: 'wrap' }}>
                  <a data-nav href={$.href.apply}
                    onClick={$.G_apply}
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
                    Become a vendor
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
                  </a>
                  <a data-nav href={$.href.rideApply}
                    onClick={$.G_rideApply}
                    style={{
                      height: '50px',
                      padding: '0 14px 0 20px',
                      borderRadius: '12px',
                      border: '2px solid #fff',
                      background: 'transparent',
                      color: '#fff',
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
                    Ride with us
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
                  </a>
                </div>
              </div>
            </>
          ) : null}
        </div>
        {$.on?.home ? <HomePage $={$} /> : null}
        {$.on?.how ? <HowPage $={$} /> : null}
        {$.on?.sell ? <SellPage $={$} /> : null}
        {$.on?.riders ? <RidersPage $={$} /> : null}
        {$.on?.about ? <AboutPage $={$} /> : null}
        {$.on?.apply ? <ApplyPage $={$} /> : null}
        {$.on?.rideApply ? <RideApplyPage $={$} /> : null}
        {$.on?.faq ? <FaqPage $={$} /> : null}
        {$.on?.contact ? <ContactPage $={$} /> : null}
        {$.on?.status ? <StatusPage $={$} /> : null}
        {$.on?.legal ? <LegalPage $={$} /> : null}
        {$.showSub ? (
          <>
            <section
              style={{
                background: 'linear-gradient(#FF4F00 0 50%, #231F20 50%)',
                padding: '0 clamp(14px,4vw,48px)',
              }}
            >
              <div
                style={{
                  maxWidth: '1300px',
                  margin: '0 auto',
                  background: '#C7B8E5',
                  borderRadius: '30px',
                  padding: 'clamp(40px,6vw,90px) clamp(18px,5vw,90px) clamp(60px,7vw,110px)',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '22px',
                  textAlign: 'center',
                }}
              >
                <div style={{ position: 'absolute', left: 'clamp(-10px,2vw,40px)', top: '-50px' }}>
                  <div
                    style={{
                      width: '140px',
                      height: '140px',
                      position: 'relative',
                      flex: 'none',
                      animation: 'wzSpin 18s linear infinite',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        inset: '10%',
                        background: '#FFC72C',
                        borderRadius: '30%',
                        transform: 'rotate(0deg)',
                      }}
                    ></div>
                    <div
                      style={{
                        position: 'absolute',
                        inset: '10%',
                        background: '#FFC72C',
                        borderRadius: '30%',
                        transform: 'rotate(15deg)',
                      }}
                    ></div>
                    <div
                      style={{
                        position: 'absolute',
                        inset: '10%',
                        background: '#FFC72C',
                        borderRadius: '30%',
                        transform: 'rotate(30deg)',
                      }}
                    ></div>
                    <div
                      style={{
                        position: 'absolute',
                        inset: '10%',
                        background: '#FFC72C',
                        borderRadius: '30%',
                        transform: 'rotate(45deg)',
                      }}
                    ></div>
                    <div
                      style={{
                        position: 'absolute',
                        inset: '10%',
                        background: '#FFC72C',
                        borderRadius: '30%',
                        transform: 'rotate(60deg)',
                      }}
                    ></div>
                    <div
                      style={{
                        position: 'absolute',
                        inset: '10%',
                        background: '#FFC72C',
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
                          fontWeight: '800',
                          textTransform: 'uppercase',
                          fontSize: '16px',
                          lineHeight: '1',
                          textAlign: 'center',
                        }}
                      >
                        Lagos
                        <br />
                        made
                      </span>
                    </div>
                  </div>
                </div>
                <div style={{ position: 'absolute', right: 'clamp(-10px,2vw,40px)', top: '-50px' }}>
                  <div style={{ width: '140px', height: '140px', position: 'relative', flex: 'none' }}>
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
                      <circle cx="100" cy="100" r="99" fill="#8E1F55"></circle>
                      <defs>
                        <path id="cp1166" d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0"></path>
                      </defs>
                      <text
                        fontFamily="Bricolage Grotesque"
                        fontSize="20"
                        fontWeight="700"
                        letterSpacing="2"
                        fill="#fff"
                      >
                        <textPath href="#cp1166">{'• NEW & IMPROVED • WHEEZ '}</textPath>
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
                <h2
                  style={{
                    margin: '0',
                    fontSize: 'clamp(44px,7vw,120px)',
                    fontWeight: '800',
                    fontStretch: '100%',
                    textTransform: 'uppercase',
                    lineHeight: '.92',
                    letterSpacing: '-.025em',
                    color: '#231F20',
                  }}
                >
                  Spice up
                  <br />
                  your inbox
                </h2>
                <p
                  style={{
                    margin: '0',
                    fontSize: 'clamp(17px,1.6vw,22px)',
                    maxWidth: '640px',
                    lineHeight: '1.45',
                  }}
                >
                  Get new stores, savings drops and launch news delivered to your inbox!
                </p>
                {$.subNotSent ? (
                  <>
                    <div
                      style={{
                        display: 'flex',
                        gap: '14px',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        width: '100%',
                        maxWidth: '900px',
                      }}
                    >
                      <input
                        value={$.subName ?? ''}
                        onChange={$.onSubName}
                        placeholder="Full Name*"
                        style={{
                          height: '62px',
                          border: 'none',
                          borderRadius: '14px',
                          padding: '0 20px',
                          fontSize: '17px',
                          fontWeight: '600',
                          outline: 'none',
                          flex: '1',
                          minWidth: '220px',
                        }}
                      />
                      <input
                        value={$.subEmail ?? ''}
                        onChange={$.onSubEmail}
                        placeholder="Email Address*"
                        style={{
                          height: '62px',
                          border: 'none',
                          borderRadius: '14px',
                          padding: '0 20px',
                          fontSize: '17px',
                          fontWeight: '600',
                          outline: 'none',
                          flex: '1',
                          minWidth: '220px',
                        }}
                      />
                      <button
                        onClick={$.sendSub}
                        style={{
                          height: '62px',
                          padding: '0 18px 0 26px',
                          borderRadius: '14px',
                          border: 'none',
                          background: '#231F20',
                          color: '#fff',
                          fontSize: '19px',
                          fontWeight: '800',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                        }}
                        className="scp3"
                      >
                        Submit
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
                    <button
                      onClick={$.subOk?.toggle}
                      style={{
                        border: 'none',
                        background: 'none',
                        display: 'flex',
                        gap: '12px',
                        alignItems: 'center',
                        cursor: 'pointer',
                        fontSize: '15px',
                        fontWeight: '600',
                        lineHeight: '1.4',
                        color: '#231F20',
                        textAlign: 'left',
                        maxWidth: '900px',
                        width: '100%',
                        padding: '0',
                      }}
                    >
                      <span
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '6px',
                          border: '2px solid #231F20',
                          background: $.subOk?.bg ?? '',
                          flex: 'none',
                        }}
                      ></span>
                      *Yes, I would like to receive updates, promotions, and offers from Wheez. I understand I
                      can unsubscribe at any time.
                    </button>
                  </>
                ) : null}
                {$.subSent ? (
                  <>
                    <div
                      style={{
                        fontSize: '32px',
                        fontWeight: '800',
                        fontStretch: '100%',
                        textTransform: 'uppercase',
                        lineHeight: '.92',
                        letterSpacing: '-.025em',
                        animation: 'wzPop .4s',
                      }}
                    >
                      You're on the list!
                    </div>
                  </>
                ) : null}
              </div>
            </section>
          </>
        ) : null}
        <footer
          style={{
            background: '#231F20',
            color: '#fff',
            padding: 'clamp(60px,7vw,100px) clamp(20px,5vw,90px) 110px',
            marginTop: 'auto',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '18px',
              textAlign: 'center',
            }}
          >
            <span
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                fontFamily: "'Nunito',sans-serif",
                fontWeight: '900',
                fontSize: '64px',
                lineHeight: '.8',
                letterSpacing: '-.035em',
                color: '#fff',
              }}
            >
              <img
                src="/assets/wheez-w-white.png"
                alt="w"
                style={{ height: '52px', width: 'auto', marginBottom: '1px' }}
              />
              heez
            </span>
            <div
              style={{
                fontSize: 'clamp(34px,7vw,128px)',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                lineHeight: '.92',
                letterSpacing: '-.025em',
                color: '#C8A46E',
                wordBreak: 'break-word',
              }}
            >
              #SameCartSmallerBill
            </div>
          </div>
          <div
            style={{
              maxWidth: '1300px',
              margin: '70px auto 0',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,180px),1fr))',
              gap: '44px 32px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'flex-start' }}>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: '800',
                  textTransform: 'uppercase',
                  letterSpacing: '.1em',
                  color: '#C8A46E',
                }}
              >
                Company
              </span>
              <a data-nav href={$.href.home}
                onClick={$.G_home}
                style={{
                  border: 'none',
                  background: 'none',
                  color: '#fff',
                  fontSize: '17px',
                  fontWeight: '500',
                  textAlign: 'left',
                  padding: '0',
                  cursor: 'pointer',
                  transition: 'color .2s,transform .2s',
                }}
                className="scpu"
              >
                Home
              </a>
              <a data-nav href={$.href.how}
                onClick={$.G_how}
                style={{
                  border: 'none',
                  background: 'none',
                  color: '#fff',
                  fontSize: '17px',
                  fontWeight: '500',
                  textAlign: 'left',
                  padding: '0',
                  cursor: 'pointer',
                  transition: 'color .2s,transform .2s',
                }}
                className="scpu"
              >
                How it works
              </a>
              <a data-nav href={$.href.about}
                onClick={$.G_about}
                style={{
                  border: 'none',
                  background: 'none',
                  color: '#fff',
                  fontSize: '17px',
                  fontWeight: '500',
                  textAlign: 'left',
                  padding: '0',
                  cursor: 'pointer',
                  transition: 'color .2s,transform .2s',
                }}
                className="scpu"
              >
                About us
              </a>
              <a data-nav href={$.href.faq}
                onClick={$.G_faq}
                style={{
                  border: 'none',
                  background: 'none',
                  color: '#fff',
                  fontSize: '17px',
                  fontWeight: '500',
                  textAlign: 'left',
                  padding: '0',
                  cursor: 'pointer',
                  transition: 'color .2s,transform .2s',
                }}
                className="scpu"
              >
                FAQ
              </a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'flex-start' }}>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: '800',
                  textTransform: 'uppercase',
                  letterSpacing: '.1em',
                  color: '#C8A46E',
                }}
              >
                Earn with wheez
              </span>
              <a data-nav href={$.href.sell}
                onClick={$.G_sell}
                style={{
                  border: 'none',
                  background: 'none',
                  color: '#fff',
                  fontSize: '17px',
                  fontWeight: '500',
                  textAlign: 'left',
                  padding: '0',
                  cursor: 'pointer',
                  transition: 'color .2s,transform .2s',
                }}
                className="scpu"
              >
                Sell on wheez
              </a>
              <a data-nav href={$.href.riders}
                onClick={$.G_riders}
                style={{
                  border: 'none',
                  background: 'none',
                  color: '#fff',
                  fontSize: '17px',
                  fontWeight: '500',
                  textAlign: 'left',
                  padding: '0',
                  cursor: 'pointer',
                  transition: 'color .2s,transform .2s',
                }}
                className="scpu"
              >
                Ride with us
              </a>
              <a data-nav href={$.href.status}
                onClick={$.G_status}
                style={{
                  border: 'none',
                  background: 'none',
                  color: '#fff',
                  fontSize: '17px',
                  fontWeight: '500',
                  textAlign: 'left',
                  padding: '0',
                  cursor: 'pointer',
                  transition: 'color .2s,transform .2s',
                }}
                className="scpu"
              >
                Application status
              </a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'flex-start' }}>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: '800',
                  textTransform: 'uppercase',
                  letterSpacing: '.1em',
                  color: '#C8A46E',
                }}
              >
                Contact
              </span>
              <span style={{ fontSize: '16px', color: '#E2DDD8' }}>support@sendrail.co</span>
              <span style={{ fontSize: '16px', lineHeight: '1.5', color: '#E2DDD8', maxWidth: '240px' }}>
                No 7 Road D, Banana Estate, Igbe Laara, Ikorodu, Lagos
              </span>
              <a data-nav href={$.href.contact}
                onClick={$.G_contact}
                style={{
                  border: 'none',
                  background: 'none',
                  color: '#fff',
                  fontSize: '17px',
                  fontWeight: '500',
                  textAlign: 'left',
                  padding: '0',
                  cursor: 'pointer',
                  transition: 'color .2s,transform .2s',
                }}
                className="scpu"
              >
                Contact page →
              </a>
            </div>
          </div>
          <div
            style={{
              maxWidth: '1300px',
              margin: '56px auto 0',
              paddingTop: '28px',
              borderTop: '1px solid rgba(255,255,255,.15)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '24px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', gap: '18px', marginTop: '6px' }}>
              <a
                href="#"
                aria-label="social"
                style={{ color: '#fff', transition: 'transform .2s' }}
                className="scpv"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animation: 'wzBounce 2.4s 0s infinite' }}
                >
                  <rect x="3" y="3" width="18" height="18" rx="5"></rect>
                  <circle cx="12" cy="12" r="4"></circle>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor"></circle>
                </svg>
              </a>
              <a
                href="#"
                aria-label="social"
                style={{ color: '#fff', transition: 'transform .2s' }}
                className="scpv"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animation: 'wzBounce 2.4s 0.2s infinite' }}
                >
                  <circle cx="12" cy="12" r="9"></circle>
                  <path d="M13 21v-8h3l.5-3H13V8.5c0-.9.4-1.5 1.6-1.5H16.5V4.3A20 20 0 0 0 14 4c-2.4 0-4 1.5-4 4.2V10H7v3h3v8"></path>
                </svg>
              </a>
              <a
                href="#"
                aria-label="social"
                style={{ color: '#fff', transition: 'transform .2s' }}
                className="scpv"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animation: 'wzBounce 2.4s 0.4s infinite' }}
                >
                  <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.3 4 5 4"></path>
                </svg>
              </a>
              <a
                href="#"
                aria-label="social"
                style={{ color: '#fff', transition: 'transform .2s' }}
                className="scpv"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animation: 'wzBounce 2.4s 0.6000000000000001s infinite' }}
                >
                  <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"></path>
                </svg>
              </a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '14px',
                  color: '#B9B2AC',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFC72C"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                  <path d="M8 11V8a4 4 0 0 1 8 0v3"></path>
                </svg>
                Payments secured by
              </span>
              <span
                style={{
                  height: '44px',
                  padding: '0 14px',
                  borderRadius: '12px',
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  flex: 'none',
                }}
              >
                <img
                  src="/assets/nova.png"
                  alt="Nova"
                  style={{ height: '26px', width: 'auto', maxWidth: '90px', objectFit: 'contain' }}
                />
              </span>
              <span
                style={{
                  height: '44px',
                  padding: '0 14px',
                  borderRadius: '12px',
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  flex: 'none',
                }}
              >
                <img
                  src={'https://www.google.com/s2/favicons?domain=paystack.com&sz=128'}
                  alt=""
                  style={{ width: '22px', height: '22px', borderRadius: '5px', flex: 'none' }}
                />
                <span
                  style={{ fontSize: '17px', fontWeight: '800', color: '#011B33', letterSpacing: '-.02em' }}
                >
                  paystack
                </span>
              </span>
              <span
                style={{
                  height: '44px',
                  padding: '0 14px',
                  borderRadius: '12px',
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  flex: 'none',
                }}
              >
                <img
                  src={'https://www.google.com/s2/favicons?domain=flutterwave.com&sz=128'}
                  alt=""
                  style={{ width: '22px', height: '22px', borderRadius: '5px', flex: 'none' }}
                />
                <span
                  style={{ fontSize: '16px', fontWeight: '700', color: '#2A3362', letterSpacing: '-.01em' }}
                >
                  flutterwave
                </span>
              </span>
            </div>
          </div>
          <div
            style={{
              maxWidth: '1300px',
              margin: '24px auto 0',
              fontSize: '13.5px',
              lineHeight: '1.5',
              color: '#9C958F',
              textWrap: 'pretty',
            }}
          >
            Wheez is an independent service. It is not affiliated with, endorsed by or sponsored by Chowdeck, Glovo or
            any other delivery platform. All trademarks belong to their owners.
            <br />
            *Savings of up to 35% are the highest saving on a real cart checked in the last 30 days. Most carts save
            less.
          </div>
          <div style={{ maxWidth: '1300px', margin: '12px auto 0', fontSize: '13.5px', color: '#9C958F' }}>
            © 2026 Sendrail Technologies Ltd. All rights reserved.
          </div>
        </footer>
      </div>
      {$.dlOpen ? (
        <>
          <div
            onClick={$.closeDl}
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(17,17,17,.55)',
              zIndex: '90',
              animation: 'wzFade .2s',
            }}
          ></div>
          <div
            style={{
              position: 'fixed',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%,-50%)',
              zIndex: '91',
              width: 'min(420px,calc(100vw - 32px))',
              background: '#FFC72C',
              border: 'none',
              borderRadius: '28px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
              textAlign: 'center',
              animation: 'wzPop .35s cubic-bezier(.2,.8,.2,1)',
            }}
          >
            <button
              onClick={$.closeDl}
              style={{
                position: 'absolute',
                right: '14px',
                top: '14px',
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                border: '2px solid #111',
                background: '#fff',
                cursor: 'pointer',
                fontWeight: '800',
              }}
            >
              ✕
            </button>
            <div
              style={{
                fontSize: '38px',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                lineHeight: '.9',
              }}
            >
              Scan to download wheez
            </div>
            <div
              style={{
                width: '200px',
                height: '200px',
                background: '#fff',
                border: 'none',
                borderRadius: '18px',
                display: 'grid',
                gridTemplateColumns: 'repeat(9,1fr)',
                gap: '3px',
                padding: '14px',
                boxSizing: 'border-box',
              }}
            >
              {each($.qr, (q, i38) => (
                <Fragment key={i38}>
                  <span style={{ background: q?.c ?? '', borderRadius: '2px' }}></span>
                </Fragment>
              ))}
            </div>
            <span style={{ fontSize: '14px', fontWeight: '600' }}>Point your phone camera at the code</span>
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
        </>
      ) : null}
      {$.saveLater ? (
        <>
          <div
            onClick={$.closeSave}
            style={{ position: 'fixed', inset: '0', background: 'rgba(17,17,17,.5)', zIndex: '90' }}
          ></div>
          <div
            style={{
              position: 'fixed',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%,-50%)',
              zIndex: '91',
              width: 'min(440px,calc(100vw - 32px))',
              background: '#fff',
              borderRadius: '24px',
              padding: '26px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              animation: 'wzPop .3s',
            }}
          >
            <div
              style={{ fontSize: '28px', fontWeight: '800', fontStretch: '100%', textTransform: 'uppercase' }}
            >
              Save and finish later
            </div>
            <span style={{ color: '#5C5550' }}>We'll send a link to pick up where you left off.</span>
            <input
              value={$.saveTo ?? ''}
              onChange={$.onSaveTo}
              placeholder="Email or phone number"
              style={{
                height: '56px',
                border: '2px solid #E2DDD8',
                borderRadius: '14px',
                padding: '0 16px',
                fontSize: '16px',
                outline: 'none',
              }}
            />
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                onClick={$.closeSave}
                style={{
                  height: '50px',
                  padding: '0 18px',
                  border: 'none',
                  background: 'none',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={$.doSave}
                style={{
                  height: '50px',
                  padding: '0 10px 0 20px',
                  border: 'none',
                  borderRadius: '12px',
                  background: '#111',
                  color: '#fff',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                Send link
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
      {$.hasToast ? (
        <>
          <div
            style={{
              position: 'fixed',
              left: '50%',
              bottom: '96px',
              transform: 'translateX(-50%)',
              zIndex: '95',
              background: '#111',
              color: '#fff',
              padding: '14px 22px',
              borderRadius: '14px',
              fontWeight: '700',
              boxShadow: '0 10px 30px rgba(0,0,0,.25)',
              animation: 'wzUp .25s',
              maxWidth: 'calc(100vw - 32px)',
              textAlign: 'center',
            }}
          >
            {t($.toast)}
          </div>
        </>
      ) : null}
      {$.mobileBar ? (
        <>
          <div style={{ position: 'fixed', left: '10px', right: '10px', bottom: '10px', zIndex: '60' }}>
            <button
              onClick={$.dl}
              style={{
                width: '100%',
                height: '60px',
                borderRadius: '18px',
                border: 'none',
                background: '#FFC72C',
                color: '#111',
                fontSize: '18px',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                boxShadow: '0 8px 24px rgba(0,0,0,.25)',
              }}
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
        </>
      ) : null}
    </>
  );
}
