import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: More
export default function More({ $ }) {
  return (
    <div
      data-screen-label="More"
      style={{
        flex: '1',
        overflow: 'auto',
        padding: '6px 18px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        animation: 'vFade .25s',
      }}
    >
      <span style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-.01em', marginBottom: '4px' }}>
        More
      </span>
      {each($.moreRows, (r, i15) => (
        <Fragment key={i15}>
          <button
            onClick={r?.go}
            style={{
              border: 'none',
              background: '#F7F6F3',
              borderRadius: '16px',
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              textAlign: 'left',
            }}
            className="scp2"
          >
            <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{ fontSize: '16.5px', fontWeight: '700' }}>{t(r?.label)}</span>
              <span style={{ fontSize: '13px', color: '#8A8784' }}>{t(r?.sub)}</span>
            </span>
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
      <button
        onClick={$.logout}
        style={{
          height: '52px',
          border: '1.5px solid #E6E3DF',
          borderRadius: '14px',
          background: '#fff',
          color: '#D9452B',
          fontSize: '15px',
          fontWeight: '700',
          cursor: 'pointer',
          marginTop: '6px',
        }}
      >
        Log out
      </button>
    </div>
  );
}
