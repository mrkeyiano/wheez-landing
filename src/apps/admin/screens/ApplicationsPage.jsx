import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: page "applications"
export default function ApplicationsPage({ $ }) {
  return (
    <>
      <div style={{ display: 'flex', gap: '6px', marginBottom: '12px', flexWrap: 'wrap' }}>
        {each($.apTabs, (item62, i62) => (
          <Fragment key={i62}>
            <button
              onClick={item62?.onClick}
              style={{
                height: '32px',
                padding: '0 12px',
                borderRadius: '8px',
                border: '1px solid #E4E4E7',
                background: item62?.bg ?? '',
                color: item62?.fg ?? '',
                fontSize: '12.5px',
                fontWeight: '500',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              {t(item62?.label)}
              <span style={{ opacity: '.6' }}>{t(item62?.n)}</span>
            </button>
          </Fragment>
        ))}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '300px minmax(0,1fr)',
          gap: '12px',
          height: 'calc(100vh - 236px)',
          minHeight: '560px',
        }}
      >
        <div
          style={{
            background: '#fff',
            border: '1px solid #E7E7EA',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '14px',
              borderBottom: '1px solid #F1F1F3',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontWeight: '600' }}>From wheez.ng/sell</span>
            <span
              style={{
                fontSize: '12px',
                fontWeight: '600',
                background: '#F4F4F5',
                color: '#52525B',
                padding: '3px 9px',
                borderRadius: '999px',
              }}
            >
              {t($.apCount)}
            </span>
          </div>
          <div
            style={{
              flex: '1',
              overflow: 'auto',
              padding: '6px',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            {each($.apList, (r, i63) => (
              <Fragment key={i63}>
                <button
                  onClick={r?.onClick}
                  style={{
                    border: `1px solid ${r?.bd ?? ''}`,
                    background: r?.bgc ?? '',
                    borderRadius: '10px',
                    padding: '10px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                  className="scp2"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '6px' }}>
                    <span style={{ fontWeight: '600' }}>{t(r?.biz)}</span>
                    <span style={{ fontSize: '11.5px', color: '#71717A', whiteSpace: 'nowrap' }}>
                      {t(r?.ago)}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '12px',
                      color: '#52525B',
                    }}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={r?.catC}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={r?.catD}></path>
                    </svg>
                    {t(r?.sub)}
                  </div>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: '500',
                        padding: '2px 7px',
                        borderRadius: '999px',
                        background: r?.sBg ?? '',
                        color: r?.sFg ?? '',
                      }}
                    >
                      {t(r?.st)}
                    </span>
                    <span style={{ fontSize: '11.5px', color: '#71717A' }}>{t(r?.checks)}</span>
                  </div>
                </button>
              </Fragment>
            ))}
            {$.apNone ? (
              <>
                <div style={{ padding: '40px 16px', textAlign: 'center', color: '#71717A' }}>
                  Nothing here. New applications from the website land in To review.
                </div>
              </>
            ) : null}
          </div>
        </div>
        {$.apHas ? (
          <>
            <div
              style={{
                background: '#fff',
                border: '1px solid #E7E7EA',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                minWidth: '0',
              }}
            >
              <div
                style={{
                  padding: '16px 20px',
                  borderBottom: '1px solid #F1F1F3',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ flex: '1', minWidth: '200px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '17px', fontWeight: '600' }}>{t($.ap?.biz)}</span>
                    <span
                      style={{
                        fontSize: '11.5px',
                        fontWeight: '500',
                        padding: '3px 9px',
                        borderRadius: '999px',
                        background: $.ap?.sBg ?? '',
                        color: $.ap?.sFg ?? '',
                      }}
                    >
                      {t($.ap?.st)}
                    </span>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#71717A', marginTop: '3px' }}>{t($.ap?.sub)}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                  <span style={{ fontSize: '12px', color: '#52525B' }}>
                    {t($.ap?.done)}
                    {' of '}
                    {t($.ap?.total)}
                    {' checks · '}
                    {t($.ap?.reviewer)}
                  </span>
                  <span
                    style={{
                      width: '200px',
                      height: '6px',
                      borderRadius: '999px',
                      background: '#F1F1F3',
                      overflow: 'hidden',
                      display: 'block',
                    }}
                  >
                    <span
                      style={{
                        display: 'block',
                        height: '100%',
                        width: $.ap?.pct ?? '',
                        background: $.ap?.barC ?? '',
                        transition: 'width .3s',
                      }}
                    ></span>
                  </span>
                </div>
              </div>
              <div style={{ flex: '1', overflow: 'auto', padding: '16px 20px 24px', display: 'block' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {$.ap?.hasNote ? (
                    <>
                      <div
                        style={{
                          border: `1px solid ${$.ap?.noteBd ?? ''}`,
                          background: $.ap?.noteBg ?? '',
                          borderRadius: '10px',
                          padding: '12px 14px',
                          display: 'flex',
                          gap: '12px',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            flex: '1',
                            minWidth: '220px',
                          }}
                        >
                          <span style={{ fontWeight: '600', color: $.ap?.noteFg ?? '' }}>{t($.ap?.noteT)}</span>
                          <span style={{ fontSize: '12.5px', color: '#3F3F46', lineHeight: '1.5' }}>
                            {t($.ap?.note)}
                          </span>
                        </div>
                        {$.ap?.canSimReply ? (
                          <>
                            <button
                              onClick={$.ap?.simReply}
                              style={{
                                height: '32px',
                                padding: '0 12px',
                                border: '1px solid #E4E4E7',
                                borderRadius: '8px',
                                background: '#fff',
                                fontSize: '12px',
                                cursor: 'pointer',
                              }}
                            >
                              Demo: vendor uploads file
                            </button>
                          </>
                        ) : null}
                      </div>
                    </>
                  ) : null}
                  {$.ap?.isApproved ? (
                    <>
                      <div
                        style={{
                          border: '1px solid #BBE5C8',
                          background: '#F2FBF5',
                          borderRadius: '10px',
                          padding: '14px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '12px',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '8px',
                            flexWrap: 'wrap',
                          }}
                        >
                          <span style={{ fontWeight: '600', color: '#15803D' }}>Vendor app login sent</span>
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            {$.ap?.canSimLogin ? (
                              <>
                                <button
                                  onClick={$.ap?.simLogin}
                                  style={{
                                    height: '32px',
                                    padding: '0 12px',
                                    border: '1px solid #E4E4E7',
                                    borderRadius: '8px',
                                    background: '#fff',
                                    fontSize: '12px',
                                    cursor: 'pointer',
                                  }}
                                >
                                  Demo: vendor signs in
                                </button>
                              </>
                            ) : null}
                            <button
                              onClick={$.ap?.resend}
                              style={{
                                height: '32px',
                                padding: '0 12px',
                                border: '1px solid #E4E4E7',
                                borderRadius: '8px',
                                background: '#fff',
                                fontSize: '12px',
                                fontWeight: '500',
                                cursor: 'pointer',
                              }}
                            >
                              Resend login
                            </button>
                            <button
                              onClick={$.ap?.openStore}
                              style={{
                                height: '32px',
                                padding: '0 12px',
                                border: 'none',
                                borderRadius: '8px',
                                background: '#18181B',
                                color: '#fff',
                                fontSize: '12px',
                                fontWeight: '500',
                                cursor: 'pointer',
                              }}
                            >
                              Open store
                            </button>
                          </div>
                        </div>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))',
                            gap: '10px',
                          }}
                        >
                          {each($.ap?.login, (l, i64) => (
                            <Fragment key={i64}>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                <span style={{ fontSize: '11.5px', color: '#71717A' }}>{t(l?.k)}</span>
                                <span style={{ fontWeight: '500' }}>{t(l?.v)}</span>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                        <span style={{ fontSize: '12px', color: '#52525B', lineHeight: '1.5' }}>
                          They open the wheez vendor app, enter this phone number, then the one-time code we text
                          them. No password.
                        </span>
                      </div>
                    </>
                  ) : null}
                  <div style={{ border: '1px solid #E7E7EA', borderRadius: '10px', overflow: 'hidden' }}>
                    <div
                      style={{
                        padding: '12px 14px',
                        borderBottom: '1px solid #F1F1F3',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '8px',
                        flexWrap: 'wrap',
                        background: '#FAFAFA',
                      }}
                    >
                      <span style={{ fontWeight: '600' }}>Verification checklist</span>
                      <span style={{ fontSize: '12px', color: '#71717A' }}>
                        Open each file, compare it with the application, then tick it
                      </span>
                    </div>
                    {each($.ap?.checks, (c, i65) => (
                      <Fragment key={i65}>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'minmax(0,1fr) auto auto',
                            gap: '14px',
                            alignItems: 'center',
                            padding: '12px 14px',
                            borderBottom: '1px solid #F4F4F5',
                          }}
                        >
                          <div style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                              <span style={{ fontWeight: '500' }}>{t(c?.name)}</span>
                              <span style={{ fontSize: '11px', color: c?.reqC ?? '' }}>{t(c?.req)}</span>
                            </div>
                            <span style={{ fontSize: '12px', color: '#52525B' }}>{t(c?.no)}</span>
                            {c?.hasSub ? (
                              <>
                                <span style={{ fontSize: '12px', color: c?.subC ?? '' }}>{t(c?.sub)}</span>
                              </>
                            ) : null}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center' }}>
                            {c?.hasFile ? (
                              <>
                                <button
                                  onClick={c?.view}
                                  style={{
                                    height: '30px',
                                    padding: '0 10px',
                                    border: '1px solid #E4E4E7',
                                    borderRadius: '8px',
                                    background: '#fff',
                                    fontSize: '12px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    maxWidth: '190px',
                                  }}
                                  className="scp2"
                                >
                                  <svg
                                    width="13"
                                    height="13"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#71717A"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path d="M6 3h8l4 4v14H6zM14 3v4h4"></path>
                                  </svg>
                                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {t(c?.file)}
                                  </span>
                                </button>
                              </>
                            ) : null}
                            {c?.missing ? (
                              <>
                                <span style={{ fontSize: '12px', fontWeight: '500', color: '#B91C1C' }}>
                                  File not uploaded
                                </span>
                              </>
                            ) : null}
                          </div>
                          <button
                            onClick={c?.onClick}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              border: 'none',
                              background: 'none',
                              cursor: 'pointer',
                              padding: '0',
                              fontSize: '12.5px',
                              minWidth: '96px',
                            }}
                          >
                            <span
                              style={{
                                width: '38px',
                                height: '22px',
                                borderRadius: '999px',
                                background: c?.track ?? '',
                                position: 'relative',
                                flex: 'none',
                                transition: 'background .2s',
                              }}
                            >
                              <span
                                style={{
                                  position: 'absolute',
                                  top: '3px',
                                  left: `${c?.knob ?? ''}px`,
                                  width: '16px',
                                  height: '16px',
                                  borderRadius: '50%',
                                  background: '#fff',
                                  transition: 'left .2s',
                                }}
                              ></span>
                            </span>
                            {t(c?.okT)}
                          </button>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
                      gap: '12px',
                    }}
                  >
                    {each($.ap?.secs, (sec, i66) => (
                      <Fragment key={i66}>
                        <div style={{ border: '1px solid #E7E7EA', borderRadius: '10px', padding: '12px 14px' }}>
                          <div style={{ fontWeight: '600', marginBottom: '4px' }}>{t(sec?.t)}</div>
                          {each(sec?.rows, (r, i67) => (
                            <Fragment key={i67}>
                              <div
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  gap: '12px',
                                  padding: '7px 0',
                                  borderBottom: '1px solid #F4F4F5',
                                  fontSize: '12.5px',
                                }}
                              >
                                <span style={{ color: '#71717A', flex: 'none' }}>{t(r?.k)}</span>
                                <span style={{ fontWeight: '500', textAlign: 'right' }}>{t(r?.v)}</span>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <div style={{ border: '1px solid #E7E7EA', borderRadius: '10px', padding: '12px 14px' }}>
                    <div style={{ fontWeight: '600', marginBottom: '4px' }}>Activity</div>
                    {each($.ap?.log, (l, i68) => (
                      <Fragment key={i68}>
                        <div
                          style={{
                            display: 'flex',
                            gap: '12px',
                            fontSize: '12.5px',
                            padding: '6px 0',
                            borderBottom: '1px solid #F4F4F5',
                          }}
                        >
                          <span style={{ color: '#71717A', width: '130px', flex: 'none' }}>{t(l?.t)}</span>
                          <span>{t(l?.text)}</span>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
              {$.ap?.canAct ? (
                <>
                  <div
                    style={{
                      padding: '12px 20px',
                      borderTop: '1px solid #F1F1F3',
                      display: 'flex',
                      gap: '8px',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                    }}
                  >
                    <button
                      onClick={$.ap?.approve}
                      style={{
                        height: '40px',
                        padding: '0 18px',
                        border: 'none',
                        borderRadius: '10px',
                        background: $.ap?.apBg ?? '',
                        color: '#fff',
                        fontWeight: '500',
                        cursor: 'pointer',
                      }}
                    >
                      Approve &amp; send login
                    </button>
                    <span style={{ fontSize: '12px', color: '#71717A', flex: '1', minWidth: '140px' }}>
                      {t($.ap?.apHint)}
                    </span>
                    <button
                      onClick={$.ap?.info}
                      style={{
                        height: '40px',
                        padding: '0 14px',
                        border: '1px solid #E4E4E7',
                        borderRadius: '10px',
                        background: '#fff',
                        fontWeight: '500',
                        cursor: 'pointer',
                      }}
                    >
                      Request more info
                    </button>
                    <button
                      onClick={$.ap?.reject}
                      style={{
                        height: '40px',
                        padding: '0 14px',
                        border: '1px solid #F8CACA',
                        borderRadius: '10px',
                        background: '#fff',
                        color: '#B91C1C',
                        fontWeight: '500',
                        cursor: 'pointer',
                      }}
                    >
                      Reject
                    </button>
                  </div>
                </>
              ) : null}
            </div>
          </>
        ) : null}
      </div>
    </>
  );
}
