import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Prescription check
export default function PrescriptionCheck({ $ }) {
  return (
    <div
      data-screen-label="Prescription check"
      style={{ flex: '1', display: 'flex', flexDirection: 'column', minHeight: '0', animation: 'vFade .25s' }}
    >
      <div
        style={{
          height: '56px',
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '0 10px',
        }}
      >
        <button
          onClick={$.closeView}
          aria-label="Back"
          style={{
            width: '44px',
            height: '44px',
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 6-6 6 6 6"></path>
          </svg>
        </button>
        <span style={{ fontSize: '18px', fontWeight: '800' }}>Prescription · #{t($.rx?.id)}</span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '4px 18px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div
          style={{
            height: '230px',
            borderRadius: '16px',
            background: '#F3F1EE',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '16px',
              background: '#fff',
              borderRadius: '8px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '7px',
              fontSize: '11px',
              color: '#444',
              transform: $.rx?.zoom ?? '',
              transformOrigin: '30% 30%',
              transition: 'transform .3s',
              boxShadow: '0 2px 8px rgba(0,0,0,.08)',
            }}
          >
            <b style={{ fontSize: '12px' }}>Reddington Clinic · Ikeja</b>
            <span>Patient: Adaeze Okafor · 34 yrs</span>
            <span>Date: 15 Oct 2026</span>
            <span style={{ fontSize: '20px', fontWeight: '800' }}>Rx</span>
            <span>Amoxicillin 500mg · 1 cap 3× daily · 7 days</span>
            <span>Insulin glargine · 10 units nightly</span>
            <span style={{ marginTop: 'auto', fontStyle: 'italic' }}>Dr. F. Bakare · MDCN 44718</span>
          </div>
          <button
            onClick={$.rx?.toggleZoom}
            style={{
              position: 'absolute',
              right: '10px',
              bottom: '10px',
              height: '36px',
              padding: '0 14px',
              borderRadius: '999px',
              border: 'none',
              background: '#1E1E1E',
              color: '#fff',
              fontSize: '13px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            {t($.rx?.zoomLabel)}
          </button>
        </div>
        {each($.rx?.checks, (c, i23) => (
          <Fragment key={i23}>
            <button
              onClick={c?.toggle}
              style={{
                border: '1.5px solid #EEEBE7',
                background: '#fff',
                borderRadius: '14px',
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '15.5px',
                fontWeight: '600',
              }}
            >
              <span
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '7px',
                  border: `2px solid ${c?.boxBd ?? ''}`,
                  background: c?.boxBg ?? '',
                  boxSizing: 'border-box',
                  flex: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                </svg>
              </span>
              {t(c?.label)}
            </button>
          </Fragment>
        ))}
        <div
          style={{
            background: '#E3EEFA',
            color: '#1F4A7A',
            borderRadius: '14px',
            padding: '12px 14px',
            fontSize: '14px',
            lineHeight: '1.45',
          }}
        >
          <b style={{ fontWeight: '700' }}>Keep cold:</b>
          {' insulin pen. Pack with an ice pack. Label the dosage on every item.'}
        </div>
      </div>
      <div
        style={{
          padding: '10px 18px 26px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          borderTop: '1px solid #EEEBE7',
        }}
      >
        <button
          onClick={$.rx?.accept}
          style={{
            height: '60px',
            border: 'none',
            borderRadius: '14px',
            background: $.rx?.okBg ?? '',
            color: '#fff',
            fontSize: '18px',
            fontWeight: '800',
            cursor: 'pointer',
          }}
        >
          Rx verified, accept
        </button>
        <button
          onClick={$.rx?.reject}
          style={{
            height: '48px',
            border: '1.5px solid #F4C7BC',
            borderRadius: '12px',
            background: '#fff',
            color: '#D9452B',
            fontSize: '15px',
            fontWeight: '700',
            cursor: 'pointer',
          }}
        >
          Reject Rx
        </button>
      </div>
    </div>
  );
}
