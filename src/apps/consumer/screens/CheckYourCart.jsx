import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Check your cart
export default function CheckYourCart({ $ }) {
  return (
    <div
      data-screen-label="Check your cart"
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
        <span style={{ fontSize: '17px', fontWeight: '600', paddingRight: '16px' }}>Check your cart</span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '8px 22px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '13px', color: '#8A8784' }}>Read from your screenshot</span>
          <span style={{ fontSize: '25px', fontWeight: '700', letterSpacing: '-.01em' }}>{t($.qv?.name)}</span>
          <span
            style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#8A8784' }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"></path>
              <circle cx="12" cy="9" r="2.5"></circle>
            </svg>
            {t($.ccBranch)}
          </span>
        </div>
        <div style={{ fontSize: '14px', lineHeight: '1.45', color: '#5C5955' }}>
          Untick anything you don't want and fix quantities before we price it.
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {each($.ccItems, (it, i22) => (
            <Fragment key={i22}>
              <div
                style={{
                  border: `1.5px solid ${it?.bd ?? ''}`,
                  borderRadius: '16px',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'border-color .2s',
                }}
              >
                <button
                  onClick={it?.toggle}
                  aria-label="Include item"
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '8px',
                    border: `2px solid ${it?.boxBd ?? ''}`,
                    background: it?.boxBg ?? '',
                    flex: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    padding: '0',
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
                </button>
                <div
                  style={{
                    flex: '1',
                    minWidth: '0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px',
                    opacity: it?.op ?? '',
                  }}
                >
                  <span style={{ fontSize: '15px', fontWeight: '600' }}>{t(it?.name)}</span>
                  <span style={{ fontSize: '13px', color: '#8A8784' }}>
                    {t(it?.unit)}
                    {' each'}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: it?.op ?? '' }}>
                  <button
                    onClick={it?.dec}
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '10px',
                      border: '1.5px solid #E6E3DF',
                      background: '#fff',
                      fontSize: '18px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0',
                    }}
                  >
                    −
                  </button>
                  <span
                    style={{ minWidth: '16px', textAlign: 'center', fontSize: '15px', fontWeight: '600' }}
                  >
                    {t(it?.q)}
                  </span>
                  <button
                    onClick={it?.inc}
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '10px',
                      border: '1.5px solid #E6E3DF',
                      background: '#fff',
                      fontSize: '18px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0',
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            background: '#F7F6F3',
            borderRadius: '16px',
            padding: '14px 16px',
          }}
        >
          <span style={{ fontSize: '15px', fontWeight: '600' }}>Items total</span>
          <span style={{ fontSize: '22px', fontWeight: '700' }}>{t($.ccTotal)}</span>
        </div>
      </div>
      <div style={{ padding: '12px 20px 36px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <button
          onClick={$.ccQuote}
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
          Get my quote
        </button>
        <button
          onClick={$.retryShot}
          style={{
            height: '48px',
            width: '100%',
            border: 'none',
            background: 'none',
            fontSize: '15px',
            fontWeight: '500',
            cursor: 'pointer',
            color: '#5C5955',
          }}
        >
          {'Something wrong? '}
          <span style={{ color: '#F2622E', fontWeight: '600' }}>Upload again</span>
        </button>
      </div>
    </div>
  );
}
