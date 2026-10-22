import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "faq"
export default function FaqPage({ $ }) {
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
              color: '#111',
              animation: 'wzUp .6s .1s both',
              textWrap: 'balance',
            }}
          >
            {'Questions? '}
            <span style={{ color: '#FF0000' }}>Answers.</span>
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
            Search or browse by who you are.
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
            <div style={{ position: 'relative', width: 'min(560px,90vw)' }}>
              <input
                value={$.faqQ ?? ''}
                onChange={$.onFaqQ}
                placeholder="Search for help…"
                style={{
                  border: '2px solid #111',
                  borderRadius: '14px',
                  padding: '0 18px',
                  fontSize: '16px',
                  outline: 'none',
                  background: '#fff',
                  width: '100%',
                  boxSizing: 'border-box',
                  paddingLeft: '52px',
                  height: '62px',
                }}
              />
              <span style={{ position: 'absolute', left: '18px', top: '19px' }}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#111"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ animation: 'wzBounce 2s infinite', flex: 'none' }}
                >
                  <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"></path>
                </svg>
              </span>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{ background: '#F7F2E9', padding: $.pad ?? '', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
            <div
              style={{
                display: 'flex',
                background: '#fff',
                border: 'none',
                borderRadius: '999px',
                padding: '5px',
                gap: '4px',
              }}
            >
              {each($.faqTabs, (item33, i33) => (
                <Fragment key={i33}>
                  <button
                    onClick={item33?.onClick}
                    style={{
                      height: '46px',
                      padding: '0 22px',
                      border: 'none',
                      borderRadius: '999px',
                      background: item33?.bg ?? '',
                      color: item33?.fg ?? '',
                      fontSize: '16px',
                      fontWeight: '800',
                      cursor: 'pointer',
                      transition: 'background .2s',
                    }}
                  >
                    {t(item33?.l)}
                  </button>
                </Fragment>
              ))}
            </div>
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
            {each($.faqList, (f, i34) => (
              <Fragment key={i34}>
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
          {$.faqEmpty ? (
            <>
              <div style={{ textAlign: 'center', padding: '30px', fontSize: '18px' }}>
                No matches. Try another word, or chat with us.
              </div>
            </>
          ) : null}
          <div
            style={{
              maxWidth: '860px',
              margin: '40px auto 0',
              background: '#0E7A45',
              color: '#fff',
              border: 'none',
              borderRadius: '26px',
              padding: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{ fontSize: '28px', fontWeight: '800', fontStretch: '100%', textTransform: 'uppercase' }}
            >
              Still stuck?
            </span>
            <button
              onClick={$.G_contact}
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
              Chat with us on WhatsApp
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
    </>
  );
}
