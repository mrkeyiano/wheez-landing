import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Profile
export default function Profile({ $ }) {
  return (
    <div
      data-screen-label="Profile"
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
          flex: '1',
          overflow: 'auto',
          padding: '10px 20px 104px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <div
            style={{
              width: '58px',
              height: '58px',
              borderRadius: '50%',
              background: '#FFC83D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
              fontWeight: '700',
            }}
          >
            {t($.userInitial)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <span style={{ fontSize: '20px', fontWeight: '600' }}>{t($.userName)}</span>
            <span style={{ fontSize: '14px', color: '#8A8784' }}>
              {'+234 '}
              {t($.phoneFmt)}
            </span>
          </div>
        </div>
        <div
          style={{
            background: '#5DAA7D',
            color: '#fff',
            borderRadius: '22px',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <span style={{ fontSize: '14px', opacity: '.9' }}>Total savings</span>
          <span style={{ fontSize: '22px', lineHeight: '1.25', fontWeight: '600' }}>
            {"You've saved "}
            <span style={{ fontWeight: '700' }}>{t($.savings)}</span>
            {' so far.'}
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <span style={{ fontSize: '15px', fontWeight: '600' }}>Connected apps</span>
          {each($.profApps, (p, i30) => (
            <Fragment key={i30}>
              <div
                style={{
                  background: '#F7F6F3',
                  borderRadius: '16px',
                  padding: '12px 14px',
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'center',
                }}
              >
                <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <span style={{ fontSize: '15px', fontWeight: '600' }}>{t(p?.name)}</span>
                  <span style={{ fontSize: '12.5px', color: p?.statusColor ?? '' }}>{t(p?.statusText)}</span>
                </div>
                <button
                  onClick={p?.toggle}
                  style={{
                    height: '36px',
                    padding: '0 14px',
                    borderRadius: '10px',
                    border: p?.btnBorder ?? '',
                    background: p?.btnBg ?? '',
                    color: p?.btnFg ?? '',
                    fontSize: '13px',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  {t(p?.btnLabel)}
                </button>
              </div>
            </Fragment>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <button
            onClick={$.openAddress}
            style={{
              border: 'none',
              borderBottom: '1px solid #F1EFEC',
              background: 'none',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              height: '60px',
              textAlign: 'left',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <span style={{ fontSize: '15px', fontWeight: '500' }}>Saved addresses</span>
              <span style={{ fontSize: '12.5px', color: '#8A8784' }}>Home, Office</span>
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
          <button
            onClick={$.toggleNotif}
            style={{
              border: 'none',
              borderBottom: '1px solid #F1EFEC',
              background: 'none',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              height: '60px',
              textAlign: 'left',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <span style={{ fontSize: '15px', fontWeight: '500' }}>Order notifications</span>
              <span style={{ fontSize: '12.5px', color: '#8A8784' }}>Store, rider and quote updates</span>
            </div>
            <div
              style={{
                width: '50px',
                height: '30px',
                borderRadius: '999px',
                background: $.notifTrack ?? '',
                position: 'relative',
                transition: 'background .2s',
                flex: 'none',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: `${$.notifKnob ?? ''}px`,
                  top: '3px',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: '#fff',
                  boxShadow: '0 1px 3px rgba(0,0,0,.2)',
                  transition: 'left .2s',
                }}
              ></div>
            </div>
          </button>
          <button
            onClick={$.togglePromo}
            style={{
              border: 'none',
              borderBottom: '1px solid #F1EFEC',
              background: 'none',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              height: '60px',
              textAlign: 'left',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <span style={{ fontSize: '15px', fontWeight: '500' }}>Deals and offers</span>
              <span style={{ fontSize: '12.5px', color: '#8A8784' }}>Extra savings near you</span>
            </div>
            <div
              style={{
                width: '50px',
                height: '30px',
                borderRadius: '999px',
                background: $.promoTrack ?? '',
                position: 'relative',
                transition: 'background .2s',
                flex: 'none',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: `${$.promoKnob ?? ''}px`,
                  top: '3px',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: '#fff',
                  boxShadow: '0 1px 3px rgba(0,0,0,.2)',
                  transition: 'left .2s',
                }}
              ></div>
            </div>
          </button>
          <button
            onClick={$.getHelp}
            style={{
              border: 'none',
              borderBottom: '1px solid #F1EFEC',
              background: 'none',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              height: '60px',
              textAlign: 'left',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <span style={{ fontSize: '15px', fontWeight: '500' }}>Help and support</span>
              <span style={{ fontSize: '12.5px', color: '#8A8784' }}>Chat with us on WhatsApp</span>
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
          <button
            onClick={$.logout}
            style={{
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              height: '60px',
              fontSize: '15px',
              fontWeight: '600',
              color: '#D9452B',
              textAlign: 'left',
            }}
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}
