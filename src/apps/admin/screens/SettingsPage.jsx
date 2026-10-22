import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "settings"
export default function SettingsPage({ $ }) {
  return (
    <>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '200px minmax(0,1fr)',
          gap: '16px',
          alignItems: 'start',
          marginBottom: '16px',
        }}
      >
        <div
          style={{
            background: '#fff',
            border: '1px solid #E7E7EA',
            borderRadius: '12px',
            padding: '6px',
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
          }}
        >
          {each($.setTabs, (item29, i29) => (
            <Fragment key={i29}>
              <button
                onClick={item29?.onClick}
                style={{
                  height: '36px',
                  textAlign: 'left',
                  padding: '0 12px',
                  border: 'none',
                  borderRadius: '8px',
                  background: item29?.bg ?? '',
                  color: item29?.fg ?? '',
                  fontWeight: item29?.w ?? '',
                  cursor: 'pointer',
                  fontSize: '13px',
                }}
              >
                {t(item29?.label)}
              </button>
            </Fragment>
          ))}
        </div>
        <div
          style={{
            background: '#fff',
            border: '1px solid #E7E7EA',
            borderRadius: '12px',
            padding: '6px 20px 20px',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {$.st_Pricing ? (
            <>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Default discount</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    How the customer price is calculated from the platform price
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <div
                    style={{ display: 'flex', background: '#F4F4F5', borderRadius: '8px', padding: '3px' }}
                  >
                    <button
                      onClick={$.set?.setPct}
                      style={{
                        height: '30px',
                        padding: '0 12px',
                        border: 'none',
                        borderRadius: '6px',
                        background: $.set?.pctBg ?? '',
                        cursor: 'pointer',
                        fontSize: '12.5px',
                      }}
                    >
                      Percent
                    </button>
                    <button
                      onClick={$.set?.setFixed}
                      style={{
                        height: '30px',
                        padding: '0 12px',
                        border: 'none',
                        borderRadius: '6px',
                        background: $.set?.fixBg ?? '',
                        cursor: 'pointer',
                        fontSize: '12.5px',
                      }}
                    >
                      Fixed
                    </button>
                  </div>
                  {$.set?.isPct ? (
                    <>
                      <input
                        type="range"
                        min="5"
                        max="30"
                        value={$.set?.discount ?? ''}
                        onChange={$.set?.onDiscount}
                        style={{ accentColor: '#F2622E', width: '160px' }}
                      />
                      <span style={{ width: '44px', fontWeight: '600' }}>{t($.set?.discount)}%</span>
                    </>
                  ) : null}
                  {$.set?.isFixed ? (
                    <>
                      <span>₦</span>
                      <input
                        value={$.set?.fixed ?? ''}
                        onChange={$.set?.onFixed}
                        style={{
                          width: '90px',
                          height: '34px',
                          border: '1px solid #E4E4E7',
                          borderRadius: '8px',
                          padding: '0 10px',
                          outline: 'none',
                        }}
                      />
                    </>
                  ) : null}
                </div>
              </div>
              <div
                style={{
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Per-platform discount</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    Overrides the default for carts from each source
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {each($.set?.platDisc, (p, i30) => (
                    <Fragment key={i30}>
                      <label
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          border: '1px solid #E4E4E7',
                          borderRadius: '10px',
                          padding: '6px 10px',
                        }}
                      >
                        {t(p?.label)}
                        <input
                          value={p?.v ?? ''}
                          onChange={p?.onChange}
                          style={{
                            width: '40px',
                            height: '28px',
                            border: '1px solid #E4E4E7',
                            borderRadius: '6px',
                            textAlign: 'center',
                            outline: 'none',
                          }}
                        />
                        %
                      </label>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div
                style={{
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Per-category cap</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    The discount never goes above this for the category
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {each($.set?.catDisc, (p, i31) => (
                    <Fragment key={i31}>
                      <label
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          border: '1px solid #E4E4E7',
                          borderRadius: '10px',
                          padding: '6px 10px',
                        }}
                      >
                        {t(p?.label)}
                        <input
                          value={p?.v ?? ''}
                          onChange={p?.onChange}
                          style={{
                            width: '40px',
                            height: '28px',
                            border: '1px solid #E4E4E7',
                            borderRadius: '6px',
                            textAlign: 'center',
                            outline: 'none',
                          }}
                        />
                        %
                      </label>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Service fee</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>Added to every order</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  ₦
                  <input
                    value={$.set?.serviceFee ?? ''}
                    onChange={$.set?.onService}
                    style={{
                      width: '90px',
                      height: '34px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Delivery fee rule</div>
                </div>
                <select
                  value={$.set?.deliveryRule ?? ''}
                  onChange={$.set?.onDelivery}
                  style={{
                    height: '36px',
                    border: '1px solid #E4E4E7',
                    borderRadius: '8px',
                    padding: '0 10px',
                    background: '#fff',
                  }}
                >
                  <option value="pass">Pass through platform delivery fee</option>
                  <option value="flat">Flat ₦900</option>
                  <option value="free">Free over ₦15,000</option>
                </select>
              </div>
            </>
          ) : null}
          {$.st_Cartreview ? (
            <>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Auto-approve above confidence</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    Screenshots read with at least this confidence skip human review
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={$.set?.autoApprove ?? ''}
                    onChange={$.set?.onAuto}
                    style={{ accentColor: '#F2622E', width: '180px' }}
                  />
                  <span style={{ width: '44px', fontWeight: '600' }}>{t($.set?.autoApprove)}%</span>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Always review pharmacy carts</div>
                </div>
                <button
                  onClick={$.set?.alwaysPharm?.onClick}
                  style={{
                    width: '40px',
                    height: '24px',
                    border: 'none',
                    borderRadius: '999px',
                    background: $.set?.alwaysPharm?.track ?? '',
                    position: 'relative',
                    cursor: 'pointer',
                    flex: 'none',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '3px',
                      left: `${$.set?.alwaysPharm?.knob ?? ''}px`,
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      background: '#fff',
                      transition: 'left .2s',
                    }}
                  ></span>
                </button>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Always review carts above</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  ₦
                  <input
                    value={$.set?.alwaysAbove ?? ''}
                    onChange={$.set?.onAbove}
                    style={{
                      width: '100px',
                      height: '34px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Alert after waiting</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    Carts waiting longer show in Needs attention
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <input
                    value={$.set?.reviewAlert ?? ''}
                    onChange={$.set?.onAlert}
                    style={{
                      width: '60px',
                      height: '34px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      outline: 'none',
                    }}
                  />
                  min
                </div>
              </div>
            </>
          ) : null}
          {$.st_Pharmacy ? (
            <>
              <div
                style={{
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <div style={{ fontWeight: '600' }}>Prescription-required items</div>
                <textarea
                  value={$.set?.rxList ?? ''}
                  onChange={$.set?.onRx}
                  rows="3"
                  style={{
                    border: '1px solid #E4E4E7',
                    borderRadius: '8px',
                    padding: '10px',
                    fontSize: '13px',
                    outline: 'none',
                    resize: 'vertical',
                  }}
                ></textarea>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div style={{ fontWeight: '600' }}>Verification rule</div>
                <select
                  value={$.set?.rxRule ?? ''}
                  onChange={$.set?.onRxRule}
                  style={{
                    height: '36px',
                    border: '1px solid #E4E4E7',
                    borderRadius: '8px',
                    padding: '0 10px',
                    background: '#fff',
                  }}
                >
                  <option value="photo">Photo of a valid prescription</option>
                  <option value="call">Photo + pharmacist call</option>
                </select>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Require pharmacist reviewer</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    Only Pharmacist reviewers can verify prescriptions
                  </div>
                </div>
                <button
                  onClick={$.set?.pharmRev?.onClick}
                  style={{
                    width: '40px',
                    height: '24px',
                    border: 'none',
                    borderRadius: '999px',
                    background: $.set?.pharmRev?.track ?? '',
                    position: 'relative',
                    cursor: 'pointer',
                    flex: 'none',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '3px',
                      left: `${$.set?.pharmRev?.knob ?? ''}px`,
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      background: '#fff',
                      transition: 'left .2s',
                    }}
                  ></span>
                </button>
              </div>
            </>
          ) : null}
          {$.st_Dispatch ? (
            <>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Distance vs price</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    {'Distance '}
                    {t($.set?.wDist)}
                    {' · Price '}
                    {t($.set?.wPrice)}
                  </div>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={$.set?.weight ?? ''}
                  onChange={$.set?.onWeight}
                  style={{ accentColor: '#F2622E', width: '220px' }}
                />
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div style={{ fontWeight: '600' }}>Max search radius</div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={$.set?.radius ?? ''}
                    onChange={$.set?.onRadius}
                    style={{ accentColor: '#F2622E', width: '180px' }}
                  />
                  <span style={{ fontWeight: '600', width: '44px' }}>
                    {t($.set?.radius)}
                    {' km'}
                  </span>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div style={{ fontWeight: '600' }}>Retry if no rider after</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <input
                    value={$.set?.retry ?? ''}
                    onChange={$.set?.onRetry}
                    style={{
                      width: '60px',
                      height: '34px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      outline: 'none',
                    }}
                  />
                  sec
                </div>
              </div>
              <div
                style={{
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <div style={{ fontWeight: '600' }}>Partner fallback order</div>
                {each($.set?.fallback, (f, i32) => (
                  <Fragment key={i32}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        border: '1px solid #E4E4E7',
                        borderRadius: '10px',
                        padding: '8px 12px',
                        maxWidth: '320px',
                      }}
                    >
                      <span style={{ color: '#A1A1AA', width: '16px' }}>{t(f?.n)}</span>
                      <span style={{ flex: '1', fontWeight: '500' }}>{t(f?.name)}</span>
                      <button
                        onClick={f?.up}
                        style={{
                          border: 'none',
                          background: 'none',
                          cursor: 'pointer',
                          opacity: f?.upOp ?? '',
                        }}
                      >
                        ↑
                      </button>
                      <button
                        onClick={f?.down}
                        style={{
                          border: 'none',
                          background: 'none',
                          cursor: 'pointer',
                          opacity: f?.downOp ?? '',
                        }}
                      >
                        ↓
                      </button>
                    </div>
                  </Fragment>
                ))}
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Car or van for large orders</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    Grocery orders above ₦{t($.set?.largeAbove)}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <input
                    value={$.set?.largeAbove ?? ''}
                    onChange={$.set?.onLarge}
                    style={{
                      width: '90px',
                      height: '34px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      outline: 'none',
                    }}
                  />
                  <button
                    onClick={$.set?.largeCar?.onClick}
                    style={{
                      width: '40px',
                      height: '24px',
                      border: 'none',
                      borderRadius: '999px',
                      background: $.set?.largeCar?.track ?? '',
                      position: 'relative',
                      cursor: 'pointer',
                      flex: 'none',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        top: '3px',
                        left: `${$.set?.largeCar?.knob ?? ''}px`,
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        background: '#fff',
                        transition: 'left .2s',
                      }}
                    ></span>
                  </button>
                </div>
              </div>
            </>
          ) : null}
          {$.st_Storerules ? (
            <>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Accept window</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    If the store doesn't accept in time, the order is auto-declined and the customer refunded
                    via Nova Pay
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <input
                    value={$.set?.autoDecline ?? ''}
                    onChange={$.set?.onDecline}
                    style={{
                      width: '60px',
                      height: '34px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      outline: 'none',
                    }}
                  />
                  sec
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Auto-pause after missed orders</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    The store stops receiving orders until it reopens from the store app
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <input
                    value={$.set?.autoPause ?? ''}
                    onChange={$.set?.onAutoPause}
                    style={{
                      width: '60px',
                      height: '34px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      outline: 'none',
                    }}
                  />
                  in a row
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Busy mode adds</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    Extra prep time quoted to customers while a store is set to Busy
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <input
                    value={$.set?.busyExtra ?? ''}
                    onChange={$.set?.onBusy}
                    style={{
                      width: '60px',
                      height: '34px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      outline: 'none',
                    }}
                  />
                  min
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Item issue reply window</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    Time the customer has to pick a replacement, top up or remove. After that, their checkout
                    choice is applied.
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <input
                    value={$.set?.issueWindow ?? ''}
                    onChange={$.set?.onIssueWin}
                    style={{
                      width: '60px',
                      height: '34px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      outline: 'none',
                    }}
                  />
                  min
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Refund disputes</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    Stores can dispute a missing-item refund within this window
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <input
                    value={$.set?.disputeWindow ?? ''}
                    onChange={$.set?.onDisputeWin}
                    style={{
                      width: '60px',
                      height: '34px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      outline: 'none',
                    }}
                  />
                  hours
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Store commission</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    Deducted from each order before the Nova Pay payout
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <input
                    value={$.set?.commission ?? ''}
                    onChange={$.set?.onCommission}
                    style={{
                      width: '70px',
                      height: '34px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      outline: 'none',
                    }}
                  />
                  %
                </div>
              </div>
              <div style={{ padding: '16px 0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ fontWeight: '600' }}>Allow partial fulfilment</div>
                {each($.set?.partial, (p, i33) => (
                  <Fragment key={i33}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        maxWidth: '320px',
                      }}
                    >
                      <span>{t(p?.label)}</span>
                      <button
                        onClick={p?.onClick}
                        style={{
                          width: '40px',
                          height: '24px',
                          border: 'none',
                          borderRadius: '999px',
                          background: p?.track ?? '',
                          position: 'relative',
                          cursor: 'pointer',
                          flex: 'none',
                        }}
                      >
                        <span
                          style={{
                            position: 'absolute',
                            top: '3px',
                            left: `${p?.knob ?? ''}px`,
                            width: '18px',
                            height: '18px',
                            borderRadius: '50%',
                            background: '#fff',
                            transition: 'left .2s',
                          }}
                        ></span>
                      </button>
                    </div>
                  </Fragment>
                ))}
              </div>
            </>
          ) : null}
          {$.st_Team ? (
            <>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '16px 0 8px',
                }}
              >
                <span style={{ fontWeight: '600' }}>Team</span>
                <button
                  onClick={$.set?.invite}
                  style={{
                    height: '34px',
                    padding: '0 12px',
                    border: 'none',
                    borderRadius: '8px',
                    background: '#F2622E',
                    color: '#fff',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  Invite member
                </button>
              </div>
              {each($.set?.team, (m, i34) => (
                <Fragment key={i34}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr) 190px 70px',
                      gap: '10px',
                      alignItems: 'center',
                      padding: '10px 0',
                      borderTop: '1px solid #F1F1F3',
                    }}
                  >
                    <span style={{ fontWeight: '500' }}>{t(m?.name)}</span>
                    <span style={{ color: '#71717A' }}>{t(m?.email)}</span>
                    <select
                      value={m?.role ?? ''}
                      onChange={m?.onRole}
                      style={{
                        height: '34px',
                        border: '1px solid #E4E4E7',
                        borderRadius: '8px',
                        padding: '0 8px',
                        background: '#fff',
                      }}
                    >
                      <option>Admin</option>
                      <option>Reviewer</option>
                      <option>Pharmacist reviewer</option>
                      <option>Support</option>
                    </select>
                    <button
                      onClick={m?.remove}
                      style={{
                        border: 'none',
                        background: 'none',
                        color: '#B91C1C',
                        cursor: 'pointer',
                        fontSize: '12.5px',
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </Fragment>
              ))}
            </>
          ) : null}
          {$.st_Integrations ? (
            <>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid #F1F1F3',
                }}
              >
                <div>
                  <div style={{ fontWeight: '600' }}>Payment provider</div>
                  <div style={{ fontSize: '12px', color: '#71717A' }}>
                    Handles every customer payment and refund
                  </div>
                </div>
                <select
                  value={$.set?.provider ?? ''}
                  onChange={$.set?.onProvider}
                  style={{
                    height: '36px',
                    border: '1px solid #E4E4E7',
                    borderRadius: '8px',
                    padding: '0 10px',
                    background: '#fff',
                    minWidth: '240px',
                  }}
                >
                  <option value="novapay">Nova Pay</option>
                  <option value="paystack" disabled={true}>
                    Paystack · Not configured
                  </option>
                  <option value="flutterwave" disabled={true}>
                    Flutterwave · Not configured
                  </option>
                  <option value="monnify" disabled={true}>
                    Monnify · Not configured
                  </option>
                </select>
              </div>
              <div
                style={{
                  marginTop: '16px',
                  border: '1.5px solid #F2622E',
                  borderRadius: '12px',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    role="img"
                    aria-label="Nova Pay"
                    style={{
                      width: '72px',
                      height: '44px',
                      borderRadius: '10px',
                      background: '#F5F6F8 url(/assets/nova.png) center/86% auto no-repeat',
                      border: '1px solid #ECEEF2',
                    }}
                  ></div>
                  <div style={{ flex: '1' }}>
                    <div style={{ fontWeight: '600', fontSize: '15px' }}>Nova Pay</div>
                    <div style={{ fontSize: '12px', color: '#71717A' }}>
                      Virtual accounts, transfers, refunds
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '600',
                      padding: '3px 9px',
                      borderRadius: '999px',
                      background: '#FDEBE3',
                      color: '#C2410C',
                    }}
                  >
                    Active provider
                  </span>
                  <span
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '600',
                      padding: '3px 9px',
                      borderRadius: '999px',
                      background: '#E7F6EC',
                      color: '#15803D',
                    }}
                  >
                    Connected
                  </span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))',
                    gap: '12px',
                  }}
                >
                  <div style={{ background: '#FAFAFA', borderRadius: '10px', padding: '10px 12px' }}>
                    <div style={{ fontSize: '11.5px', color: '#71717A' }}>Webhook health</div>
                    <div style={{ fontWeight: '600' }}>99.98% · 182 ms</div>
                  </div>
                  <div style={{ background: '#FAFAFA', borderRadius: '10px', padding: '10px 12px' }}>
                    <div style={{ fontSize: '11.5px', color: '#71717A' }}>Last event</div>
                    <div style={{ fontWeight: '600' }}>{t($.set?.lastEvent)}</div>
                    <div style={{ fontSize: '11px', color: '#71717A' }}>{t($.set?.lastEventName)}</div>
                  </div>
                  <div style={{ background: '#FAFAFA', borderRadius: '10px', padding: '10px 12px' }}>
                    <div style={{ fontSize: '11.5px', color: '#71717A' }}>Settlement account</div>
                    <div style={{ fontWeight: '600' }}>Wheez Technologies Ltd</div>
                    <div style={{ fontSize: '11px', color: '#71717A' }}>Nova Pay MFB · 012 345 6789</div>
                  </div>
                  <div style={{ background: '#FAFAFA', borderRadius: '10px', padding: '10px 12px' }}>
                    <div style={{ fontSize: '11.5px', color: '#71717A' }}>Live API key</div>
                    <div style={{ fontWeight: '600' }}>nvp_live_••••3f9a</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={$.set?.testHook}
                    style={{
                      height: '34px',
                      padding: '0 12px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      background: '#fff',
                      cursor: 'pointer',
                      fontWeight: '500',
                    }}
                  >
                    Test webhook
                  </button>
                  <button
                    onClick={$.set?.rotate}
                    style={{
                      height: '34px',
                      padding: '0 12px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      background: '#fff',
                      cursor: 'pointer',
                      fontWeight: '500',
                    }}
                  >
                    Rotate keys
                  </button>
                </div>
              </div>
              <div style={{ fontWeight: '600', margin: '20px 0 0' }}>Other integrations</div>
            </>
          ) : null}
          {$.dirty ? (
            <>
              <div
                style={{
                  position: 'sticky',
                  bottom: '0',
                  marginTop: '16px',
                  background: '#18181B',
                  color: '#fff',
                  borderRadius: '12px',
                  padding: '10px 12px 10px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  animation: 'adFade .2s',
                }}
              >
                <span style={{ flex: '1' }}>You have unsaved changes</span>
                <button
                  onClick={$.discard}
                  style={{
                    height: '34px',
                    padding: '0 12px',
                    border: '1px solid #3F3F46',
                    borderRadius: '8px',
                    background: 'transparent',
                    color: '#fff',
                    cursor: 'pointer',
                  }}
                >
                  Discard
                </button>
                <button
                  onClick={$.saveSettings}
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
                  Save
                </button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}
