import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Store not on wheez
export default function StoreNotOnWheez({ $ }) {
  return (
    <div
      data-screen-label="Store not on wheez"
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
        <span style={{ fontSize: '17px', fontWeight: '600', paddingRight: '16px' }}></span>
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
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: '#F3F1EE',
            color: '#5C5955',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 'none',
          }}
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 9h16l-1-5H5zM5 9v11h14V9M9 20v-6h6v6"></path>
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
          Mama Put Express isn't on wheez yet
        </div>
        <div style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784', textWrap: 'pretty' }}>
          We can't price this cart yet. These stores near you are on wheez.
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <span style={{ fontSize: '14px', fontWeight: '600' }}>Similar stores near you on wheez</span>
          {each($.similar, (m, i23) => (
            <Fragment key={i23}>
              <button
                onClick={m?.open}
                style={{
                  border: 'none',
                  background: '#F7F6F3',
                  borderRadius: '16px',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
                className="scp8"
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '14px',
                    background: `#FFC83D ${m?.bgImg ?? ''} center/cover no-repeat`,
                    flex: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: '700',
                  }}
                >
                  {t(m?.initials)}
                </div>
                <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <span style={{ fontSize: '15px', fontWeight: '600' }}>{t(m?.name)}</span>
                  <span style={{ fontSize: '13px', color: '#8A8784' }}>{t(m?.meta)}</span>
                </div>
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
      <div style={{ padding: '12px 20px 36px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <button
          onClick={$.notifyStore}
          style={{
            height: '56px',
            width: '100%',
            border: 'none',
            borderRadius: '12px',
            background: $.notifyStoreBg ?? '',
            color: '#fff',
            fontSize: '17px',
            fontWeight: '500',
            cursor: 'pointer',
          }}
        >
          {t($.notifyStoreLabel)}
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
          Upload a different cart
        </button>
      </div>
    </div>
  );
}
