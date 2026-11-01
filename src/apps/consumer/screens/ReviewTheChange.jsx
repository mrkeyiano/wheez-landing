import { t } from '../../../runtime/template';

// Screen: Review the change
export default function ReviewTheChange({ $ }) {
  return (
    <div
      data-screen-label="Review the change"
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
        <span style={{ fontSize: '17px', fontWeight: '600', paddingRight: '16px' }}>Review the change</span>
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div
            style={{
              fontSize: '27px',
              lineHeight: '1.15',
              fontWeight: '700',
              letterSpacing: '-.02em',
              textWrap: 'pretty',
            }}
          >
            {t($.is?.headline)}
          </div>
          <div style={{ fontSize: '15px', lineHeight: '1.5', color: '#8A8784', textWrap: 'pretty' }}>
            {t($.is?.sub)}
          </div>
        </div>
        <div
          style={{
            background: '#F7F6F3',
            borderRadius: '18px',
            padding: '6px 16px',
            display: 'flex',
            flexDirection: 'column',
            fontSize: '14.5px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 0',
              borderBottom: '1px solid #E9E6E2',
              color: '#A8A4A0',
            }}
          >
            <span style={{ textDecoration: 'line-through' }}>{t($.is?.oldLine)}</span>
            <span style={{ textDecoration: 'line-through' }}>{t($.is?.oldPrice)}</span>
          </div>
          {$.is?.hasNew ? (
            <>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '12px 0',
                  borderBottom: '1px solid #E9E6E2',
                  fontWeight: '600',
                }}
              >
                <span>
                  {'1× '}
                  {t($.is?.newName)}
                </span>
                <span>{t($.is?.newPrice)}</span>
              </div>
            </>
          ) : null}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 0',
              borderBottom: '1px solid #E9E6E2',
            }}
          >
            <span style={{ color: '#5C5955' }}>Difference</span>
            <span style={{ fontWeight: '600', color: $.is?.diffColor ?? '' }}>{t($.is?.diff)}</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 0',
              borderBottom: '1px solid #E9E6E2',
              color: '#8A8784',
            }}
          >
            <span>Old total</span>
            <span>{t($.is?.oldTotal)}</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              gap: '12px',
              padding: '12px 0',
            }}
          >
            <span style={{ fontWeight: '600', fontSize: '16px' }}>New total</span>
            <span style={{ fontSize: '24px', fontWeight: '700', color: '#F2622E' }}>{t($.is?.newTotal)}</span>
          </div>
        </div>
        {$.is?.waived ? (
          <>
            <div
              style={{
                background: '#E6F3EB',
                color: '#2F7A50',
                borderRadius: '14px',
                padding: '12px 14px',
                fontSize: '14px',
                fontWeight: '600',
              }}
            >
              We've covered the difference.
            </div>
          </>
        ) : null}
        {$.is?.less ? (
          <>
            <div
              style={{
                display: 'flex',
                gap: '8px',
                alignItems: 'center',
                fontSize: '13px',
                color: '#5C5955',
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
              </svg>
              Refund via Nova Pay to your bank, usually within 30 minutes.
            </div>
          </>
        ) : null}
      </div>
      <div style={{ padding: '12px 20px 36px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <button
          onClick={$.sumConfirm}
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
          {t($.is?.cta)}
        </button>
        <button
          onClick={$.back}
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
          Back to chat
        </button>
      </div>
    </div>
  );
}
