import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "legal"
export default function LegalPage({ $ }) {
  return (
    <>
      <section
        style={{
          background: '#111',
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
            {t($.legalTitle)}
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
            Last updated [date]. This page will be drafted by our lawyers.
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
            style={{
              maxWidth: '760px',
              margin: '0 auto',
              background: '#fff',
              borderRadius: '24px',
              padding: '32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              fontSize: '17px',
              lineHeight: '1.6',
            }}
          >
            <p style={{ margin: '0' }}>
              {'[Legal copy for '}
              {t($.legalTitle)}
              {
                ' goes here. Cover: how Wheez works, pricing, payments, cancellations and refunds, data we collect (connected-app data, screenshots, vendor and rider documents, bank details), storage, NDPA compliance and your rights.]'
              }
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {each($.legalLinks, (l, i37) => (
                <Fragment key={i37}>
                  <button
                    onClick={l?.onClick}
                    style={{
                      height: '40px',
                      padding: '0 14px',
                      borderRadius: '999px',
                      border: '2px solid #111',
                      background: '#fff',
                      fontWeight: '700',
                      cursor: 'pointer',
                    }}
                    className="scpt"
                  >
                    {t(l?.l)}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
