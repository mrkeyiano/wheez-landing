import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: {{ odOpen }} block
export default function OrderDrawer({ $ }) {
  return (
    <>
      <div
        onClick={$.closeDrawer}
        style={{
          position: 'fixed',
          inset: '0',
          background: 'rgba(24,24,27,.25)',
          zIndex: '60',
          animation: 'adFade .2s',
        }}
      ></div>
      <div
        style={{
          position: 'fixed',
          top: '0',
          right: '0',
          bottom: '0',
          width: '580px',
          maxWidth: '100vw',
          background: '#fff',
          zIndex: '61',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-12px 0 40px rgba(0,0,0,.12)',
          animation: 'adSlide .25s cubic-bezier(.2,.8,.2,1)',
        }}
      >
        <div
          style={{
            padding: '18px 20px',
            borderBottom: '1px solid #F1F1F3',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '19px', fontWeight: '600' }}>{t($.od?.id)}</span>
            <span
              style={{
                fontSize: '12px',
                fontWeight: '500',
                padding: '3px 9px',
                borderRadius: '999px',
                background: $.od?.sBg ?? '',
                color: $.od?.sFg ?? '',
              }}
            >
              {t($.od?.status)}
            </span>
            {$.od?.app ? (
              <>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: '500',
                    padding: '3px 8px',
                    borderRadius: '999px',
                    background: '#E7F6EC',
                    color: '#15803D',
                  }}
                >
                  Customer app
                </span>
              </>
            ) : null}
            <button
              onClick={$.closeDrawer}
              style={{
                marginLeft: 'auto',
                width: '32px',
                height: '32px',
                border: 'none',
                background: '#F4F4F5',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </div>
          <div
            style={{
              display: 'flex',
              gap: '6px',
              flexWrap: 'wrap',
              alignItems: 'center',
              fontSize: '12px',
              color: '#52525B',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke={$.od?.catC}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={$.od?.catD}></path>
              </svg>
              {t($.od?.cat)}
            </span>
            <span style={{ padding: '2px 7px', borderRadius: '5px', background: '#F4F4F5' }}>
              {t($.od?.source)}
            </span>
            <span style={{ padding: '2px 7px', borderRadius: '5px', background: '#F4F4F5' }}>
              {t($.od?.method)}
            </span>
            <span>
              {'· '}
              {t($.od?.created)}
            </span>
            <span style={{ marginLeft: 'auto', fontSize: '15px', fontWeight: '600', color: '#18181B' }}>
              {t($.od?.total)}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {each($.od?.actions, (a, i52) => (
              <Fragment key={i52}>
                <button
                  onClick={a?.onClick}
                  style={{
                    height: '32px',
                    padding: '0 11px',
                    border: `1px solid ${a?.bd ?? ''}`,
                    borderRadius: '8px',
                    background: '#fff',
                    color: a?.fg ?? '',
                    opacity: a?.op ?? '',
                    fontSize: '12px',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  {t(a?.label)}
                </button>
              </Fragment>
            ))}
          </div>
        </div>
        <div
          style={{
            flex: '1',
            overflow: 'auto',
            padding: '18px 20px 40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <div>
            <div style={{ fontWeight: '600', marginBottom: '10px' }}>Timeline</div>
            {each($.od?.events, (e, i53) => (
              <Fragment key={i53}>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <span
                    style={{
                      width: '58px',
                      flex: 'none',
                      fontSize: '12px',
                      color: '#71717A',
                      textAlign: 'right',
                      paddingTop: '1px',
                    }}
                  >
                    {t(e?.t)}
                  </span>
                  <div
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 'none' }}
                  >
                    <span
                      style={{
                        width: '9px',
                        height: '9px',
                        borderRadius: '50%',
                        background: e?.dot ?? '',
                        marginTop: '4px',
                      }}
                    ></span>
                    <span
                      style={{ flex: '1', width: '1px', background: '#E7E7EA', minHeight: '14px' }}
                    ></span>
                  </div>
                  <span style={{ paddingBottom: '12px', fontSize: '12.5px', lineHeight: '1.45' }}>
                    {t(e?.text)}
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: '600', marginBottom: '8px' }}>Items</div>
            {each($.od?.items, (i, i54) => (
              <Fragment key={i54}>
                <div
                  style={{
                    display: 'flex',
                    gap: '10px',
                    padding: '8px 0',
                    borderBottom: '1px solid #F4F4F5',
                    fontSize: '12.5px',
                  }}
                >
                  <span style={{ width: '28px', color: '#71717A' }}>{t(i?.qty)}</span>
                  <span style={{ flex: '1', textDecoration: i?.strike ?? '' }}>
                    {t(i?.name)}{' '}
                    <span
                      style={{ color: i?.tagC ?? '', fontWeight: '500', fontSize: '11px', marginLeft: '4px' }}
                    >
                      {t(i?.tag)}
                    </span>
                  </span>
                  <span style={{ textDecoration: i?.strike ?? '' }}>{t(i?.price)}</span>
                </div>
              </Fragment>
            ))}
          </div>
          {$.od?.hasIssue ? (
            <>
              <div
                style={{
                  border: '1px solid #FCD34D',
                  background: '#FFFBEB',
                  borderRadius: '10px',
                  padding: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  fontSize: '12.5px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <b style={{ fontWeight: '600' }}>
                    {'Item issue · '}
                    {t($.od?.issue?.id)}
                  </b>
                  <span
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '500',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      background: $.od?.issue?.bg ?? '',
                      color: $.od?.issue?.fg ?? '',
                    }}
                  >
                    {t($.od?.issue?.status)}
                  </span>
                </div>
                <span>{t($.od?.issue?.line)}</span>
                <span style={{ color: '#52525B' }}>{t($.od?.issue?.offers)}</span>
                <span style={{ color: '#52525B' }}>{t($.od?.issue?.fallback)}</span>
                {$.od?.issue?.waiting ? (
                  <>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '4px', flexWrap: 'wrap' }}>
                      <button
                        onClick={$.od?.issue?.apply}
                        style={{
                          height: '32px',
                          padding: '0 12px',
                          border: 'none',
                          borderRadius: '8px',
                          background: '#F2622E',
                          color: '#fff',
                          fontSize: '12px',
                          fontWeight: '500',
                          cursor: 'pointer',
                        }}
                      >
                        Apply checkout choice now
                      </button>
                      <button
                        onClick={$.od?.issue?.cancel}
                        style={{
                          height: '32px',
                          padding: '0 12px',
                          border: '1px solid #F8CACA',
                          borderRadius: '8px',
                          background: '#fff',
                          color: '#B91C1C',
                          fontSize: '12px',
                          fontWeight: '500',
                          cursor: 'pointer',
                        }}
                      >
                        {'Cancel & refund'}
                      </button>
                    </div>
                  </>
                ) : null}
              </div>
            </>
          ) : null}
          {$.od?.isShot ? (
            <>
              <div>
                <div style={{ fontWeight: '600', marginBottom: '8px' }}>
                  {'Original screenshot · confidence '}
                  {t($.od?.conf)}
                </div>
                <div
                  style={{
                    width: '170px',
                    border: '5px solid #18181B',
                    borderRadius: '18px',
                    padding: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    fontSize: '10.5px',
                  }}
                >
                  <b>Your cart</b>
                  {each($.od?.shotLines, (l, i55) => (
                    <Fragment key={i55}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '6px',
                          borderBottom: '1px solid #F1F1F3',
                          padding: '4px 0',
                        }}
                      >
                        <span>{t(l?.n)}</span>
                        <span>{t(l?.p)}</span>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </div>
            </>
          ) : null}
          {$.od?.isRx ? (
            <>
              <div
                style={{
                  background: '#F5F9FF',
                  border: '1px solid #CFE0FD',
                  borderRadius: '10px',
                  padding: '12px',
                  fontSize: '12.5px',
                  color: '#1D4ED8',
                }}
              >
                {t($.od?.rxText)}
              </div>
            </>
          ) : null}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div
              style={{
                background: '#FAFAFA',
                borderRadius: '10px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                fontSize: '12.5px',
              }}
            >
              <b style={{ fontWeight: '600' }}>Price comparison</b>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#71717A' }}>
                  {t($.od?.source)}
                  {' price'}
                </span>
                <span style={{ textDecoration: 'line-through' }}>{t($.od?.platform)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#71717A' }}>Our price</span>
                <span style={{ fontWeight: '600' }}>{t($.od?.ours)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#15803D' }}>
                <span>Savings</span>
                <span>{t($.od?.save)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#71717A' }}>Margin</span>
                <span>{t($.od?.margin)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#71717A' }}>Refunded</span>
                <span>{t($.od?.refunded)}</span>
              </div>
            </div>
            <div
              style={{
                background: '#FAFAFA',
                borderRadius: '10px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                fontSize: '12.5px',
              }}
            >
              <b style={{ fontWeight: '600' }}>Payment · Nova Pay</b>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#71717A' }}>Reference</span>
                <span>{t($.od?.ref)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#71717A' }}>Virtual account</span>
                <span>{t($.od?.acct)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#71717A' }}>Status</span>
                <span style={{ fontWeight: '600' }}>{t($.od?.pay)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#71717A' }}>Received</span>
                <span>{t($.od?.paidAt)}</span>
              </div>
            </div>
            <div
              style={{
                background: '#FAFAFA',
                borderRadius: '10px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                fontSize: '12.5px',
              }}
            >
              <b style={{ fontWeight: '600' }}>Customer</b>
              <span>{t($.od?.cust)}</span>
              <span style={{ color: '#71717A' }}>{t($.od?.phone)}</span>
            </div>
            <div
              style={{
                background: '#FAFAFA',
                borderRadius: '10px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                fontSize: '12.5px',
              }}
            >
              <b style={{ fontWeight: '600' }}>Store</b>
              <span>{t($.od?.storeName)}</span>
              <span style={{ color: '#71717A' }}>
                {t($.od?.storeArea)}
                {' · '}
                {t($.od?.storePhone)}
              </span>
            </div>
          </div>
          {$.od?.hasRider ? (
            <>
              <div
                style={{
                  background: '#FAFAFA',
                  borderRadius: '10px',
                  padding: '12px',
                  display: 'flex',
                  gap: '20px',
                  flexWrap: 'wrap',
                  fontSize: '12.5px',
                }}
              >
                <div>
                  <b style={{ fontWeight: '600' }}>Rider</b>
                  <div>
                    {t($.od?.rider)}
                    {' · '}
                    {t($.od?.plate)}
                  </div>
                </div>
                <div>
                  <div style={{ color: '#71717A' }}>Partner</div>
                  <div>{t($.od?.partner)}</div>
                </div>
                <div>
                  <div style={{ color: '#71717A' }}>Booking</div>
                  <div>{t($.od?.booking)}</div>
                </div>
                <div>
                  <div style={{ color: '#71717A' }}>Distance</div>
                  <div>{t($.od?.dist)}</div>
                </div>
                <div>
                  <div style={{ color: '#71717A' }}>Cost</div>
                  <div>{t($.od?.cost)}</div>
                </div>
              </div>
            </>
          ) : null}
          {$.od?.hasRefunds ? (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <b style={{ fontWeight: '600' }}>Refunds</b>
                {each($.od?.refunds, (r, i56) => (
                  <Fragment key={i56}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        border: '1px solid #F1F1F3',
                        borderRadius: '8px',
                        padding: '8px 10px',
                        fontSize: '12.5px',
                      }}
                    >
                      <span>{t(r?.t)}</span>
                      <span
                        style={{
                          fontSize: '11.5px',
                          fontWeight: '500',
                          padding: '2px 8px',
                          borderRadius: '999px',
                          background: r?.bg ?? '',
                          color: r?.fg ?? '',
                        }}
                      >
                        {t(r?.s)}
                      </span>
                    </div>
                  </Fragment>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}
