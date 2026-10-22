import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Not in your area
export default function NotInYourArea({ $ }) {
  return (
    <div
      data-screen-label="Not in your area"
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
            background: '#FFF1C7',
            color: '#B07A00',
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
            <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"></path>
            <circle cx="12" cy="9" r="2.5"></circle>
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
          {"We're not in "}
          {t($.coverArea)}
          {' yet'}
        </div>
        <div style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784', textWrap: 'pretty' }}>
          We're growing across Lagos. Tap below and we'll tell you the day we arrive.
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <span style={{ fontSize: '14px', fontWeight: '600' }}>Where we deliver today</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {each($.coverList, (a, i21) => (
              <Fragment key={i21}>
                <span
                  style={{
                    height: '36px',
                    padding: '0 14px',
                    borderRadius: '999px',
                    background: '#F7F6F3',
                    display: 'flex',
                    alignItems: 'center',
                    fontSize: '14px',
                  }}
                >
                  {t(a?.name)}
                </span>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
      <div style={{ padding: '12px 20px 36px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <button
          onClick={$.notifyArea}
          style={{
            height: '56px',
            width: '100%',
            border: 'none',
            borderRadius: '12px',
            background: $.notifyBg ?? '',
            color: '#fff',
            fontSize: '17px',
            fontWeight: '500',
            cursor: 'pointer',
          }}
        >
          {t($.notifyLabel)}
        </button>
        <button
          onClick={$.otherAddr}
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
          Use a different address
        </button>
      </div>
    </div>
  );
}
