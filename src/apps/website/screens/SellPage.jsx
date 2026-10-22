import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "sell"
export default function SellPage({ $ }) {
  return (
    <>
      <section
        style={{
          background: '#FFC72C',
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
            {'More orders. '}
            <span style={{ color: '#FF4F00' }}>Zero</span>
            {' wahala.'}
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
            Restaurants, supermarkets, pharmacies and stores: receive pre-paid Wheez orders, accept in one
            tap, and we handle delivery.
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
              onClick={$.G_apply}
              style={{
                alignSelf: 'flex-start',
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
              Start your application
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
              onClick={$.G_status}
              style={{
                border: 'none',
                background: 'none',
                color: '#231F20',
                fontWeight: '700',
                fontSize: '16px',
                cursor: 'pointer',
                textDecoration: 'underline',
                textUnderlineOffset: '4px',
              }}
            >
              Already applied? Check your status →
            </button>
          </div>
          <div style={{ position: 'absolute', right: '0', top: '20px' }}>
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
                transform: 'rotate(8deg)',
                boxShadow: 'none',
                animation: 'wzWiggle 3s ease-in-out infinite',
                whiteSpace: 'nowrap',
              }}
            >
              Sell on Wheez!
            </span>
          </div>
        </div>
      </section>
      <section
        style={{ background: '#F7F2E9', padding: $.pad ?? '', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '18px',
              marginBottom: '40px',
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
                color: '#111',
                textAlign: 'center',
                textWrap: 'balance',
              }}
            >
              {'Who can '}
              <span style={{ color: '#FF0000' }}>join</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: $.grid4 ?? '', gap: '16px' }}>
            <div
              style={{
                background: '#FFC72C',
                border: 'none',
                borderRadius: '26px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                minHeight: '200px',
                justifyContent: 'space-between',
                transition: 'transform .3s',
              }}
              className="scpg"
            >
              <span
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  background: '#111',
                  color: '#FFC72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ animation: 'wzWiggle 2.6s ease-in-out infinite', flex: 'none' }}
                >
                  <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"></path>
                </svg>
              </span>
              <span
                style={{
                  fontSize: '28px',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.95',
                }}
              >
                {'Restaurants & food spots'}
              </span>
            </div>
            <div
              style={{
                background: '#A9CBF5',
                border: 'none',
                borderRadius: '26px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                minHeight: '200px',
                justifyContent: 'space-between',
                transition: 'transform .3s',
              }}
              className="scph"
            >
              <span
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  background: '#111',
                  color: '#A9CBF5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ animation: 'wzWiggle 2.6s ease-in-out infinite', flex: 'none' }}
                >
                  <path d="M17.21 9l-4.38-6.56a1 1 0 0 0-1.66 0L6.79 9H2a1 1 0 0 0-.96 1.27l2.54 9.27A2 2 0 0 0 5.5 21h13a2 2 0 0 0 1.93-1.46l2.54-9.27A1 1 0 0 0 22 9h-4.79zM9 9l3-4.4L15 9H9zm3 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"></path>
                </svg>
              </span>
              <span
                style={{
                  fontSize: '28px',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.95',
                }}
              >
                {'Supermarkets & grocery stores'}
              </span>
            </div>
            <div
              style={{
                background: '#fff',
                border: 'none',
                borderRadius: '26px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                minHeight: '200px',
                justifyContent: 'space-between',
                transition: 'transform .3s',
              }}
              className="scpg"
            >
              <span
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  background: '#111',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ animation: 'wzWiggle 2.6s ease-in-out infinite', flex: 'none' }}
                >
                  <path d="M9.9 4.9a5 5 0 0 1 7.07 0l2.13 2.13a5 5 0 0 1 0 7.07L16.3 16.9 7.1 7.7z"></path>
                  <path
                    d="M5.7 9.1 14.9 18.3l-.8.8a5 5 0 0 1-7.07 0l-2.13-2.13a5 5 0 0 1 0-7.07z"
                    opacity=".55"
                  ></path>
                </svg>
              </span>
              <span
                style={{
                  fontSize: '28px',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.95',
                }}
              >
                Pharmacies
              </span>
            </div>
            <div
              style={{
                background: '#FFE9E9',
                border: 'none',
                borderRadius: '26px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                minHeight: '200px',
                justifyContent: 'space-between',
                transition: 'transform .3s',
              }}
              className="scph"
            >
              <span
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  background: '#111',
                  color: '#FFE9E9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ animation: 'wzWiggle 2.6s ease-in-out infinite', flex: 'none' }}
                >
                  <path d="M12 2 3 6.5l9 4.5 9-4.5z"></path>
                  <path d="M2.5 8.2v9.4l8.5 4.3v-9.4z" opacity=".75"></path>
                  <path d="M21.5 8.2v9.4L13 21.9v-9.4z" opacity=".5"></path>
                </svg>
              </span>
              <span
                style={{
                  fontSize: '28px',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.95',
                }}
              >
                {'Bakeries, drinks & other stores'}
              </span>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{ background: '#FAF9F7', padding: $.pad ?? '', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '18px',
              marginBottom: '40px',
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
                color: '#231F20',
                textAlign: 'center',
                textWrap: 'balance',
              }}
            >
              {'How it works '}
              <span style={{ color: '#FF4F00' }}>for vendors</span>
            </h2>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              maxWidth: '860px',
              margin: '0 auto',
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: '18px',
                alignItems: 'flex-start',
                background: '#fff',
                border: 'none',
                borderRadius: '22px',
                padding: '20px 22px',
                transform: 'rotate(-0.6deg)',
                transition: 'transform .25s',
                animation: 'wzUp .5s 0s both',
              }}
              className="scpi"
            >
              <span
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '50%',
                  background: '#111',
                  color: '#FFC72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  fontWeight: '800',
                  flex: 'none',
                  animation: 'wzPulse 2.4s 0s infinite',
                }}
              >
                1
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span
                  style={{
                    fontSize: '24px',
                    fontWeight: '800',
                    fontStretch: '100%',
                    textTransform: 'uppercase',
                    lineHeight: '1',
                  }}
                >
                  Apply online.
                </span>
                <span style={{ fontSize: '16.5px', lineHeight: '1.5', color: '#3A3430' }}>
                  Takes about [10] minutes.
                </span>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                gap: '18px',
                alignItems: 'flex-start',
                background: '#fff',
                border: 'none',
                borderRadius: '22px',
                padding: '20px 22px',
                transform: 'rotate(0.6deg)',
                transition: 'transform .25s',
                animation: 'wzUp .5s 0.08s both',
              }}
              className="scpi"
            >
              <span
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '50%',
                  background: '#111',
                  color: '#FFC72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  fontWeight: '800',
                  flex: 'none',
                  animation: 'wzPulse 2.4s 0.2s infinite',
                }}
              >
                2
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span
                  style={{
                    fontSize: '24px',
                    fontWeight: '800',
                    fontStretch: '100%',
                    textTransform: 'uppercase',
                    lineHeight: '1',
                  }}
                >
                  We verify you.
                </span>
                <span style={{ fontSize: '16.5px', lineHeight: '1.5', color: '#3A3430' }}>
                  We check your details and documents within [2–3] working days.
                </span>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                gap: '18px',
                alignItems: 'flex-start',
                background: '#fff',
                border: 'none',
                borderRadius: '22px',
                padding: '20px 22px',
                transform: 'rotate(-0.6deg)',
                transition: 'transform .25s',
                animation: 'wzUp .5s 0.16s both',
              }}
              className="scpi"
            >
              <span
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '50%',
                  background: '#111',
                  color: '#FFC72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  fontWeight: '800',
                  flex: 'none',
                  animation: 'wzPulse 2.4s 0.4s infinite',
                }}
              >
                3
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span
                  style={{
                    fontSize: '24px',
                    fontWeight: '800',
                    fontStretch: '100%',
                    textTransform: 'uppercase',
                    lineHeight: '1',
                  }}
                >
                  Quick onboarding call.
                </span>
                <span style={{ fontSize: '16.5px', lineHeight: '1.5', color: '#3A3430' }}>
                  We set up your vendor app and notifications.
                </span>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                gap: '18px',
                alignItems: 'flex-start',
                background: '#fff',
                border: 'none',
                borderRadius: '22px',
                padding: '20px 22px',
                transform: 'rotate(0.6deg)',
                transition: 'transform .25s',
                animation: 'wzUp .5s 0.24s both',
              }}
              className="scpi"
            >
              <span
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '50%',
                  background: '#111',
                  color: '#FFC72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  fontWeight: '800',
                  flex: 'none',
                  animation: 'wzPulse 2.4s 0.6000000000000001s infinite',
                }}
              >
                4
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span
                  style={{
                    fontSize: '24px',
                    fontWeight: '800',
                    fontStretch: '100%',
                    textTransform: 'uppercase',
                    lineHeight: '1',
                  }}
                >
                  Start receiving orders.
                </span>
                <span style={{ fontSize: '16.5px', lineHeight: '1.5', color: '#3A3430' }}>
                  Paid orders arrive by app, email and WhatsApp.
                </span>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                gap: '18px',
                alignItems: 'flex-start',
                background: '#fff',
                border: 'none',
                borderRadius: '22px',
                padding: '20px 22px',
                transform: 'rotate(-0.6deg)',
                transition: 'transform .25s',
                animation: 'wzUp .5s 0.32s both',
              }}
              className="scpi"
            >
              <span
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '50%',
                  background: '#111',
                  color: '#FFC72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  fontWeight: '800',
                  flex: 'none',
                  animation: 'wzPulse 2.4s 0.8s infinite',
                }}
              >
                5
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span
                  style={{
                    fontSize: '24px',
                    fontWeight: '800',
                    fontStretch: '100%',
                    textTransform: 'uppercase',
                    lineHeight: '1',
                  }}
                >
                  We send the rider.
                </span>
                <span style={{ fontSize: '16.5px', lineHeight: '1.5', color: '#3A3430' }}>
                  The closest courier picks up from your store.
                </span>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                gap: '18px',
                alignItems: 'flex-start',
                background: '#fff',
                border: 'none',
                borderRadius: '22px',
                padding: '20px 22px',
                transform: 'rotate(0.6deg)',
                transition: 'transform .25s',
                animation: 'wzUp .5s 0.4s both',
              }}
              className="scpi"
            >
              <span
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '50%',
                  background: '#111',
                  color: '#FFC72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  fontWeight: '800',
                  flex: 'none',
                  animation: 'wzPulse 2.4s 1s infinite',
                }}
              >
                6
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span
                  style={{
                    fontSize: '24px',
                    fontWeight: '800',
                    fontStretch: '100%',
                    textTransform: 'uppercase',
                    lineHeight: '1',
                  }}
                >
                  Get paid.
                </span>
                <span style={{ fontSize: '16.5px', lineHeight: '1.5', color: '#3A3430' }}>
                  Settlements to your bank account [daily / weekly].
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{ background: '#FFC72C', padding: $.pad ?? '', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '18px',
              marginBottom: '40px',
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
                color: '#111',
                textAlign: 'center',
                textWrap: 'balance',
              }}
            >
              {'Why stores '}
              <span style={{ color: '#FF0000' }}>love</span>
              {' wheez'}
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: $.grid3 ?? '', gap: '16px' }}>
            <div
              style={{
                background: '#fff',
                border: 'none',
                borderRadius: '26px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                transition: 'transform .25s,box-shadow .25s',
                animation: 'wzUp .6s 0s both',
              }}
              className="scpj"
            >
              <span
                style={{
                  width: '58px',
                  height: '58px',
                  borderRadius: '16px',
                  background: '#111',
                  color: '#FFC72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ animation: 'wzWiggle 2.2s ease-in-out infinite', flex: 'none' }}
                >
                  <path
                    fillRule="evenodd"
                    d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm9 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM5 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm14 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"
                  ></path>
                </svg>
              </span>
              <div
                style={{
                  fontSize: '26px',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.95',
                }}
              >
                Pre-paid orders only.
              </div>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.5', color: '#3A3430' }}>
                Every order is paid securely before it reaches you.
              </p>
            </div>
            <div
              style={{
                background: '#fff',
                border: 'none',
                borderRadius: '26px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                transition: 'transform .25s,box-shadow .25s',
                animation: 'wzUp .6s 0.1s both',
              }}
              className="scpj"
            >
              <span
                style={{
                  width: '58px',
                  height: '58px',
                  borderRadius: '16px',
                  background: '#111',
                  color: '#FFC72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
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
                  style={{ animation: 'wzWiggle 2.3s ease-in-out infinite', flex: 'none' }}
                >
                  <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                </svg>
              </span>
              <div
                style={{
                  fontSize: '26px',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.95',
                }}
              >
                Accept or decline in one tap.
              </div>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.5', color: '#3A3430' }}>
                Simple, clean vendor app.
              </p>
            </div>
            <div
              style={{
                background: '#fff',
                border: 'none',
                borderRadius: '26px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                transition: 'transform .25s,box-shadow .25s',
                animation: 'wzUp .6s 0.2s both',
              }}
              className="scpj"
            >
              <span
                style={{
                  width: '58px',
                  height: '58px',
                  borderRadius: '16px',
                  background: '#111',
                  color: '#FFC72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ animation: 'wzWiggle 2.4s ease-in-out infinite', flex: 'none' }}
                >
                  <path d="M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4a1.5 1.5 0 0 0-3 0v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"></path>
                </svg>
              </span>
              <div
                style={{
                  fontSize: '26px',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.95',
                }}
              >
                Notifications everywhere.
              </div>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.5', color: '#3A3430' }}>
                App push, email and WhatsApp, so you never miss an order.
              </p>
            </div>
            <div
              style={{
                background: '#fff',
                border: 'none',
                borderRadius: '26px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                transition: 'transform .25s,box-shadow .25s',
                animation: 'wzUp .6s 0.30000000000000004s both',
              }}
              className="scpj"
            >
              <span
                style={{
                  width: '58px',
                  height: '58px',
                  borderRadius: '16px',
                  background: '#111',
                  color: '#FFC72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ animation: 'wzWiggle 2.5s ease-in-out infinite', flex: 'none' }}
                >
                  <path d="M12 2 3 6.5l9 4.5 9-4.5z"></path>
                  <path d="M2.5 8.2v9.4l8.5 4.3v-9.4z" opacity=".75"></path>
                  <path d="M21.5 8.2v9.4L13 21.9v-9.4z" opacity=".5"></path>
                </svg>
              </span>
              <div
                style={{
                  fontSize: '26px',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.95',
                }}
              >
                Out of stock? Easy.
              </div>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.5', color: '#3A3430' }}>
                Mark an item unavailable and the customer is refunded automatically.
              </p>
            </div>
            <div
              style={{
                background: '#fff',
                border: 'none',
                borderRadius: '26px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                transition: 'transform .25s,box-shadow .25s',
                animation: 'wzUp .6s 0s both',
              }}
              className="scpj"
            >
              <span
                style={{
                  width: '58px',
                  height: '58px',
                  borderRadius: '16px',
                  background: '#111',
                  color: '#FFC72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ animation: 'wzWiggle 2.6s ease-in-out infinite', flex: 'none' }}
                >
                  <path
                    fillRule="evenodd"
                    d="M5 13a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM19 13a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"
                  ></path>
                  <path d="M9 17h5l3.2-6.5H15L13.8 7H10.5v2h1.9l.6 1.5H9.5L7.6 13.4A5 5 0 0 1 9 17z"></path>
                  <rect x="1.5" y="7.5" width="6.5" height="4.5" rx="1.2"></rect>
                </svg>
              </span>
              <div
                style={{
                  fontSize: '26px',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.95',
                }}
              >
                No delivery headaches.
              </div>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.5', color: '#3A3430' }}>
                We book and track the rider.
              </p>
            </div>
            <div
              style={{
                background: '#fff',
                border: 'none',
                borderRadius: '26px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                transition: 'transform .25s,box-shadow .25s',
                animation: 'wzUp .6s 0.1s both',
              }}
              className="scpj"
            >
              <span
                style={{
                  width: '58px',
                  height: '58px',
                  borderRadius: '16px',
                  background: '#111',
                  color: '#FFC72C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ animation: 'wzWiggle 2.2s ease-in-out infinite', flex: 'none' }}
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"></path>
                </svg>
              </span>
              <div
                style={{
                  fontSize: '26px',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.95',
                }}
              >
                Clear payouts.
              </div>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.5', color: '#3A3430' }}>
                See every order and settlement in one place.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{ background: '#C7B8E5', padding: $.pad ?? '', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative' }}>
          <div
            style={{ display: 'grid', gridTemplateColumns: $.grid2 ?? '', gap: '32px', alignItems: 'start' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <h2
                style={{
                  margin: '0',
                  fontSize: $.h3 ?? '',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  lineHeight: '.92',
                  letterSpacing: '-.025em',
                  color: '#111',
                  textAlign: 'left',
                  textWrap: 'balance',
                }}
              >
                {"What you'll "}
                <span style={{ color: '#FF0000' }}>need</span>
              </h2>
              <p style={{ margin: '0', fontSize: '18px', lineHeight: '1.5' }}>
                Have these ready and the form takes about 10 minutes.
              </p>
              <button
                onClick={$.G_apply}
                style={{
                  alignSelf: 'flex-start',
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
                Start your application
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
            <div
              style={{
                background: '#fff',
                border: 'none',
                borderRadius: '26px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  padding: '12px 4px',
                  borderTop: 'none',
                  fontSize: '17px',
                  lineHeight: '1.4',
                }}
              >
                <span
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: '#0E7A45',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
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
                    style={{ animation: 'wzPop .5s 0s both', flex: 'none' }}
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>Business name, address and opening hours</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  padding: '12px 4px',
                  borderTop: '2px dashed #E2DDD8',
                  fontSize: '17px',
                  lineHeight: '1.4',
                }}
              >
                <span
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: '#0E7A45',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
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
                    style={{ animation: 'wzPop .5s 0.1s both', flex: 'none' }}
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>Owner or manager contact details</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  padding: '12px 4px',
                  borderTop: '2px dashed #E2DDD8',
                  fontSize: '17px',
                  lineHeight: '1.4',
                }}
              >
                <span
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: '#0E7A45',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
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
                    style={{ animation: 'wzPop .5s 0.2s both', flex: 'none' }}
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>CAC registration number (business name or company)</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  padding: '12px 4px',
                  borderTop: '2px dashed #E2DDD8',
                  fontSize: '17px',
                  lineHeight: '1.4',
                }}
              >
                <span
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: '#0E7A45',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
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
                    style={{ animation: 'wzPop .5s 0.30000000000000004s both', flex: 'none' }}
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>A valid ID for the owner or manager</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  padding: '12px 4px',
                  borderTop: '2px dashed #E2DDD8',
                  fontSize: '17px',
                  lineHeight: '1.4',
                }}
              >
                <span
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: '#0E7A45',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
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
                    style={{ animation: 'wzPop .5s 0.4s both', flex: 'none' }}
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>Bank account for payouts (in the business or owner's name)</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  padding: '12px 4px',
                  borderTop: '2px dashed #E2DDD8',
                  fontSize: '17px',
                  lineHeight: '1.4',
                }}
              >
                <span
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: '#0E7A45',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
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
                    style={{ animation: 'wzPop .5s 0.5s both', flex: 'none' }}
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>
                  <b>Pharmacies:</b>
                  {' PCN premises licence and superintendent pharmacist details'}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  padding: '12px 4px',
                  borderTop: '2px dashed #E2DDD8',
                  fontSize: '17px',
                  lineHeight: '1.4',
                }}
              >
                <span
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: '#0E7A45',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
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
                    style={{ animation: 'wzPop .5s 0.6000000000000001s both', flex: 'none' }}
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                  </svg>
                </span>
                <span>Your logo and a few photos (optional, but they help)</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{ background: '#F7F2E9', padding: $.pad ?? '', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '18px',
              marginBottom: '40px',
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
                color: '#111',
                textAlign: 'center',
                textWrap: 'balance',
              }}
            >
              {'Vendor '}
              <span style={{ color: '#FF0000' }}>FAQ</span>
            </h2>
          </div>
          <div
            style={{
              maxWidth: '860px',
              margin: '0 auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              width: '100%',
            }}
          >
            {each($.faqVendor, (f, i11) => (
              <Fragment key={i11}>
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
              <span style={{ color: '#FFC72C' }}>grow</span>
              {' with wheez?'}
            </h2>
            <button
              onClick={$.G_apply}
              style={{
                alignSelf: 'flex-start',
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
              Start your application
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
    </>
  );
}
