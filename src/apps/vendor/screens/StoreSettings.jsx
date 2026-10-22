import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Store settings
export default function StoreSettings({ $ }) {
  return (
    <div
      data-screen-label="Store settings"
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
        <span style={{ fontSize: '18px', fontWeight: '800' }}>Store settings</span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '0 18px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.05em', color: '#8A8784' }}>
            STORE PROFILE
          </span>
          <button
            onClick={$.editProfile}
            style={{
              border: 'none',
              background: '#F7F6F3',
              borderRadius: '16px',
              padding: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <span
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: '#FFC83D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '800',
                flex: 'none',
              }}
            >
              {t($.homeStore?.initials)}
            </span>
            <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{ fontSize: '16px', fontWeight: '700' }}>{t($.homeStore?.name)}</span>
              <span style={{ fontSize: '13px', color: '#8A8784' }}>{t($.homeStore?.address)}</span>
            </span>
            <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#F2622E' }}>Edit</span>
          </button>
          <span style={{ fontSize: '13.5px', fontWeight: '600' }}>Pickup instructions for riders</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              value={$.pickup ?? ''}
              onChange={$.onPickup}
              style={{
                flex: '1',
                minWidth: '0',
                height: '48px',
                borderRadius: '12px',
                border: '1.5px solid #E6E3DF',
                padding: '0 14px',
                fontSize: '14.5px',
                outline: 'none',
              }}
            />
            <button
              onClick={$.savePickup}
              style={{
                height: '48px',
                padding: '0 16px',
                border: 'none',
                borderRadius: '12px',
                background: '#1E1E1E',
                color: '#fff',
                fontSize: '14px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              Save
            </button>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.05em', color: '#8A8784' }}>
            OPENING HOURS
          </span>
          {each($.hours, (h, i36) => (
            <Fragment key={i36}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '8px 0',
                  borderBottom: '1px solid #F1EFEC',
                }}
              >
                <span style={{ width: '44px', fontSize: '15px', fontWeight: '700' }}>{t(h?.d)}</span>
                <span style={{ flex: '1', fontSize: '14.5px', color: '#5C5955' }}>{t(h?.time)}</span>
                <button
                  onClick={h?.toggle}
                  style={{
                    width: '48px',
                    height: '28px',
                    borderRadius: '14px',
                    border: 'none',
                    background: h?.trackBg ?? '',
                    position: 'relative',
                    cursor: 'pointer',
                    flex: 'none',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '3px',
                      left: h?.knob ?? '',
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      background: '#fff',
                      transition: 'left .2s',
                    }}
                  ></span>
                </button>
              </div>
            </Fragment>
          ))}
          <button
            onClick={$.addHoliday}
            style={{
              alignSelf: 'flex-start',
              border: 'none',
              background: 'none',
              padding: '6px 0',
              fontSize: '14px',
              fontWeight: '700',
              color: '#F2622E',
              cursor: 'pointer',
            }}
          >
            + Add holiday closure
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.05em', color: '#8A8784' }}>
            ORDERS
          </span>
          <span style={{ fontSize: '14.5px', fontWeight: '600' }}>Default prep time</span>
          <div style={{ display: 'flex', gap: '6px' }}>
            {each($.defPrepChips, (p, i37) => (
              <Fragment key={i37}>
                <button
                  onClick={p?.pick}
                  style={{
                    flex: '1',
                    height: '44px',
                    borderRadius: '12px',
                    border: `1.5px solid ${p?.bd ?? ''}`,
                    background: p?.bg ?? '',
                    color: p?.fg ?? '',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  {t(p?.label)}
                </button>
              </Fragment>
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: '#F7F6F3',
              borderRadius: '14px',
              padding: '12px 14px',
            }}
          >
            <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{ fontSize: '15px', fontWeight: '700' }}>Auto-accept</span>
              <span style={{ fontSize: '12.5px', color: '#8A8784', lineHeight: '1.4' }}>
                Only when every item is in your saved items and available
              </span>
            </span>
            <button
              onClick={$.toggleAuto}
              style={{
                width: '52px',
                height: '32px',
                borderRadius: '16px',
                border: 'none',
                background: $.autoT?.trackBg ?? '',
                position: 'relative',
                cursor: 'pointer',
                flex: 'none',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: '3px',
                  left: $.autoT?.knob ?? '',
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: '#fff',
                  transition: 'left .2s',
                }}
              ></span>
            </button>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.05em', color: '#8A8784' }}>
            NOTIFICATIONS
          </span>
          {each($.notifRows, (n, i38) => (
            <Fragment key={i38}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 0' }}>
                <span style={{ flex: '1', fontSize: '15px', fontWeight: '600' }}>{t(n?.label)}</span>
                <button
                  onClick={n?.toggle}
                  style={{
                    width: '48px',
                    height: '28px',
                    borderRadius: '14px',
                    border: 'none',
                    background: n?.trackBg ?? '',
                    position: 'relative',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '3px',
                      left: n?.knob ?? '',
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      background: '#fff',
                      transition: 'left .2s',
                    }}
                  ></span>
                </button>
              </div>
            </Fragment>
          ))}
          <span style={{ fontSize: '14px', fontWeight: '600' }}>Alert tone</span>
          <div style={{ display: 'flex', gap: '6px' }}>
            {each($.tones, (item39, i39) => (
              <Fragment key={i39}>
                <button
                  onClick={item39?.pick}
                  style={{
                    height: '40px',
                    padding: '0 14px',
                    borderRadius: '999px',
                    border: 'none',
                    background: item39?.bg ?? '',
                    color: item39?.fg ?? '',
                    fontSize: '13.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  {t(item39?.label)}
                </button>
              </Fragment>
            ))}
          </div>
          <span style={{ fontSize: '14px', fontWeight: '600', marginTop: '6px' }}>
            Phone call fallback number
          </span>
          <input
            value={$.fallback ?? ''}
            onChange={$.onFallback}
            style={{
              height: '48px',
              borderRadius: '12px',
              border: '1.5px solid #E6E3DF',
              padding: '0 14px',
              fontSize: '15px',
              outline: 'none',
            }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.05em', color: '#8A8784' }}>
            {'STAFF & ROLES'}
          </span>
          {each($.staffRows, (p, i40) => (
            <Fragment key={i40}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 12px',
                  background: '#F7F6F3',
                  borderRadius: '12px',
                }}
              >
                <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '1px' }}>
                  <span style={{ fontSize: '15px', fontWeight: '700' }}>{t(p?.name)}</span>
                  <span style={{ fontSize: '12.5px', color: '#8A8784' }}>
                    {t(p?.role)}
                    {' · '}
                    {t(p?.phone)}
                  </span>
                </span>
                {p?.canRemove ? (
                  <>
                    <button
                      onClick={p?.remove}
                      style={{
                        height: '34px',
                        padding: '0 12px',
                        borderRadius: '999px',
                        border: '1.5px solid #F4C7BC',
                        background: '#fff',
                        color: '#D9452B',
                        fontSize: '12.5px',
                        fontWeight: '700',
                        cursor: 'pointer',
                      }}
                    >
                      Remove
                    </button>
                  </>
                ) : null}
              </div>
            </Fragment>
          ))}
          <div style={{ display: 'flex', gap: '6px' }}>
            {each($.roles, (r, i41) => (
              <Fragment key={i41}>
                <button
                  onClick={r?.pick}
                  style={{
                    height: '36px',
                    padding: '0 14px',
                    borderRadius: '999px',
                    border: 'none',
                    background: r?.bg ?? '',
                    color: r?.fg ?? '',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  {t(r?.label)}
                </button>
              </Fragment>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              value={$.newStaff ?? ''}
              onChange={$.onNewStaff}
              inputMode="numeric"
              placeholder="Staff phone number"
              style={{
                flex: '1',
                minWidth: '0',
                height: '48px',
                borderRadius: '12px',
                border: '1.5px solid #E6E3DF',
                padding: '0 14px',
                fontSize: '15px',
                outline: 'none',
              }}
            />
            <button
              onClick={$.addStaff}
              style={{
                height: '48px',
                padding: '0 16px',
                border: 'none',
                borderRadius: '12px',
                background: '#1E1E1E',
                color: '#fff',
                fontSize: '14px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              Invite
            </button>
          </div>
          <span style={{ fontSize: '12px', color: '#8A8784', lineHeight: '1.4' }}>
            Owner: everything · Manager: orders, items, reports · Staff: orders only
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.05em', color: '#8A8784' }}>
            DOCUMENTS
          </span>
          {each($.docs, (dc, i42) => (
            <Fragment key={i42}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 12px',
                  border: '1.5px solid #EEEBE7',
                  borderRadius: '12px',
                }}
              >
                <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '15px', fontWeight: '700' }}>{t(dc?.name)}</span>
                  <span
                    style={{
                      alignSelf: 'flex-start',
                      height: '22px',
                      padding: '0 8px',
                      borderRadius: '999px',
                      background: dc?.bg ?? '',
                      color: dc?.fg ?? '',
                      fontSize: '11.5px',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {t(dc?.status)}
                  </span>
                </span>
                <button
                  onClick={dc?.upload}
                  style={{
                    height: '36px',
                    padding: '0 12px',
                    borderRadius: '999px',
                    border: '1.5px solid #E6E3DF',
                    background: '#fff',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  Upload
                </button>
              </div>
            </Fragment>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '.05em', color: '#8A8784' }}>
            MORE
          </span>
          <button
            onClick={$.openBranch}
            style={{
              border: 'none',
              background: '#F7F6F3',
              borderRadius: '12px',
              padding: '14px',
              textAlign: 'left',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Switch branch
          </button>
          <button
            onClick={$.legal}
            style={{
              border: 'none',
              background: '#F7F6F3',
              borderRadius: '12px',
              padding: '14px',
              textAlign: 'left',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Vendor terms
          </button>
          <button
            onClick={$.legal}
            style={{
              border: 'none',
              background: '#F7F6F3',
              borderRadius: '12px',
              padding: '14px',
              textAlign: 'left',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Privacy policy
          </button>
        </div>
      </div>
    </div>
  );
}
