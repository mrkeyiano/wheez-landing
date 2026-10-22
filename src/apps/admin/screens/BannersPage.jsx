import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "banners"
export default function BannersPage({ $ }) {
  return (
    <>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px',
        }}
      >
        <span style={{ color: '#71717A', fontSize: '12.5px' }}>
          Image banners, 1080 × 540 px (2:1). Live banners show on the app home screen in this order.
        </span>
        <button
          onClick={$.newBanner}
          style={{
            height: '36px',
            padding: '0 14px',
            border: 'none',
            borderRadius: '9px',
            background: '#F2622E',
            color: '#fff',
            fontWeight: '500',
            cursor: 'pointer',
          }}
        >
          + New banner
        </button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {each($.bannerList, (b, i35) => (
          <Fragment key={i35}>
            <div
              style={{
                background: '#fff',
                border: '1px solid #E7E7EA',
                borderRadius: '12px',
                padding: '14px',
                display: 'flex',
                gap: '16px',
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              <span style={{ color: '#A1A1AA', fontWeight: '600', width: '24px' }}>{t(b?.pos)}</span>
              <div
                role="img"
                aria-label={b?.name}
                style={{
                  width: '260px',
                  aspectRatio: '2 / 1',
                  flex: 'none',
                  borderRadius: '14px',
                  background: `#F4F4F5 ${b?.bgImg ?? ''} center/cover no-repeat`,
                  border: '1px solid #E7E7EA',
                }}
              ></div>
              <div
                style={{ flex: '1', minWidth: '180px', display: 'flex', flexDirection: 'column', gap: '6px' }}
              >
                <span style={{ fontWeight: '600' }}>{t(b?.name)}</span>
                <span
                  style={{
                    fontSize: '11.5px',
                    fontWeight: '600',
                    alignSelf: 'flex-start',
                    padding: '3px 9px',
                    borderRadius: '999px',
                    background: b?.bg ?? '',
                    color: b?.fg2 ?? '',
                  }}
                >
                  {t(b?.status)}
                </span>
                <span style={{ fontSize: '12.5px', color: '#52525B', wordBreak: 'break-all' }}>
                  {t(b?.targetL)}
                </span>
                <span style={{ fontSize: '11.5px', color: '#A1A1AA' }}>
                  {t(b?.id)}
                  {' · '}
                  {t(b?.dims)}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  onClick={b?.up}
                  style={{
                    width: '30px',
                    height: '30px',
                    border: '1px solid #E4E4E7',
                    borderRadius: '7px',
                    background: '#fff',
                    cursor: 'pointer',
                    opacity: b?.upOp ?? '',
                  }}
                >
                  ↑
                </button>
                <button
                  onClick={b?.down}
                  style={{
                    width: '30px',
                    height: '30px',
                    border: '1px solid #E4E4E7',
                    borderRadius: '7px',
                    background: '#fff',
                    cursor: 'pointer',
                    opacity: b?.downOp ?? '',
                  }}
                >
                  ↓
                </button>
                <button
                  onClick={b?.tog?.onClick}
                  style={{
                    width: '40px',
                    height: '24px',
                    border: 'none',
                    borderRadius: '999px',
                    background: b?.tog?.track ?? '',
                    position: 'relative',
                    cursor: 'pointer',
                    flex: 'none',
                    transition: 'background .2s',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '3px',
                      left: `${b?.tog?.knob ?? ''}px`,
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      background: '#fff',
                      transition: 'left .2s',
                    }}
                  ></span>
                </button>
                <button
                  onClick={b?.edit}
                  style={{
                    height: '30px',
                    padding: '0 12px',
                    border: '1px solid #E4E4E7',
                    borderRadius: '7px',
                    background: '#fff',
                    cursor: 'pointer',
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={b?.del}
                  style={{
                    height: '30px',
                    padding: '0 12px',
                    border: '1px solid #F8CACA',
                    borderRadius: '7px',
                    background: '#fff',
                    color: '#B91C1C',
                    cursor: 'pointer',
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </Fragment>
        ))}
        {$.bannersEmpty ? (
          <>
            <div
              style={{
                background: '#fff',
                border: '1px solid #E7E7EA',
                borderRadius: '12px',
                padding: '40px',
                textAlign: 'center',
                color: '#71717A',
              }}
            >
              No banners yet. Create one to show it on the app home screen.
            </div>
          </>
        ) : null}
      </div>
    </>
  );
}
