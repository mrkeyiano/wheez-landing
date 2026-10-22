import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Items
export default function Items({ $ }) {
  return (
    <div
      data-screen-label="Items"
      style={{ flex: '1', display: 'flex', flexDirection: 'column', minHeight: '0', animation: 'vFade .25s' }}
    >
      <div style={{ padding: '6px 18px 10px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-.01em' }}>Your items</span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={$.openAddCat}
              style={{
                height: '42px',
                padding: '0 14px',
                borderRadius: '999px',
                border: '1.5px solid #E6E3DF',
                background: '#fff',
                fontSize: '14px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              + Category
            </button>
            <button
              onClick={$.openAddItem}
              style={{
                height: '42px',
                padding: '0 16px',
                borderRadius: '999px',
                border: 'none',
                background: '#1E1E1E',
                color: '#fff',
                fontSize: '14px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              + Item
            </button>
          </div>
        </div>
        <div
          style={{
            height: '48px',
            borderRadius: '14px',
            background: '#F7F6F3',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '0 14px',
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8A8784"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input
            value={$.itemSearch ?? ''}
            onChange={$.onSearch}
            placeholder="Search items"
            style={{
              flex: '1',
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: '15px',
            }}
          />
        </div>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '0 18px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div
          style={{
            background: '#FFF1EB',
            borderRadius: '18px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <span style={{ fontSize: '12.5px', fontWeight: '800', letterSpacing: '.06em', color: '#B5461C' }}>
            YOUR WHEEZ PRICING RULE
          </span>
          <span style={{ fontSize: '18px', fontWeight: '800', lineHeight: '1.3' }}>
            {'wheez price = delivery-app price − '}
            {t($.rule)}%
          </span>
          <span style={{ fontSize: '13.5px', lineHeight: '1.45', color: '#5C5955' }}>
            You still receive the same amount you'd get on other apps. You don't need to upload a menu.
          </span>
          <button
            onClick={$.talkRule}
            style={{
              alignSelf: 'flex-start',
              border: 'none',
              background: 'none',
              padding: '0',
              fontSize: '14px',
              fontWeight: '700',
              color: '#B5461C',
              cursor: 'pointer',
            }}
          >
            Talk to us to change
          </button>
        </div>
        <span style={{ fontSize: '12.5px', color: '#8A8784', marginTop: '-6px' }}>
          Items you've confirmed in past orders. "Sold out today" resets at midnight.
        </span>
        {each($.groups, (g, i9) => (
          <Fragment key={i9}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}
              >
                <span style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  <span style={{ fontSize: '14px', fontWeight: '800' }}>{t(g?.name)}</span>
                  <span style={{ fontSize: '12px', color: '#A8A4A0' }}>{t(g?.count)}</span>
                </span>
                <button
                  onClick={g?.addHere}
                  style={{
                    border: 'none',
                    background: 'none',
                    padding: '4px 0',
                    fontSize: '13px',
                    fontWeight: '700',
                    color: '#F2622E',
                    cursor: 'pointer',
                  }}
                >
                  + Add
                </button>
              </div>
              {g?.empty ? (
                <>
                  <button
                    onClick={g?.addHere}
                    style={{
                      height: '56px',
                      borderRadius: '14px',
                      border: '1.5px dashed #D6D2CD',
                      background: '#fff',
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#8A8784',
                      cursor: 'pointer',
                    }}
                  >
                    No items yet · add the first one
                  </button>
                </>
              ) : null}
              {each(g?.items, (it, i10) => (
                <Fragment key={i10}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 14px',
                      border: '1.5px solid #EEEBE7',
                      borderRadius: '14px',
                    }}
                  >
                    <div
                      style={{
                        flex: '1',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2px',
                        minWidth: '0',
                      }}
                    >
                      <span style={{ fontSize: '16px', fontWeight: '700' }}>{t(it?.n)}</span>
                      <span style={{ fontSize: '12.5px', color: '#8A8784' }}>
                        {'App '}
                        {t(it?.price)}
                        {' · wheez '}
                        {t(it?.wp)}
                      </span>
                      <span style={{ fontSize: '12.5px', fontWeight: '700', color: it?.sfg ?? '' }}>
                        {t(it?.status)}
                      </span>
                    </div>
                    <button
                      onClick={it?.toggle}
                      aria-label="Toggle availability"
                      style={{
                        width: '52px',
                        height: '32px',
                        borderRadius: '16px',
                        border: 'none',
                        background: it?.trackBg ?? '',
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
                          left: it?.knob ?? '',
                          width: '26px',
                          height: '26px',
                          borderRadius: '50%',
                          background: '#fff',
                          transition: 'left .2s',
                          boxShadow: '0 1px 3px rgba(0,0,0,.2)',
                        }}
                      ></span>
                    </button>
                  </div>
                </Fragment>
              ))}
            </div>
          </Fragment>
        ))}
        {$.groupsEmpty ? (
          <>
            <span style={{ padding: '30px', textAlign: 'center', color: '#8A8784' }}>
              No items match your search.
            </span>
          </>
        ) : null}
      </div>
    </div>
  );
}
