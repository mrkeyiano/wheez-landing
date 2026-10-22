import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Order details
export default function OrderDetails({ $ }) {
  return (
    <div
      data-screen-label="Order details"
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
        <span style={{ fontSize: '17px', fontWeight: '600', paddingRight: '16px' }}>Order details</span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '4px 20px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '26px', fontWeight: '700', letterSpacing: '-.01em' }}>
              {t($.det?.name)}
            </span>
            <span style={{ font: "500 12.5px/1.4 'Poppins',sans-serif", color: '#8A8784' }}>
              #{t($.det?.key)}
              {' · '}
              {t($.det?.date)}
            </span>
          </div>
          <span
            style={{
              flex: 'none',
              fontSize: '12px',
              fontWeight: '600',
              padding: '6px 10px',
              borderRadius: '999px',
              background: $.det?.chipBg ?? '',
              color: $.det?.chipFg ?? '',
            }}
          >
            {t($.det?.statusLabel)}
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {each($.det?.items, (it, i19) => (
            <Fragment key={i19}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '11px 0',
                  borderBottom: '1px solid #F1EFEC',
                }}
              >
                <div style={{ display: 'flex', gap: '10px' }}>
                  <span style={{ fontSize: '14px', color: '#8A8784', width: '24px' }}>{t(it?.qty)}</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span style={{ fontSize: '15px', fontWeight: '500', textDecoration: it?.strike ?? '' }}>
                      {t(it?.name)}
                    </span>
                    <span style={{ fontSize: '12.5px', color: '#E0551F', fontWeight: '600' }}>
                      {t(it?.tag)}
                    </span>
                  </div>
                </div>
                <span style={{ fontSize: '15px', textDecoration: it?.strike ?? '' }}>{t(it?.price)}</span>
              </div>
            </Fragment>
          ))}
        </div>
        <div
          style={{
            background: '#F7F6F3',
            borderRadius: '18px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: '16px', fontWeight: '600' }}>Total paid</span>
            <span style={{ fontSize: '24px', fontWeight: '700', color: '#F2622E' }}>{t($.det?.total)}</span>
          </div>
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#5C5955' }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="11" width="14" height="10" rx="2"></rect>
              <path d="M8 11V8a4 4 0 0 1 8 0v3"></path>
            </svg>
            <span style={{ fontFamily: "'Poppins',sans-serif" }}>
              {'Paid via Nova Pay · Ref '}
              {t($.det?.ref)}
            </span>
          </div>
          {$.det?.hasSave ? (
            <>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#2F7A50' }}>
                {'You saved '}
                {t($.det?.saveFmt)}
              </div>
            </>
          ) : null}
        </div>
        {$.det?.hasChange ? (
          <>
            <div
              style={{
                background: '#F7F6F3',
                borderRadius: '16px',
                padding: '12px 14px',
                fontSize: '13.5px',
                lineHeight: '1.45',
                color: '#5C5955',
              }}
            >
              <b style={{ fontWeight: '600', color: '#1E1E1E' }}>Order updated.</b> {t($.det?.changeText)}
            </div>
          </>
        ) : null}
        {$.det?.hasRT ? (
          <>
            <div
              style={{
                background: '#F7F6F3',
                borderRadius: '18px',
                padding: '14px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                animation: 'wzFade .3s',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: '8px',
                }}
              >
                <span style={{ fontSize: '15px', fontWeight: '600' }}>
                  {'Refund '}
                  {t($.det?.rtAmt)}
                  {' via Nova Pay'}
                </span>
                <span style={{ fontSize: '12px', color: '#8A8784' }}>
                  {'Ref '}
                  {t($.det?.rtRef)}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                {each($.det?.rtSteps, (r, i20) => (
                  <Fragment key={i20}>
                    <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div
                        style={{
                          height: '4px',
                          borderRadius: '2px',
                          background: r?.bar ?? '',
                          transition: 'background .4s',
                        }}
                      ></div>
                      <span style={{ fontSize: '12.5px', fontWeight: r?.w ?? '', color: r?.fg ?? '' }}>
                        {t(r?.label)}
                      </span>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </>
        ) : null}
        {$.det?.hasRefund ? (
          <>
            <div
              style={{
                background: '#5DAA7D',
                color: '#fff',
                borderRadius: '18px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '5px',
              }}
            >
              <span style={{ fontSize: '15px', fontWeight: '600' }}>
                Your refund is being sent back via Nova Pay.
              </span>
              <span style={{ fontSize: '13.5px', opacity: '.9' }}>
                {t($.det?.refundFmt)}
                {' · Ref '}
                {t($.det?.ref)}
              </span>
            </div>
          </>
        ) : null}
      </div>
      <div style={{ padding: '12px 20px 34px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {$.det?.active ? (
          <>
            <button
              onClick={$.trackDetail}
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
              className="scp3"
            >
              Track order
            </button>
          </>
        ) : null}
        <button
          onClick={$.getHelp}
          style={{
            height: '52px',
            width: '100%',
            border: '1.5px solid #E6E3DF',
            borderRadius: '12px',
            background: '#fff',
            fontSize: '15px',
            fontWeight: '500',
            cursor: 'pointer',
          }}
        >
          Get help with this order
        </button>
      </div>
    </div>
  );
}
