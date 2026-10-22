import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Orders
export default function Orders({ $ }) {
  return (
    <div
      data-screen-label="Orders"
      style={{ flex: '1', display: 'flex', flexDirection: 'column', minHeight: '0', animation: 'vFade .25s' }}
    >
      <div style={{ padding: '6px 18px 10px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={$.openBranch}
            style={{
              border: 'none',
              background: 'none',
              padding: '0',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: '1px',
            }}
          >
            <span style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '-.01em' }}>
              {t($.storeName)}
            </span>
            <span style={{ fontSize: '13px', color: '#8A8784' }}>
              {t($.branch)}
              {' · '}
              {t($.staffName)}
              {' on shift ▾'}
            </span>
          </button>
          <button
            onClick={$.openInbox}
            aria-label="Notifications"
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              border: 'none',
              background: '#F7F6F3',
              cursor: 'pointer',
              position: 'relative',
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
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"></path>
            </svg>
            {$.hasUnread ? (
              <>
                <span
                  style={{
                    position: 'absolute',
                    top: '6px',
                    right: '6px',
                    minWidth: '18px',
                    height: '18px',
                    borderRadius: '9px',
                    background: '#D9452B',
                    color: '#fff',
                    fontSize: '11px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {t($.unread)}
                </span>
              </>
            ) : null}
          </button>
        </div>
        <div
          style={{ display: 'flex', gap: '6px', background: '#F3F1EE', padding: '5px', borderRadius: '16px' }}
        >
          {each($.statusSegs, (g, i4) => (
            <Fragment key={i4}>
              <button
                onClick={g?.pick}
                style={{
                  flex: '1',
                  height: '48px',
                  border: 'none',
                  borderRadius: '12px',
                  background: g?.bg ?? '',
                  color: g?.fg ?? '',
                  boxShadow: g?.sh ?? '',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
              >
                <span
                  style={{ width: '10px', height: '10px', borderRadius: '50%', background: g?.dot ?? '' }}
                ></span>
                {t(g?.label)}
              </button>
            </Fragment>
          ))}
        </div>
        {$.hasStatusNote ? (
          <>
            <span style={{ fontSize: '12.5px', color: '#8A8784', marginTop: '-4px' }}>{t($.statusNote)}</span>
          </>
        ) : null}
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '0 18px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        {each($.sysBanners, (b, i5) => (
          <Fragment key={i5}>
            <div
              style={{
                background: b?.bg ?? '',
                color: b?.fg ?? '',
                borderRadius: '14px',
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                animation: 'vFade .3s',
              }}
            >
              <span style={{ flex: '1', fontSize: '13.5px', lineHeight: '1.4', fontWeight: '500' }}>
                {t(b?.text)}
              </span>
              {b?.hasCta ? (
                <>
                  <button
                    onClick={b?.act}
                    style={{
                      height: '34px',
                      padding: '0 14px',
                      borderRadius: '999px',
                      border: 'none',
                      background: '#1E1E1E',
                      color: '#fff',
                      fontSize: '13px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      flex: 'none',
                    }}
                  >
                    {t(b?.cta)}
                  </button>
                </>
              ) : null}
              {b?.hasClose ? (
                <>
                  <button
                    onClick={b?.close}
                    aria-label="Dismiss"
                    style={{
                      width: '30px',
                      height: '30px',
                      border: 'none',
                      background: 'none',
                      cursor: 'pointer',
                      color: 'inherit',
                      fontSize: '18px',
                      flex: 'none',
                    }}
                  >
                    ×
                  </button>
                </>
              ) : null}
            </div>
          </Fragment>
        ))}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: '8px' }}>
          {each($.today, (item6, i6) => (
            <Fragment key={i6}>
              <div
                style={{
                  background: '#F7F6F3',
                  borderRadius: '14px',
                  padding: '10px 8px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                  minWidth: '0',
                }}
              >
                <span
                  style={{
                    fontSize: '15px',
                    fontWeight: '800',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {t(item6?.v)}
                </span>
                <span style={{ fontSize: '11px', color: '#8A8784', lineHeight: '1.2' }}>{t(item6?.l)}</span>
              </div>
            </Fragment>
          ))}
        </div>
        <div
          style={{ display: 'flex', gap: '8px', overflowX: 'auto', margin: '0 -18px', padding: '2px 18px' }}
        >
          {each($.otabs, (item7, i7) => (
            <Fragment key={i7}>
              <button
                onClick={item7?.pick}
                style={{
                  height: '44px',
                  padding: '0 12px 0 16px',
                  borderRadius: '999px',
                  border: 'none',
                  background: item7?.bg ?? '',
                  color: item7?.fg ?? '',
                  fontSize: '14.5px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  whiteSpace: 'nowrap',
                  flex: 'none',
                }}
              >
                {t(item7?.label)}
                <span
                  style={{
                    minWidth: '24px',
                    height: '24px',
                    padding: '0 6px',
                    boxSizing: 'border-box',
                    borderRadius: '12px',
                    background: item7?.cbg ?? '',
                    color: item7?.cfg ?? '',
                    fontSize: '12.5px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {t(item7?.count)}
                </span>
              </button>
            </Fragment>
          ))}
        </div>
        {each($.orderCards, (c, i8) => (
          <Fragment key={i8}>
            <button
              onClick={c?.open}
              style={{
                border: `2px solid ${c?.bd ?? ''}`,
                background: '#fff',
                borderRadius: '18px',
                padding: '14px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                textAlign: 'left',
                cursor: 'pointer',
                animation: 'vFade .25s',
              }}
              className="scp1"
            >
              <div
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '26px', fontWeight: '800', letterSpacing: '-.01em' }}>
                    #{t(c?.short)}
                  </span>
                  {c?.rx ? (
                    <>
                      <span
                        style={{
                          height: '24px',
                          padding: '0 8px',
                          borderRadius: '6px',
                          background: '#D9452B',
                          color: '#fff',
                          fontSize: '12px',
                          fontWeight: '800',
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        Rx
                      </span>
                    </>
                  ) : null}
                </span>
                <span
                  style={{
                    height: '28px',
                    padding: '0 10px',
                    borderRadius: '999px',
                    background: c?.chipBg ?? '',
                    color: c?.chipFg ?? '',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  {t(c?.chip)}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '6px',
                  flexWrap: 'wrap',
                  fontSize: '13.5px',
                  color: '#5C5955',
                }}
              >
                <span>{t(c?.ago)}</span>
                <span>·</span>
                <span>{t(c?.count)}</span>
                <span>·</span>
                <span>{t(c?.name)}</span>
              </div>
              <div
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}
              >
                <span style={{ fontSize: '18px', fontWeight: '800' }}>{t(c?.recv)}</span>
                <span style={{ fontSize: '14.5px', fontWeight: '700', color: c?.timerColor ?? '' }}>
                  {t(c?.timer)}
                </span>
              </div>
            </button>
          </Fragment>
        ))}
        {$.listEmpty ? (
          <>
            <div
              style={{
                padding: '40px 20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
                textAlign: 'center',
                color: '#8A8784',
              }}
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#D6D2CD"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"></path>
              </svg>
              <span style={{ fontSize: '14.5px', lineHeight: '1.5', maxWidth: '260px' }}>
                {t($.emptyText)}
              </span>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
