import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Cart
export default function Cart({ $ }) {
  return (
    <div
      data-screen-label="Cart"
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
      <div style={{ height: '52px', flex: 'none', display: 'flex', alignItems: 'center', padding: '0 12px' }}>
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
        {$.cv?.hasImg ? (
          <>
            <div
              role="img"
              aria-label={$.cv?.name}
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '18px',
                background: `#fff ${$.cv?.bgImg ?? ''} center/cover no-repeat`,
              }}
            ></div>
          </>
        ) : null}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '13px', color: '#8A8784' }}>
            {t($.cv?.cat)}
            {' · '}
            {t($.cv?.platformName)}
          </span>
          <span style={{ fontSize: '26px', fontWeight: '700', letterSpacing: '-.01em' }}>
            {t($.cv?.name)}
          </span>
          <span
            style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#8A8784' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#1E1E1E">
              <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zm0-9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"></path>
            </svg>
            {t($.cv?.addr)}
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {each($.cv?.items, (it, i11) => (
            <Fragment key={i11}>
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
                    <span style={{ fontSize: '15px', fontWeight: '500' }}>{t(it?.name)}</span>
                    <span style={{ fontSize: '12.5px', color: '#8A8784' }}>{t(it?.addon)}</span>
                  </div>
                </div>
                <span style={{ fontSize: '15px' }}>{t(it?.price)}</span>
              </div>
            </Fragment>
          ))}
        </div>
        <div
          style={{
            fontSize: '12.5px',
            lineHeight: '1.45',
            color: '#8A8784',
            background: '#F7F6F3',
            borderRadius: '12px',
            padding: '10px 12px',
          }}
        >
          {t($.cv?.note)}
        </div>
        <div
          style={{
            background: '#F7F6F3',
            borderRadius: '18px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            fontSize: '14px',
            color: '#5C5955',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Subtotal</span>
            <span>{t($.cv?.subtotal)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Delivery fee</span>
            <span>{t($.cv?.delivery)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Service fee</span>
            <span>{t($.cv?.service)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#A8A4A0' }}>
            <span>
              {t($.cv?.platformName)}
              {' total'}
            </span>
            <span style={{ textDecoration: 'line-through' }}>{t($.cv?.theirs)}</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              borderTop: '1px solid #E9E6E2',
              paddingTop: '12px',
              color: '#1E1E1E',
            }}
          >
            <span style={{ fontWeight: '600', fontSize: '16px' }}>Your total</span>
            <span style={{ fontSize: '28px', fontWeight: '700', color: '#F2622E' }}>{t($.cv?.ours)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', fontWeight: '600', color: '#2F7A50' }}>
            {'You save '}
            {t($.cv?.save)}
          </div>
          <div style={{ fontSize: '11.5px', lineHeight: '1.4', color: '#A8A4A0' }}>{t($.cv?.disc)}</div>
        </div>
      </div>
      <div style={{ padding: '14px 20px 34px' }}>
        <button
          onClick={$.goCheckout}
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
          Continue to checkout
        </button>
      </div>
    </div>
  );
}
