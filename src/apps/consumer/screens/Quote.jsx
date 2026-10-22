import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Quote
export default function Quote({ $ }) {
  return (
    <div
      data-screen-label="Quote"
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
          gap: '18px',
        }}
      >
        <div
          style={{
            background: '#5DAA7D',
            color: '#fff',
            borderRadius: '22px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <span style={{ fontSize: '14px', fontWeight: '500', opacity: '.9' }}>Your quote is ready</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
            <span style={{ fontSize: '38px', fontWeight: '700', letterSpacing: '-.02em' }}>
              {t($.qv?.ours)}
            </span>
            <span style={{ fontSize: '16px', opacity: '.75', textDecoration: 'line-through' }}>
              {t($.qv?.theirs)}
            </span>
          </div>
          <span style={{ fontSize: '15px', fontWeight: '600' }}>
            {'You save '}
            {t($.qv?.save)}
          </span>
          <span style={{ fontSize: '11.5px', lineHeight: '1.4', opacity: '.9' }}>{t($.qv?.disc)}</span>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '15px',
              background: '#FFF1C7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '15px',
              fontWeight: '700',
            }}
          >
            {t($.qv?.initials)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <span style={{ fontSize: '19px', fontWeight: '600' }}>{t($.qv?.name)}</span>
            <span style={{ fontSize: '13px', color: '#8A8784' }}>
              {t($.qv?.countText)}
              {' · from your screenshot'}
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {each($.qv?.items, (it, i6) => (
            <Fragment key={i6}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '11px 0',
                  borderBottom: '1px solid #F1EFEC',
                  fontSize: '15px',
                }}
              >
                <span>
                  <span style={{ color: '#8A8784', display: 'inline-block', width: '28px' }}>
                    {t(it?.qty)}
                  </span>
                  {t(it?.name)}
                </span>
                <span>{t(it?.price)}</span>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
      <div style={{ padding: '12px 20px 40px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <button
          onClick={$.quoteCheckout}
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
          {'Checkout · '}
          {t($.qv?.ours)}
        </button>
        <button
          onClick={$.quoteSave}
          style={{
            height: '48px',
            width: '100%',
            border: 'none',
            background: 'none',
            fontSize: '15px',
            fontWeight: '500',
            cursor: 'pointer',
          }}
        >
          Save to my carts
        </button>
      </div>
    </div>
  );
}
