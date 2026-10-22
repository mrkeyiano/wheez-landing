import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Orders
export default function Orders({ $ }) {
  return (
    <div
      data-screen-label="Orders"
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
          gap: '16px',
        }}
      >
        <div style={{ fontSize: '30px', fontWeight: '700', letterSpacing: '-.02em' }}>
          {'Your '}
          <span style={{ color: '#F2622E' }}>orders</span>
        </div>
        <div style={{ display: 'flex', background: '#F3F1EE', borderRadius: '12px', padding: '4px' }}>
          {each($.orderTabs, (item17, i17) => (
            <Fragment key={i17}>
              <button
                onClick={item17?.onClick}
                style={{
                  flex: '1',
                  height: '42px',
                  border: 'none',
                  cursor: 'pointer',
                  borderRadius: '9px',
                  fontSize: '15px',
                  fontWeight: item17?.weight ?? '',
                  background: item17?.bg ?? '',
                  color: item17?.fg ?? '',
                  boxShadow: item17?.sh ?? '',
                  transition: 'all .15s',
                }}
              >
                {t(item17?.label)}
              </button>
            </Fragment>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {each($.orderList, (o, i18) => (
            <Fragment key={i18}>
              <button
                onClick={o?.open}
                style={{
                  border: 'none',
                  background: '#F7F6F3',
                  borderRadius: '18px',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '14px 16px',
                  textAlign: 'left',
                  animation: 'wzFade .25s',
                }}
                className="scp8"
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', minWidth: '0' }}>
                  <span style={{ fontSize: '16px', fontWeight: '600' }}>{t(o?.name)}</span>
                  <span style={{ fontSize: '13px', color: '#8A8784' }}>
                    {t(o?.date)}
                    {' · '}
                    {t(o?.total)}
                  </span>
                  <span style={{ font: "500 11.5px/1 'Poppins',sans-serif", color: '#A8A4A0' }}>
                    {'Paid via Nova Pay · Ref '}
                    {t(o?.ref)}
                  </span>
                </div>
                <span
                  style={{
                    flex: 'none',
                    fontSize: '12px',
                    fontWeight: '600',
                    padding: '6px 10px',
                    borderRadius: '999px',
                    background: o?.chipBg ?? '',
                    color: o?.chipFg ?? '',
                  }}
                >
                  {t(o?.statusLabel)}
                </span>
              </button>
            </Fragment>
          ))}
        </div>
        {$.orderListEmpty ? (
          <>
            <div
              style={{
                padding: '40px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '14px',
                textAlign: 'center',
              }}
            >
              <span style={{ fontSize: '15px', color: '#8A8784' }}>No active orders right now.</span>
              <button
                onClick={$.goHome}
                style={{
                  height: '46px',
                  padding: '0 20px',
                  border: 'none',
                  background: '#1E1E1E',
                  color: '#fff',
                  borderRadius: '12px',
                  fontSize: '15px',
                  fontWeight: '500',
                  cursor: 'pointer',
                }}
              >
                See your carts
              </button>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
