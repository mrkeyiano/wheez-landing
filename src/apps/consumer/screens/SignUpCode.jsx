import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Sign up · Code
export default function SignUpCode({ $ }) {
  return (
    <div
      data-screen-label="Sign up · Code"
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
        style={{ flex: '1', padding: '12px 24px 0', display: 'flex', flexDirection: 'column', gap: '28px' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '30px', lineHeight: '1.12', fontWeight: '700', letterSpacing: '-.02em' }}>
            {'Enter the '}
            <span style={{ color: '#F2622E' }}>code</span>
          </div>
          <div style={{ fontSize: '15px', color: '#8A8784' }}>
            {'Sent to +234 '}
            {t($.phoneFmt)}
          </div>
        </div>
        <div style={{ position: 'relative', display: 'flex', gap: '8px' }}>
          {each($.codeBoxes, (b, i2) => (
            <Fragment key={i2}>
              <div
                style={{
                  flex: '1',
                  height: '60px',
                  borderRadius: '14px',
                  background: '#F7F6F3',
                  border: `1.5px solid ${b?.bd ?? ''}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  font: "500 24px/1 'Poppins',sans-serif",
                  transition: 'border-color .15s',
                }}
              >
                {t(b?.ch)}
              </div>
            </Fragment>
          ))}
          <input
            value={$.code ?? ''}
            onChange={$.onCode}
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus={true}
            style={{
              position: 'absolute',
              inset: '0',
              width: '100%',
              height: '100%',
              opacity: '0',
              fontSize: '16px',
              cursor: 'pointer',
              border: 'none',
            }}
          />
        </div>
        {$.verifying ? (
          <>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '15px',
                color: '#8A8784',
                animation: 'wzFade .2s',
              }}
            >
              <span
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  border: '2px solid #FDE3D8',
                  borderTopColor: '#F2622E',
                  animation: 'wzspin .8s linear infinite',
                }}
              ></span>
              Verifying…
            </div>
          </>
        ) : null}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button
            onClick={$.resend}
            style={{
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              padding: '10px 0',
              fontSize: '15px',
              fontWeight: '600',
              color: '#F2622E',
            }}
          >
            Resend code
          </button>
          {$.demoTools ? (
            <span style={{ font: "500 12px/1 'Poppins',sans-serif", color: '#A8A4A0' }}>
              demo: any 6 digits
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
