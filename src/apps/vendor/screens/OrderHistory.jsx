import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Order history
export default function OrderHistory({ $ }) {
  return (
    <div
      data-screen-label="Order history"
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
        <span style={{ fontSize: '18px', fontWeight: '800' }}>Order history</span>
      </div>
      <div style={{ padding: '0 18px 10px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div
          style={{ display: 'flex', gap: '4px', background: '#F3F1EE', padding: '4px', borderRadius: '12px' }}
        >
          {each($.histRanges, (g, i24) => (
            <Fragment key={i24}>
              <button
                onClick={g?.pick}
                style={{
                  flex: '1',
                  height: '38px',
                  border: 'none',
                  borderRadius: '9px',
                  background: g?.bg ?? '',
                  color: g?.fg ?? '',
                  boxShadow: g?.sh ?? '',
                  fontSize: '14px',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                {t(g?.label)}
              </button>
            </Fragment>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', margin: '0 -18px', padding: '0 18px' }}>
          {each($.histStatuses, (g, i25) => (
            <Fragment key={i25}>
              <button
                onClick={g?.pick}
                style={{
                  height: '36px',
                  padding: '0 14px',
                  borderRadius: '999px',
                  border: 'none',
                  background: g?.bg ?? '',
                  color: g?.fg ?? '',
                  fontSize: '13.5px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  flex: 'none',
                }}
              >
                {t(g?.label)}
              </button>
            </Fragment>
          ))}
        </div>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '0 18px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {each($.hist, (h, i26) => (
          <Fragment key={i26}>
            <div style={{ border: '1.5px solid #EEEBE7', borderRadius: '16px', overflow: 'hidden' }}>
              <button
                onClick={h?.toggle}
                style={{
                  width: '100%',
                  border: 'none',
                  background: '#fff',
                  padding: '12px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <span style={{ fontSize: '17px', fontWeight: '800' }}>#{t(h?.id)}</span>
                  <span
                    style={{
                      height: '26px',
                      padding: '0 10px',
                      borderRadius: '999px',
                      background: h?.chipBg ?? '',
                      color: h?.chipFg ?? '',
                      fontSize: '12px',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {t(h?.status)}
                  </span>
                </span>
                <span style={{ fontSize: '13px', color: '#5C5955' }}>
                  {t(h?.date)}
                  {' · '}
                  {t(h?.name)}
                  {' · '}
                  {t(h?.items)}
                </span>
              </button>
              {h?.open ? (
                <>
                  <div
                    style={{
                      padding: '0 14px 14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      fontSize: '14px',
                      animation: 'vFade .2s',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#8A8784' }}>Order total</span>
                      <span>{t(h?.total)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#8A8784' }}>wheez commission</span>
                      <span>{t(h?.comm)}</span>
                    </div>
                    {h?.hasRefund ? (
                      <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#B5321C' }}>
                          <span>Refund charged</span>
                          <span>{t(h?.refund)}</span>
                        </div>
                        <div
                          style={{
                            background: '#FFE7B3',
                            borderRadius: '10px',
                            padding: '10px 12px',
                            fontSize: '13px',
                            lineHeight: '1.45',
                            color: '#5C3A00',
                          }}
                        >
                          {t(h?.refundWhy)}
                        </div>
                      </>
                    ) : null}
                    {h?.hasWhy ? (
                      <>
                        <span style={{ fontSize: '13px', color: '#8A8784' }}>
                          {'Reason: '}
                          {t(h?.why)}
                        </span>
                      </>
                    ) : null}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontWeight: '700',
                        borderTop: '1px solid #F1EFEC',
                        paddingTop: '8px',
                      }}
                    >
                      <span>Your earnings</span>
                      <span>{t(h?.earn)}</span>
                    </div>
                    {h?.hasRating ? (
                      <>
                        <span style={{ color: '#E8A400', fontSize: '16px', letterSpacing: '2px' }}>
                          {t(h?.rating)}
                        </span>
                      </>
                    ) : null}
                    {h?.canDispute ? (
                      <>
                        <button
                          onClick={h?.dispute}
                          style={{
                            height: '44px',
                            border: '1.5px solid #1E1E1E',
                            borderRadius: '12px',
                            background: '#fff',
                            fontSize: '14px',
                            fontWeight: '700',
                            cursor: 'pointer',
                          }}
                        >
                          Dispute this (within 30 days)
                        </button>
                      </>
                    ) : null}
                    {h?.disputed ? (
                      <>
                        <span style={{ fontSize: '13px', fontWeight: '700', color: '#24589A' }}>
                          Dispute submitted · we'll reply in 48 hours
                        </span>
                      </>
                    ) : null}
                  </div>
                </>
              ) : null}
            </div>
          </Fragment>
        ))}
        {$.histEmpty ? (
          <>
            <div style={{ padding: '40px 20px', textAlign: 'center', color: '#8A8784', fontSize: '14.5px' }}>
              No orders match these filters.
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
