import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "riders"
export default function RidersPage({ $ }) {
  return (
    <>
      <section
        style={{
          background: '#FF0000',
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
            {'Ride with wheez. '}
            <span style={{ color: '#FFC72C' }}>Earn</span>
            {' on every trip.'}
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
            Deliver food, groceries and pharmacy orders across Lagos. Flexible hours, pre-paid orders and
            clear weekly payouts.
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
              onClick={$.G_rideApply}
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
              Apply to ride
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
              onClick={$.dl}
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
          </div>
          <div style={{ position: 'absolute', left: '0', bottom: '-20px' }}>
            <span
              style={{
                display: 'inline-block',
                background: '#FFC72C',
                color: '#111',
                border: 'none',
                borderRadius: '14px',
                padding: '10px 16px',
                fontSize: '20px',
                fontWeight: '800',
                fontStretch: '100%',
                textTransform: 'uppercase',
                transform: 'rotate(-8deg)',
                boxShadow: 'none',
                animation: 'wzWiggle 3s ease-in-out infinite',
                whiteSpace: 'nowrap',
              }}
            >
              {'Ride & earn!'}
            </span>
          </div>
        </div>
      </section>
      <div
        style={{
          background: '#FFC72C',
          color: '#111',
          overflow: 'hidden',
          padding: '22px 0',
          borderTop: '3px solid #111',
          borderBottom: '3px solid #111',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: '22px',
            width: 'max-content',
            animation: 'wzMarq 26s linear infinite',
            fontSize: 'clamp(22px,3vw,36px)',
            fontWeight: '800',
            fontStretch: '100%',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Motorbike</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Car</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Van</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Bicycle</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Weekly payouts</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Flexible hours</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Motorbike</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Car</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Van</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Bicycle</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Weekly payouts</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Flexible hours</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Motorbike</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Car</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Van</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Bicycle</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Weekly payouts</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Flexible hours</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Motorbike</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Car</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Van</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Bicycle</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Weekly payouts</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <span>Flexible hours</span>
          </span>
        </div>
      </div>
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
              {'Why ride '}
              <span style={{ color: '#FF0000' }}>with us</span>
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
                  background: '#FF0000',
                  color: '#fff',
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
                Clear payouts.
              </div>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.5', color: '#3A3430' }}>
                Every trip shows what you earn before you accept. Paid.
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
                  background: '#FF0000',
                  color: '#fff',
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
                  style={{ animation: 'wzWiggle 2.3s ease-in-out infinite', flex: 'none' }}
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm1 5h-2v6.1l5 3 1-1.7-4-2.4z"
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
                Your hours.
              </div>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.5', color: '#3A3430' }}>
                Go online when you want. No minimum shifts.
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
                  background: '#FF0000',
                  color: '#fff',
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
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"></path>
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
                Smart pickups.
              </div>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.5', color: '#3A3430' }}>
                We match you with orders near you, so less riding empty.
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
                  background: '#FF0000',
                  color: '#fff',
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
                  <path
                    fillRule="evenodd"
                    d="M6 3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm6 4.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 2.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"
                  ></path>
                  <rect x="5" y="18.5" width="3" height="3.5" rx="1"></rect>
                  <rect x="16" y="18.5" width="3" height="3.5" rx="1"></rect>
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
                Pre-paid orders.
              </div>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.5', color: '#3A3430' }}>
                Customers have already paid. No cash wahala.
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
                  background: '#FF0000',
                  color: '#fff',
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
                One app, all alerts.
              </div>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.5', color: '#3A3430' }}>
                New trips, pickup details and customer notes in one place.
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
                  background: '#FF0000',
                  color: '#fff',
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
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path>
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
                Real support.
              </div>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.5', color: '#3A3430' }}>
                A WhatsApp line for riders, open every day.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section style={{ background: '#111', padding: $.pad ?? '', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative' }}>
          <div
            style={{ display: 'grid', gridTemplateColumns: $.grid2 ?? '', gap: '32px', alignItems: 'center' }}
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
                  color: '#fff',
                  textAlign: 'left',
                  textWrap: 'balance',
                }}
              >
                {'What you '}
                <span style={{ color: '#FFC72C' }}>need</span>
              </h2>
              <p style={{ margin: '0', fontSize: '18px', color: '#E2DDD8', lineHeight: '1.5' }}>
                Got these? You can apply in about 5 minutes.
              </p>
              <button
                onClick={$.G_rideApply}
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
                Apply to ride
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
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '10px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: '#FFC72C',
                  color: '#111',
                  border: 'none',
                  borderRadius: '999px',
                  padding: '12px 22px 12px 16px',
                  fontSize: 'clamp(17px,2vw,22px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  transform: 'rotate(-1.5deg)',
                  animation: 'wzUp .6s 0s both',
                  transition: 'transform .2s',
                }}
                className="scpk"
              >
                18 years or older
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: '#FFC72C',
                  color: '#111',
                  border: 'none',
                  borderRadius: '999px',
                  padding: '12px 22px 12px 16px',
                  fontSize: 'clamp(17px,2vw,22px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  transform: 'rotate(1.5deg)',
                  animation: 'wzUp .6s 0.12s both',
                  transition: 'transform .2s',
                }}
                className="scpk"
              >
                A motorbike, car, van or bicycle
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: '#FFC72C',
                  color: '#111',
                  border: 'none',
                  borderRadius: '999px',
                  padding: '12px 22px 12px 16px',
                  fontSize: 'clamp(17px,2vw,22px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  transform: 'rotate(-1.5deg)',
                  animation: 'wzUp .6s 0.24s both',
                  transition: 'transform .2s',
                }}
                className="scpk"
              >
                Driver's licence or rider permit
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: '#FFC72C',
                  color: '#111',
                  border: 'none',
                  borderRadius: '999px',
                  padding: '12px 22px 12px 16px',
                  fontSize: 'clamp(17px,2vw,22px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  transform: 'rotate(1.5deg)',
                  animation: 'wzUp .6s 0.36s both',
                  transition: 'transform .2s',
                }}
                className="scpk"
              >
                A valid ID (NIN, passport or voter's card)
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: '#FFC72C',
                  color: '#111',
                  border: 'none',
                  borderRadius: '999px',
                  padding: '12px 22px 12px 16px',
                  fontSize: 'clamp(17px,2vw,22px)',
                  fontWeight: '800',
                  fontStretch: '100%',
                  textTransform: 'uppercase',
                  transform: 'rotate(-1.5deg)',
                  animation: 'wzUp .6s 0.48s both',
                  transition: 'transform .2s',
                }}
                className="scpk"
              >
                A smartphone and a Nigerian bank account
              </span>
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
              {'Rider '}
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
            {each($.faqRider, (f, i12) => (
              <Fragment key={i12}>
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
    </>
  );
}
