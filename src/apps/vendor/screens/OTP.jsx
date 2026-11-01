import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: 01 Log in · OTP
export default function OTP({ $ }) {
  return (
    <div
      data-screen-label="01 Log in · OTP"
      style={{
        flex: '1',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px 22px 28px',
        gap: '22px',
        animation: 'vFade .3s',
        maxWidth: '480px',
        width: '100%',
        margin: '0 auto',
        boxSizing: 'border-box',
      }}
    >
      <button
        onClick={$.backPhone}
        style={{
          width: '56px',
          height: '56px',
          border: 'none',
          borderRadius: '16px',
          background: '#F6F1EC',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 18l-6-6 6-6"></path>
        </svg>
      </button>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span style={{ fontSize: '28px', lineHeight: '1.15', fontWeight: '800', letterSpacing: '-.02em' }}>
          Enter the code
        </span>
        <span style={{ fontSize: '15px', lineHeight: '1.5', color: '#7D6B60' }}>
          We sent 6 digits to +234 {t($.phone)}.
        </span>
      </div>
      <div
        style={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: 'repeat(6,minmax(0,1fr))',
          gap: '8px',
        }}
      >
        {each($.otpBoxes, (b, i0) => (
          <Fragment key={i0}>
            <div
              style={{
                height: '62px',
                borderRadius: '14px',
                border: `2px solid ${b?.bd ?? ''}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px',
                fontWeight: '800',
                background: '#fff',
              }}
            >
              {t(b?.ch)}
            </div>
          </Fragment>
        ))}
        <input
          value={$.otp ?? ''}
          onChange={$.onOtp}
          inputMode="numeric"
          maxLength={6}
          autoFocus={true}
          style={{
            position: 'absolute',
            inset: '0',
            opacity: '0',
            width: '100%',
            height: '100%',
            border: 'none',
            cursor: 'text',
          }}
        />
      </div>
      {$.demoTools ? (
        <>
          <span style={{ fontSize: '14px', color: '#7D6B60' }}>Demo: type any 6 digits.</span>
        </>
      ) : null}
      <div style={{ flex: '1' }}></div>
      <button
        onClick={$.verifyOtp}
        style={{
          height: '60px',
          border: 'none',
          borderRadius: '16px',
          background: $.otpBg ?? '',
          color: '#fff',
          fontSize: '18px',
          fontWeight: '800',
          cursor: 'pointer',
        }}
      >
        Log in
      </button>
    </div>
  );
}
