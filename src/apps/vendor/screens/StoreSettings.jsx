import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: 08 Store & settings
export default function StoreSettings({ $ }) {
  return (
    <div
      data-screen-label="08 Store & settings"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        padding: '14px 16px 24px',
        maxWidth: '640px',
        margin: '0 auto',
        boxSizing: 'border-box',
        width: '100%',
      }}
    >
      <span style={{ fontSize: '26px', fontWeight: '800', letterSpacing: '-.02em' }}>Store</span>
      <div
        style={{
          border: '2px solid #EDE3DB',
          borderRadius: '20px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: '#F2622E',
              color: '#fff',
              fontWeight: '800',
              fontSize: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            {t($.storeInit)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', minWidth: '0' }}>
            <span style={{ fontSize: '18px', fontWeight: '800' }}>{t($.storeName)}</span>
            <span style={{ fontSize: '14px', color: '#7D6B60', lineHeight: '1.35' }}>{t($.storeAddr)}</span>
          </div>
        </div>
        <div
          style={{
            height: '96px',
            borderRadius: '14px',
            background: 'repeating-linear-gradient(135deg,#F4EDE7 0 10px,#EFE6DE 10px 20px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: '14px',
            fontWeight: '700',
            color: '#7D6B60',
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#F2622E"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 21s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"></path>
          </svg>
          Map pin set
        </div>
        <button
          onClick={$.askUpdate}
          style={{
            height: '52px',
            borderRadius: '14px',
            border: '2px solid #EDE3DB',
            background: '#fff',
            fontSize: '15px',
            fontWeight: '700',
            cursor: 'pointer',
          }}
        >
          Logo, photos or address wrong? Ask Wheez to update
        </button>
      </div>
      <div
        style={{
          border: '2px solid #EDE3DB',
          borderRadius: '20px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#7D6B60' }}>
          PICKUP INSTRUCTIONS FOR RIDERS
        </span>
        <textarea
          value={$.pickup ?? ''}
          onChange={$.onPickup}
          rows={2}
          style={{
            border: '2px solid #EDE3DB',
            borderRadius: '14px',
            padding: '12px',
            fontSize: '16px',
            resize: 'none',
            outline: 'none',
          }}
        ></textarea>
        <button
          onClick={$.savePickup}
          style={{
            height: '52px',
            border: 'none',
            borderRadius: '14px',
            background: '#3A2419',
            color: '#fff',
            fontSize: '15px',
            fontWeight: '800',
            cursor: 'pointer',
          }}
        >
          Save
        </button>
      </div>
      {$.isOwner ? (
        <>
          <div
            style={{
              border: '2px solid #EDE3DB',
              borderRadius: '20px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#7D6B60' }}>
              DEFAULT PREP TIME
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,minmax(0,1fr))', gap: '6px' }}>
              {each($.defPrepOpts, (o, i12) => (
                <Fragment key={i12}>
                  <button
                    onClick={o?.on}
                    style={{
                      height: '52px',
                      borderRadius: '12px',
                      border: `2px solid ${o?.bd ?? ''}`,
                      background: o?.bg ?? '',
                      color: o?.fg ?? '',
                      fontSize: '15px',
                      fontWeight: '800',
                      cursor: 'pointer',
                    }}
                  >
                    {t(o?.label)}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>
          <div
            style={{
              border: '2px solid #EDE3DB',
              borderRadius: '20px',
              padding: '6px 16px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <span
              style={{
                fontSize: '13px',
                fontWeight: '800',
                letterSpacing: '.06em',
                color: '#7D6B60',
                paddingTop: '10px',
              }}
            >
              STAFF
            </span>
            {each($.staffL, (p, i13) => (
              <Fragment key={i13}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    minHeight: '56px',
                    borderBottom: '1px solid #F2EBE5',
                  }}
                >
                  <div style={{ flex: '1', display: 'flex', flexDirection: 'column', minWidth: '0' }}>
                    <span style={{ fontSize: '16px', fontWeight: '800' }}>
                      {t(p?.name)} <span style={{ fontWeight: '600', color: '#7D6B60' }}>· {t(p?.role)}</span>
                    </span>
                    <span style={{ fontSize: '13px', color: '#7D6B60' }}>{t(p?.phone)}</span>
                  </div>
                  {p?.canRemove ? (
                    <>
                      <button
                        onClick={p?.remove}
                        style={{
                          height: '44px',
                          padding: '0 14px',
                          borderRadius: '12px',
                          border: '2px solid #F3C7C2',
                          background: '#fff',
                          color: '#C62E22',
                          fontSize: '14px',
                          fontWeight: '700',
                          cursor: 'pointer',
                        }}
                      >
                        Remove
                      </button>
                    </>
                  ) : null}
                </div>
              </Fragment>
            ))}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '6px' }}>
              <input
                value={$.newPhone ?? ''}
                onChange={$.onNewPhone}
                inputMode="numeric"
                placeholder="Staff phone number"
                style={{
                  flex: '1 1 160px',
                  minWidth: '0',
                  height: '52px',
                  border: '2px solid #EDE3DB',
                  borderRadius: '14px',
                  padding: '0 12px',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
              <div
                style={{
                  display: 'flex',
                  gap: '4px',
                  background: '#F4EDE7',
                  borderRadius: '14px',
                  padding: '4px',
                }}
              >
                {each($.roleOpts, (r, i14) => (
                  <Fragment key={i14}>
                    <button
                      onClick={r?.on}
                      style={{
                        height: '44px',
                        padding: '0 12px',
                        border: 'none',
                        borderRadius: '10px',
                        background: r?.bg ?? '',
                        fontSize: '14px',
                        fontWeight: '700',
                        cursor: 'pointer',
                      }}
                    >
                      {t(r?.label)}
                    </button>
                  </Fragment>
                ))}
              </div>
              <button
                onClick={$.addStaff}
                style={{
                  height: '52px',
                  padding: '0 18px',
                  border: 'none',
                  borderRadius: '14px',
                  background: '#F2622E',
                  color: '#fff',
                  fontSize: '15px',
                  fontWeight: '800',
                  cursor: 'pointer',
                }}
              >
                Add
              </button>
            </div>
          </div>
        </>
      ) : null}
      <div
        style={{
          border: '2px solid #EDE3DB',
          borderRadius: '20px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#7D6B60' }}>
          ALERTS
        </span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '6px' }}>
          {each($.toneOpts, (o, i15) => (
            <Fragment key={i15}>
              <button
                onClick={o?.on}
                style={{
                  minHeight: '52px',
                  borderRadius: '12px',
                  border: `2px solid ${o?.bd ?? ''}`,
                  background: o?.bg ?? '',
                  fontSize: '14px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  lineHeight: '1.2',
                  padding: '4px',
                }}
              >
                {t(o?.label)}
              </button>
            </Fragment>
          ))}
        </div>
        <button
          onClick={$.testSound}
          style={{
            height: '52px',
            borderRadius: '14px',
            border: '2px solid #3A2419',
            background: '#fff',
            fontSize: '15px',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"></path>
          </svg>
          Test sound
        </button>
        <button
          onClick={$.toggleWa}
          style={{
            minHeight: '56px',
            border: 'none',
            background: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            cursor: 'pointer',
            padding: '0',
            textAlign: 'left',
          }}
        >
          <span style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '16px', fontWeight: '700' }}>WhatsApp alerts</span>
            <span style={{ fontSize: '13px', color: '#7D6B60' }}>Every new order also goes to WhatsApp</span>
          </span>
          <span
            style={{
              width: '56px',
              height: '32px',
              borderRadius: '16px',
              background: $.waBg ?? '',
              position: 'relative',
              flex: 'none',
              transition: 'background .2s',
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: '3px',
                left: $.waX ?? '',
                width: '26px',
                height: '26px',
                borderRadius: '50%',
                background: '#fff',
                transition: 'left .2s',
              }}
            ></span>
          </span>
        </button>
      </div>
      {$.isOwner ? (
        <>
          <div
            style={{
              border: '2px solid #EDE3DB',
              borderRadius: '20px',
              padding: '6px 16px 10px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span
              style={{
                fontSize: '13px',
                fontWeight: '800',
                letterSpacing: '.06em',
                color: '#7D6B60',
                padding: '10px 0 4px',
              }}
            >
              DOCUMENTS · VIEW ONLY
            </span>
            {each($.docs, (d, i16) => (
              <Fragment key={i16}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    minHeight: '56px',
                    borderBottom: '1px solid #F2EBE5',
                  }}
                >
                  <div style={{ flex: '1', display: 'flex', flexDirection: 'column', minWidth: '0' }}>
                    <span style={{ fontSize: '15px', fontWeight: '700' }}>{t(d?.n)}</span>
                    <span style={{ fontSize: '13px', color: '#7D6B60' }}>{t(d?.sub)}</span>
                  </div>
                  <span
                    style={{
                      background: d?.bg ?? '',
                      color: d?.fg ?? '',
                      fontSize: '13px',
                      fontWeight: '800',
                      borderRadius: '999px',
                      padding: '4px 10px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {t(d?.s)}
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
        </>
      ) : null}
      <div
        style={{
          border: '2px solid #EDE3DB',
          borderRadius: '20px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.06em', color: '#7D6B60' }}>
          HELP
        </span>
        <button
          onClick={$.openSupport}
          style={{
            height: '56px',
            border: 'none',
            borderRadius: '14px',
            background: '#F2622E',
            color: '#fff',
            fontSize: '16px',
            fontWeight: '800',
            cursor: 'pointer',
          }}
        >
          Chat with Wheez support
        </button>
        <button
          onClick={$.waSupport}
          style={{
            height: '56px',
            borderRadius: '14px',
            border: '2px solid #EDE3DB',
            background: '#fff',
            fontSize: '16px',
            fontWeight: '700',
            cursor: 'pointer',
          }}
        >
          WhatsApp support
        </button>
        <div
          style={{
            minHeight: '56px',
            borderRadius: '14px',
            background: '#F6F1EC',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 14px',
            fontSize: '15px',
          }}
        >
          <span style={{ fontWeight: '600' }}>Call support</span>
          <span style={{ fontWeight: '800' }}>0201 330 9433</span>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', padding: '4px 2px' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <button
            onClick={$.openLegal}
            style={{
              minHeight: '44px',
              border: 'none',
              background: 'none',
              padding: '0',
              color: '#F2622E',
              fontSize: '15px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            Vendor Terms
          </button>
          <button
            onClick={$.openLegal}
            style={{
              minHeight: '44px',
              border: 'none',
              background: 'none',
              padding: '0',
              color: '#F2622E',
              fontSize: '15px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            Privacy Policy
          </button>
        </div>
        <span style={{ fontSize: '13px', color: '#7D6B60', lineHeight: '1.45' }}>
          Wheez is a product of Sendrail Technologies Ltd.
        </span>
      </div>
      <button
        onClick={$.logout}
        style={{
          height: '56px',
          borderRadius: '14px',
          border: '2px solid #EDE3DB',
          background: '#fff',
          fontSize: '16px',
          fontWeight: '700',
          cursor: 'pointer',
        }}
      >
        Log out
      </button>
    </div>
  );
}
