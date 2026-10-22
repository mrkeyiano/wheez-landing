import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "notifications"
export default function NotificationsPage({ $ }) {
  return (
    <>
      <div
        style={{
          background: '#fff',
          border: '1px solid #E7E7EA',
          borderRadius: '12px',
          display: 'grid',
          gridTemplateColumns: '240px minmax(0,1fr)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            borderRight: '1px solid #F1F1F3',
            padding: '8px',
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
          }}
        >
          <div style={{ padding: '8px 10px', fontWeight: '600' }}>Message templates</div>
          {each($.tpls, (item50, i50) => (
            <Fragment key={i50}>
              <button
                onClick={item50?.onClick}
                style={{
                  textAlign: 'left',
                  height: '34px',
                  padding: '0 10px',
                  border: 'none',
                  borderRadius: '8px',
                  background: item50?.bg ?? '',
                  color: item50?.fg ?? '',
                  cursor: 'pointer',
                  fontSize: '12.5px',
                }}
              >
                {t(item50?.label)}
              </button>
            </Fragment>
          ))}
        </div>
        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <textarea
            value={$.tplText ?? ''}
            onChange={$.onTpl}
            rows="5"
            style={{
              border: '1px solid #E4E4E7',
              borderRadius: '10px',
              padding: '12px',
              fontSize: '13px',
              lineHeight: '1.5',
              outline: 'none',
              resize: 'vertical',
            }}
          ></textarea>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: '#71717A' }}>Variables:</span>
            {each($.tplVars, (v, i51) => (
              <Fragment key={i51}>
                <span
                  style={{
                    fontSize: '11.5px',
                    padding: '2px 7px',
                    borderRadius: '5px',
                    background: '#F4F4F5',
                  }}
                >
                  {t(v?.v)}
                </span>
              </Fragment>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
            <button
              onClick={$.resetTpl}
              style={{
                height: '34px',
                padding: '0 12px',
                border: '1px solid #E4E4E7',
                borderRadius: '8px',
                background: '#fff',
                cursor: 'pointer',
              }}
            >
              Reset
            </button>
            <button
              onClick={$.saveTpl}
              style={{
                height: '34px',
                padding: '0 16px',
                border: 'none',
                borderRadius: '8px',
                background: '#F2622E',
                color: '#fff',
                fontWeight: '500',
                cursor: 'pointer',
              }}
            >
              Save template
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
