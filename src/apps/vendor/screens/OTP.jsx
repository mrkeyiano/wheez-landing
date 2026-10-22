import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: OTP
export default function OTP({ $ }) {
  return (
    <div
      data-screen-label="OTP"
      style={{
        flex: '1',
        display: 'flex',
        flexDirection: 'column',
        padding: '28px 24px 40px',
        gap: '22px',
        animation: 'vFade .3s',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span style={{ fontSize: '28px', fontWeight: '800', letterSpacing: '-.02em' }}>Enter the code</span>
        <span style={{ fontSize: '15px', color: '#8A8784' }}>
          {'Sent to +234 '}
          {t($.phoneFmt)}
        </span>
      </div>
      <div style={{ position: 'relative', display: 'flex', gap: '8px' }}>
        {each($.codeBoxes, (b, i1) => (
          <Fragment key={i1}>
            <div
              style={{
                flex: '1',
                height: '60px',
                borderRadius: '14px',
                background: '#F7F6F3',
                border: `2px solid ${b?.bd ?? ''}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                fontWeight: '700',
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
          autoFocus={true}
          style={{
            position: 'absolute',
            inset: '0',
            width: '100%',
            height: '100%',
            opacity: '0',
            border: 'none',
            cursor: 'pointer',
          }}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <button
          onClick={$.changePhone}
          style={{
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            fontSize: '15px',
            fontWeight: '500',
            color: '#8A8784',
            padding: '8px 0',
          }}
        >
          Change number
        </button>
        <button
          onClick={$.resend}
          style={{
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            fontSize: '15px',
            fontWeight: '600',
            color: '#F2622E',
            padding: '8px 0',
          }}
        >
          Resend code
        </button>
      </div>
      <span style={{ fontSize: '12px', color: '#A8A4A0', textAlign: 'center' }}>demo: any 6 digits</span>
    </div>
  );
}
