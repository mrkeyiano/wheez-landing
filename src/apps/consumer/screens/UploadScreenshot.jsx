import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Upload screenshot
export default function UploadScreenshot({ $ }) {
  return (
    <div
      data-screen-label="Upload screenshot"
      style={{
        position: 'absolute',
        inset: '0',
        display: 'flex',
        flexDirection: 'column',
        background: '#fff',
        paddingTop: '50px',
        boxSizing: 'border-box',
        animation: $.anim ?? '',
      }}
    >
      <div
        style={{
          height: '52px',
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 12px',
        }}
      >
        <button
          onClick={$.back}
          style={{
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            height: '44px',
            padding: '0 8px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '16px',
            fontWeight: '500',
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
          >
            <path d="m15 6-6 6 6 6"></path>
          </svg>
          Back
        </button>
        <span style={{ fontSize: '17px', fontWeight: '600', paddingRight: '16px' }}>Upload a screenshot</span>
      </div>
      {$.noShot ? (
        <>
          <div
            style={{
              flex: '1',
              padding: '12px 20px 40px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div
              style={{
                flex: '1',
                border: '1.5px dashed #E4C77A',
                borderRadius: '24px',
                background: '#FFF8E6',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '14px',
                padding: '24px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '18px',
                  background: '#FFC83D',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="16" rx="3"></rect>
                  <circle cx="9" cy="10" r="1.6"></circle>
                  <path d="m21 16-5-5-9 9"></path>
                </svg>
              </div>
              <div style={{ fontSize: '20px', fontWeight: '600' }}>Add your cart screenshot</div>
              <div style={{ fontSize: '14px', lineHeight: '1.5', color: '#8A8784', maxWidth: '260px' }}>
                Make sure the restaurant, items and prices are all visible.
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'flex-start',
                background: '#F7F6F3',
                borderRadius: '14px',
                padding: '12px 14px',
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F2622E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ flex: 'none', marginTop: '1px' }}
              >
                <circle cx="12" cy="12" r="9"></circle>
                <path d="M12 7v5l3 2"></path>
              </svg>
              <span style={{ fontSize: '13px', lineHeight: '1.45', color: '#5C5955' }}>
                <b style={{ fontWeight: '600', color: '#1E1E1E' }}>Keep it fresh.</b>
                {' Take the screenshot right before uploading. Old screenshots may have outdated prices.'}
              </span>
            </div>
            <button
              onClick={$.pickShot}
              style={{
                height: '56px',
                width: '100%',
                border: 'none',
                borderRadius: '12px',
                background: '#F2622E',
                color: '#fff',
                fontSize: '17px',
                fontWeight: '500',
                cursor: 'pointer',
              }}
              className="scp3 scp2"
            >
              Choose from gallery
            </button>
            <button
              onClick={$.pickShot}
              style={{
                height: '56px',
                width: '100%',
                border: '1.5px solid #E6E3DF',
                borderRadius: '12px',
                background: '#fff',
                fontSize: '17px',
                fontWeight: '500',
                cursor: 'pointer',
              }}
            >
              Take a photo
            </button>
          </div>
        </>
      ) : null}
      {$.shot ? (
        <>
          <div
            style={{
              flex: '1',
              padding: '8px 20px 0',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
              animation: 'wzFade .3s',
            }}
          >
            <div
              style={{
                width: '220px',
                height: '400px',
                borderRadius: '24px',
                background: '#FAFAFA',
                border: '6px solid #1E1E1E',
                overflow: 'hidden',
                position: 'relative',
                boxSizing: 'border-box',
                backgroundImage: $.shotV?.img ?? 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'top center',
              }}
            >
              <div
                style={{
                  padding: '16px 14px',
                  display: $.shotV?.hasImg ? 'none' : 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  filter: $.shotV?.blur ?? '',
                }}
              >
                <div style={{ fontSize: '15px', fontWeight: '700', color: '#333' }}>Your cart</div>
                <div style={{ fontSize: '12px', color: '#777' }}>{t($.shotV?.store)}</div>
                {each($.shotV?.lines, (l, i4) => (
                  <Fragment key={i4}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '8px',
                        fontSize: '12px',
                        color: '#333',
                        padding: '8px 0',
                        borderBottom: '1px solid #EEE',
                      }}
                    >
                      <span>
                        {t(l?.qty)} {t(l?.name)}
                      </span>
                      <span>{t(l?.price)}</span>
                    </div>
                  </Fragment>
                ))}
                {$.shotV?.showTotal ? (
                  <>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        fontSize: '12px',
                        color: '#666',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Delivery</span>
                        <span>₦1,900</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Service</span>
                        <span>₦900</span>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontWeight: '700',
                          fontSize: '13px',
                          color: '#222',
                        }}
                      >
                        <span>Total</span>
                        <span>₦9,800</span>
                      </div>
                    </div>
                    <div
                      style={{
                        height: '34px',
                        borderRadius: '8px',
                        background: '#333',
                        color: '#fff',
                        fontSize: '12px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      Checkout
                    </div>
                  </>
                ) : null}
              </div>
              {$.shotV?.cropped ? (
                <>
                  <div
                    style={{
                      position: 'absolute',
                      left: '0',
                      right: '0',
                      bottom: '0',
                      height: '150px',
                      background: '#1E1E1E',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      font: "500 11px/1 'Poppins',sans-serif",
                      color: '#999',
                    }}
                  >
                    cropped
                  </div>
                </>
              ) : null}
            </div>
            {$.demoTools ? (<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  font: "500 11px/1 'Poppins',sans-serif",
                  color: '#8A8784',
                  textTransform: 'uppercase',
                  letterSpacing: '.06em',
                }}
              >
                Sample screenshot
              </span>
              <div
                style={{
                  display: 'flex',
                  gap: '4px',
                  background: '#F3F1EE',
                  padding: '4px',
                  borderRadius: '12px',
                }}
              >
                {each($.shotSegs, (g, i5) => (
                  <Fragment key={i5}>
                    <button
                      onClick={g?.onClick}
                      style={{
                        border: 'none',
                        cursor: 'pointer',
                        height: '36px',
                        padding: '0 14px',
                        borderRadius: '9px',
                        fontSize: '13px',
                        fontWeight: '600',
                        background: g?.bg ?? '',
                        color: g?.fg ?? '',
                        boxShadow: g?.sh ?? '',
                      }}
                    >
                      {t(g?.label)}
                    </button>
                  </Fragment>
                ))}
              </div>
            </div>) : null}
          </div>
          <div style={{ padding: '12px 20px 40px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <button
              onClick={$.getDiscount}
              style={{
                height: '56px',
                width: '100%',
                border: 'none',
                borderRadius: '12px',
                background: '#F2622E',
                color: '#fff',
                fontSize: '17px',
                fontWeight: '500',
                cursor: 'pointer',
              }}
              className="scp3 scp2"
            >
              Get my discount
            </button>
            <button
              onClick={$.clearShot}
              style={{
                height: '44px',
                width: '100%',
                border: 'none',
                background: 'none',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                color: '#8A8784',
              }}
            >
              Choose a different screenshot
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}
