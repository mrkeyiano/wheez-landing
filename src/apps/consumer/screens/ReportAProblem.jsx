import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Report a problem
export default function ReportAProblem({ $ }) {
  return (
    <div
      data-screen-label="Report a problem"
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
          onClick={$.rpBack}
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
        <span style={{ fontSize: '13px', fontWeight: '600', color: '#8A8784', paddingRight: '16px' }}>
          {t($.rp?.stepText)}
        </span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '8px 22px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        {$.rp?.s1 ? (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', animation: 'wzFade .2s' }}>
              <div
                style={{
                  fontSize: '27px',
                  lineHeight: '1.15',
                  fontWeight: '700',
                  letterSpacing: '-.02em',
                  textWrap: 'pretty',
                }}
              >
                What went wrong?
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                  alignItems: 'center',
                  background: '#FFF1C7',
                  borderRadius: '12px',
                  padding: '10px 12px',
                  fontSize: '13px',
                  color: '#5C4A15',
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
                >
                  <circle cx="12" cy="12" r="9"></circle>
                  <path d="M12 7v5l3 2"></path>
                </svg>
                Report within 2 hours of delivery.
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {each($.rp?.kinds, (k, i26) => (
                  <Fragment key={i26}>
                    <button
                      onClick={k?.pick}
                      style={{
                        border: 'none',
                        background: '#F7F6F3',
                        borderRadius: '16px',
                        padding: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        fontSize: '15.5px',
                        fontWeight: '500',
                        textAlign: 'left',
                      }}
                      className="scp8"
                    >
                      {t(k?.label)}
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#A8A4A0"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m9 6 6 6-6 6"></path>
                      </svg>
                    </button>
                  </Fragment>
                ))}
              </div>
            </div>
          </>
        ) : null}
        {$.rp?.s2 ? (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', animation: 'wzFade .2s' }}>
              <div
                style={{
                  fontSize: '27px',
                  lineHeight: '1.15',
                  fontWeight: '700',
                  letterSpacing: '-.02em',
                  textWrap: 'pretty',
                }}
              >
                Which items?
              </div>
              <div style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784', textWrap: 'pretty' }}>
                {t($.rp?.kind)}
                {' · select all that apply'}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {each($.rp?.items, (it, i27) => (
                  <Fragment key={i27}>
                    <button
                      onClick={it?.toggle}
                      style={{
                        border: `1.5px solid ${it?.bd ?? ''}`,
                        background: '#fff',
                        borderRadius: '14px',
                        padding: '12px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '7px',
                          border: `2px solid ${it?.boxBd ?? ''}`,
                          background: it?.boxBg ?? '',
                          flex: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#fff',
                          boxSizing: 'border-box',
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                        </svg>
                      </span>
                      <span style={{ flex: '1', fontSize: '15px', fontWeight: '500' }}>
                        {t(it?.qty)} {t(it?.name)}
                      </span>
                      <span style={{ fontSize: '14px', color: '#8A8784' }}>{t(it?.price)}</span>
                    </button>
                  </Fragment>
                ))}
              </div>
            </div>
          </>
        ) : null}
        {$.rp?.s3 ? (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', animation: 'wzFade .2s' }}>
              <div
                style={{
                  fontSize: '27px',
                  lineHeight: '1.15',
                  fontWeight: '700',
                  letterSpacing: '-.02em',
                  textWrap: 'pretty',
                }}
              >
                Add photos
              </div>
              <div style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784', textWrap: 'pretty' }}>
                {t($.rp?.photoNote)}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {each($.rp?.photos, (ph, i28) => (
                  <Fragment key={i28}>
                    <div
                      style={{
                        width: '84px',
                        height: '84px',
                        borderRadius: '16px',
                        background: ph?.bg ?? '',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        animation: 'wzFade .25s',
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
                  </Fragment>
                ))}
                <button
                  onClick={$.addPhoto}
                  style={{
                    width: '84px',
                    height: '84px',
                    borderRadius: '16px',
                    border: '1.5px dashed #E4C77A',
                    background: '#FFF8E6',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    fontSize: '12px',
                    fontWeight: '600',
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
                  >
                    <path d="M12 5v14M5 12h14"></path>
                  </svg>
                  Add photo
                </button>
              </div>
            </div>
          </>
        ) : null}
        {$.rp?.s4 ? (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', animation: 'wzFade .2s' }}>
              <div
                style={{
                  fontSize: '27px',
                  lineHeight: '1.15',
                  fontWeight: '700',
                  letterSpacing: '-.02em',
                  textWrap: 'pretty',
                }}
              >
                How should we fix it?
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {each($.rp?.res, (r, i29) => (
                  <Fragment key={i29}>
                    <button
                      onClick={r?.pick}
                      style={{
                        border: `2px solid ${r?.bd ?? ''}`,
                        background: '#fff',
                        borderRadius: '16px',
                        padding: '14px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <div
                        style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          border: `2px solid ${r?.bd2 ?? ''}`,
                          boxSizing: 'border-box',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                        }}
                      >
                        <div
                          style={{
                            width: '9px',
                            height: '9px',
                            borderRadius: '50%',
                            background: r?.dot ?? '',
                          }}
                        ></div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ fontSize: '15.5px', fontWeight: '600' }}>{t(r?.label)}</span>
                        <span style={{ fontSize: '13px', color: '#8A8784' }}>{t(r?.note)}</span>
                      </div>
                    </button>
                  </Fragment>
                ))}
              </div>
            </div>
          </>
        ) : null}
        {$.rp?.s5 ? (
          <>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '14px',
                paddingTop: '40px',
                textAlign: 'center',
                animation: 'wzFade .25s',
              }}
            >
              <div
                style={{
                  width: '76px',
                  height: '76px',
                  borderRadius: '50%',
                  background: '#5DAA7D',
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
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                </svg>
              </div>
              <div
                style={{
                  fontSize: '27px',
                  lineHeight: '1.15',
                  fontWeight: '700',
                  letterSpacing: '-.02em',
                  textWrap: 'pretty',
                }}
              >
                Report received
              </div>
              <div style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784', textWrap: 'pretty' }}>
                {t($.rp?.confirm)}
              </div>
              <span style={{ fontSize: '12.5px', color: '#A8A4A0' }}>
                {'Case '}
                {t($.rp?.caseId)}
              </span>
            </div>
          </>
        ) : null}
      </div>
      <div style={{ padding: '12px 20px 36px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {$.rp?.showNext ? (
          <>
            <button
              onClick={$.rpNext}
              style={{
                height: '56px',
                width: '100%',
                border: 'none',
                borderRadius: '12px',
                background: $.rp?.nextBg ?? '',
                color: '#fff',
                fontSize: '17px',
                fontWeight: '500',
                cursor: 'pointer',
              }}
            >
              {t($.rp?.nextLabel)}
            </button>
          </>
        ) : null}
        {$.rp?.s5 ? (
          <>
            <button
              onClick={$.rpBack}
              style={{
                height: '56px',
                width: '100%',
                border: 'none',
                borderRadius: '12px',
                background: '#1E1E1E',
                color: '#fff',
                fontSize: '17px',
                fontWeight: '500',
                cursor: 'pointer',
              }}
            >
              Done
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
