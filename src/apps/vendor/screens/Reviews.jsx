import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Reviews
export default function Reviews({ $ }) {
  return (
    <div
      data-screen-label="Reviews"
      style={{ flex: '1', display: 'flex', flexDirection: 'column', minHeight: '0', animation: 'vFade .25s' }}
    >
      <div
        style={{
          height: '56px',
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '0 10px',
        }}
      >
        <button
          onClick={$.closeView}
          aria-label="Back"
          style={{
            width: '44px',
            height: '44px',
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 6-6 6 6 6"></path>
          </svg>
        </button>
        <span style={{ fontSize: '18px', fontWeight: '800' }}>Reviews</span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '0 18px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div
          style={{
            background: '#F7F6F3',
            borderRadius: '18px',
            padding: '16px',
            display: 'flex',
            gap: '16px',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '40px', fontWeight: '800', lineHeight: '1' }}>4.6</span>
            <span style={{ fontSize: '12px', color: '#8A8784' }}>212 ratings</span>
          </div>
          <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {each($.revBars, (b, i34) => (
              <Fragment key={i34}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '12px',
                    color: '#8A8784',
                  }}
                >
                  <span style={{ width: '8px' }}>{t(b?.n)}</span>
                  <div
                    style={{
                      flex: '1',
                      height: '7px',
                      borderRadius: '4px',
                      background: '#E6E3DF',
                      overflow: 'hidden',
                    }}
                  >
                    <div style={{ width: b?.w ?? '', height: '100%', background: '#FFC83D' }}></div>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
        {each($.reviews, (r, i35) => (
          <Fragment key={i35}>
            <div
              style={{
                border: '1.5px solid #EEEBE7',
                borderRadius: '16px',
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '15.5px', fontWeight: '700' }}>{t(r?.name)}</span>
                <span style={{ fontSize: '12.5px', color: '#8A8784' }}>{t(r?.date)}</span>
              </div>
              <span style={{ color: '#E8A400', letterSpacing: '2px' }}>{t(r?.stars)}</span>
              <span style={{ fontSize: '14.5px', lineHeight: '1.45' }}>{t(r?.text)}</span>
              {r?.hasReply ? (
                <>
                  <div
                    style={{
                      background: '#F7F6F3',
                      borderRadius: '10px',
                      padding: '10px 12px',
                      fontSize: '13.5px',
                      lineHeight: '1.45',
                    }}
                  >
                    <b style={{ fontWeight: '700' }}>Your reply · pending moderation</b>
                    <br />
                    {t(r?.reply)}
                  </div>
                </>
              ) : null}
              {r?.canReply ? (
                <>
                  <button
                    onClick={r?.startReply}
                    style={{
                      alignSelf: 'flex-start',
                      border: 'none',
                      background: 'none',
                      padding: '0',
                      fontSize: '14px',
                      fontWeight: '700',
                      color: '#F2622E',
                      cursor: 'pointer',
                    }}
                  >
                    Reply
                  </button>
                </>
              ) : null}
              {r?.replying ? (
                <>
                  <textarea
                    value={r?.replyText ?? ''}
                    onChange={r?.onReply}
                    rows="2"
                    placeholder="Write a public reply"
                    style={{
                      borderRadius: '10px',
                      border: '1.5px solid #E6E3DF',
                      padding: '10px 12px',
                      fontSize: '14px',
                      outline: 'none',
                      resize: 'none',
                    }}
                  ></textarea>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={r?.cancel}
                      style={{
                        flex: '1',
                        height: '42px',
                        border: '1.5px solid #E6E3DF',
                        borderRadius: '10px',
                        background: '#fff',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={r?.post}
                      style={{
                        flex: '1',
                        height: '42px',
                        border: 'none',
                        borderRadius: '10px',
                        background: '#1E1E1E',
                        color: '#fff',
                        fontSize: '14px',
                        fontWeight: '700',
                        cursor: 'pointer',
                      }}
                    >
                      Post reply
                    </button>
                  </div>
                </>
              ) : null}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
