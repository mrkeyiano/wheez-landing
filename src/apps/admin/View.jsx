import { Fragment } from 'react';
import { t, each } from '../../runtime/template';
import OverviewPage from './screens/OverviewPage';
import LivePage from './screens/LivePage';
import ReviewPage from './screens/ReviewPage';
import ApplicationsPage from './screens/ApplicationsPage';
import DispatchPage from './screens/DispatchPage';
import SettingsPage from './screens/SettingsPage';
import BannersPage from './screens/BannersPage';
import NotificationsPage from './screens/NotificationsPage';
import OrderDrawer from './screens/OrderDrawer';

// Generated from the design template. Each screen lives in ./screens.
export default function View($) {
  return (
    <>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '232px minmax(0,1fr)',
          height: '100vh',
          minWidth: '1024px',
          background: '#F7F7F8',
        }}
      >
        <aside
          style={{
            background: '#fff',
            borderRight: '1px solid #E7E7EA',
            display: 'flex',
            flexDirection: 'column',
            padding: '18px 12px',
            gap: '2px',
            height: '100vh',
            boxSizing: 'border-box',
            overflow: 'auto',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '2px 8px 18px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                fontFamily: "'Nunito',sans-serif",
                fontWeight: '900',
                fontSize: '24px',
                lineHeight: '.8',
                letterSpacing: '-.035em',
                color: '#111',
              }}
            >
              <img
                src="/assets/wheez-w-red.png"
                alt="w"
                style={{ height: '19px', width: 'auto', marginBottom: '1px' }}
              />
              heez
            </div>
            <span
              style={{
                fontSize: '11px',
                fontWeight: '600',
                color: '#71717A',
                background: '#F4F4F5',
                padding: '3px 7px',
                borderRadius: '6px',
              }}
            >
              Admin
            </span>
          </div>
          {each($.nav, (n, i1) => (
            <Fragment key={i1}>
              <button
                onClick={n?.onClick}
                style={{
                  height: '38px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '0 10px',
                  border: 'none',
                  borderRadius: '8px',
                  background: n?.bg ?? '',
                  color: n?.fg ?? '',
                  fontSize: '13px',
                  fontWeight: n?.w ?? '',
                  cursor: 'pointer',
                  textAlign: 'left',
                  flex: 'none',
                }}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={n?.d}></path>
                </svg>
                <span style={{ flex: '1' }}>{t(n?.label)}</span>
                {n?.hasBadge ? (
                  <>
                    <span
                      style={{
                        minWidth: '20px',
                        height: '20px',
                        padding: '0 6px',
                        borderRadius: '999px',
                        background: n?.bBg ?? '',
                        color: n?.bFg ?? '',
                        fontSize: '11px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxSizing: 'border-box',
                      }}
                    >
                      {t(n?.badge)}
                    </span>
                  </>
                ) : null}
              </button>
            </Fragment>
          ))}
          <div
            style={{
              marginTop: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 8px 0',
              borderTop: '1px solid #F1F1F3',
            }}
          >
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: '#FFC83D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '600',
              }}
            >
              {t($.me?.initials)}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', minWidth: '0', flex: '1' }}>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {t($.me?.name)}
              </span>
              <span
                style={{
                  fontSize: '11.5px',
                  color: '#71717A',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {t($.me?.role)}
                {' · '}
                {t($.me?.email)}
              </span>
            </div>
            <button
              onClick={$.logout}
              title="Log out"
              aria-label="Log out"
              className="wz-ghost"
              style={{
                width: '30px',
                height: '30px',
                flex: 'none',
                border: 'none',
                borderRadius: '8px',
                background: 'none',
                color: '#71717A',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4"></path>
              </svg>
            </button>
          </div>
        </aside>
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: '0', height: '100vh' }}>
          <header
            style={{
              height: '64px',
              flex: 'none',
              background: '#fff',
              borderBottom: '1px solid #E7E7EA',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '0 24px',
              position: 'relative',
              zIndex: '20',
            }}
          >
            <div style={{ position: 'relative', flex: '1', maxWidth: '400px', minWidth: '200px' }}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#A1A1AA"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ position: 'absolute', left: '12px', top: '11px' }}
              >
                <circle cx="11" cy="11" r="7"></circle>
                <path d="m20 20-4-4"></path>
              </svg>
              <input
                value={$.q ?? ''}
                onChange={$.onQ}
                onFocus={$.qFocusOn}
                onBlur={$.qFocusOff}
                placeholder="Search order ID, customer, store, Nova Pay ref"
                style={{
                  width: '100%',
                  height: '38px',
                  border: '1px solid #E4E4E7',
                  borderRadius: '10px',
                  padding: '0 30px 0 36px',
                  fontSize: '13px',
                  outline: 'none',
                  boxSizing: 'border-box',
                  background: '#FAFAFA',
                }}
              />
              {$.hasQ ? (
                <>
                  <button
                    onClick={$.clearQ}
                    style={{
                      position: 'absolute',
                      right: '6px',
                      top: '7px',
                      width: '24px',
                      height: '24px',
                      border: 'none',
                      background: 'none',
                      cursor: 'pointer',
                      color: '#A1A1AA',
                    }}
                  >
                    ✕
                  </button>
                </>
              ) : null}
              {$.showResults ? (
                <>
                  <div
                    style={{
                      position: 'absolute',
                      left: '0',
                      right: '0',
                      top: '44px',
                      background: '#fff',
                      border: '1px solid #E7E7EA',
                      borderRadius: '12px',
                      boxShadow: '0 12px 32px rgba(0,0,0,.1)',
                      padding: '6px',
                      display: 'flex',
                      flexDirection: 'column',
                      animation: 'adFade .15s',
                    }}
                  >
                    {each($.results, (r, i2) => (
                      <Fragment key={i2}>
                        <button
                          onMouseDown={r?.go}
                          style={{
                            border: 'none',
                            background: 'none',
                            textAlign: 'left',
                            padding: '8px 10px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            display: 'flex',
                            gap: '10px',
                            alignItems: 'center',
                          }}
                          className="scp0"
                        >
                          <span style={{ fontSize: '11px', color: '#71717A', width: '62px', flex: 'none' }}>
                            {t(r?.kind)}
                          </span>
                          <span style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                            <span style={{ fontWeight: '500' }}>{t(r?.label)}</span>
                            <span style={{ fontSize: '12px', color: '#71717A' }}>{t(r?.sub)}</span>
                          </span>
                        </button>
                      </Fragment>
                    ))}
                    {$.noResults ? (
                      <>
                        <div style={{ padding: '12px', color: '#71717A' }}>
                          No matches. Filtering tables by “{t($.q)}”.
                        </div>
                      </>
                    ) : null}
                  </div>
                </>
              ) : null}
            </div>
            <div
              style={{
                display: 'flex',
                background: '#F4F4F5',
                borderRadius: '10px',
                padding: '3px',
                gap: '2px',
              }}
            >
              {each($.cats, (c, i3) => (
                <Fragment key={i3}>
                  <button
                    onClick={c?.onClick}
                    style={{
                      height: '32px',
                      padding: '0 12px',
                      border: 'none',
                      borderRadius: '8px',
                      background: c?.bg ?? '',
                      color: c?.fg ?? '',
                      boxShadow: c?.sh ?? '',
                      fontSize: '12.5px',
                      fontWeight: '500',
                      cursor: 'pointer',
                    }}
                  >
                    {t(c?.label)}
                  </button>
                </Fragment>
              ))}
            </div>
            <select
              value={$.range ?? ''}
              onChange={$.onRange}
              style={{
                height: '38px',
                border: '1px solid #E4E4E7',
                borderRadius: '10px',
                padding: '0 10px',
                fontSize: '13px',
                background: '#fff',
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </select>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ position: 'relative' }}>
                <button
                  onClick={$.toggleBell}
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    border: '1px solid #E4E4E7',
                    background: '#fff',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"></path>
                  </svg>
                  <span
                    style={{
                      position: 'absolute',
                      top: '-5px',
                      right: '-5px',
                      minWidth: '18px',
                      height: '18px',
                      borderRadius: '9px',
                      background: '#DC2626',
                      color: '#fff',
                      fontSize: '10.5px',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0 4px',
                      boxSizing: 'border-box',
                    }}
                  >
                    {t($.bellN)}
                  </span>
                </button>
                {$.bellOpen ? (
                  <>
                    <div
                      style={{
                        position: 'absolute',
                        right: '0',
                        top: '46px',
                        width: '360px',
                        background: '#fff',
                        border: '1px solid #E7E7EA',
                        borderRadius: '12px',
                        boxShadow: '0 12px 32px rgba(0,0,0,.12)',
                        padding: '8px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2px',
                        animation: 'adFade .15s',
                        zIndex: '30',
                      }}
                    >
                      <div style={{ padding: '6px 8px', fontWeight: '600' }}>Alerts today</div>
                      {each($.bellItems, (b, i4) => (
                        <Fragment key={i4}>
                          <button
                            onClick={b?.go}
                            style={{
                              border: 'none',
                              background: 'none',
                              textAlign: 'left',
                              padding: '8px',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              display: 'flex',
                              gap: '10px',
                            }}
                            className="scp0"
                          >
                            <span
                              style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                background: b?.dot ?? '',
                                marginTop: '5px',
                                flex: 'none',
                              }}
                            ></span>
                            <span style={{ flex: '1', fontSize: '12.5px', lineHeight: '1.4' }}>
                              {t(b?.text)}
                            </span>
                            <span style={{ fontSize: '11px', color: '#A1A1AA', flex: 'none' }}>
                              {t(b?.t)}
                            </span>
                          </button>
                        </Fragment>
                      ))}
                      <button
                        onClick={$.allNotifs}
                        style={{
                          border: 'none',
                          background: '#F4F4F5',
                          borderRadius: '8px',
                          height: '34px',
                          cursor: 'pointer',
                          fontWeight: '500',
                          marginTop: '4px',
                        }}
                      >
                        View notification log
                      </button>
                    </div>
                  </>
                ) : null}
              </div>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  height: '28px',
                  padding: '0 10px',
                  borderRadius: '999px',
                  background: '#E7F6EC',
                  color: '#15803D',
                  fontSize: '12px',
                  fontWeight: '600',
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: $.liveDot ?? '',
                    animation: 'adPulse 1.6s infinite',
                  }}
                ></span>
                {t($.liveLabel)}
              </span>
            </div>
          </header>
          {$.banner ? (
            <>
              <div
                style={{
                  flex: 'none',
                  background: '#FDECEC',
                  borderBottom: '1px solid #F8CACA',
                  color: '#991B1B',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 24px',
                  animation: 'adFade .2s',
                }}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M12 3 2.5 20h19z"></path>
                  <path d="M12 10v4.5M12 17.5v.01"></path>
                </svg>
                <span style={{ flex: '1' }}>
                  <b style={{ fontWeight: '600' }}>{t($.bannerText)}</b> {t($.bannerSub)}
                </span>
                <button
                  onClick={$.bannerGo}
                  style={{
                    height: '30px',
                    padding: '0 12px',
                    borderRadius: '8px',
                    border: '1px solid #F8CACA',
                    background: '#fff',
                    color: '#991B1B',
                    fontSize: '12.5px',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  View partners
                </button>
                <button
                  onClick={$.closeBanner}
                  style={{
                    width: '30px',
                    height: '30px',
                    border: 'none',
                    background: 'none',
                    color: '#991B1B',
                    cursor: 'pointer',
                    fontSize: '14px',
                  }}
                >
                  ✕
                </button>
              </div>
            </>
          ) : null}
          <main style={{ flex: '1', overflow: 'auto', padding: '24px 28px 80px', position: 'relative' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '16px',
                marginBottom: '18px',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ fontSize: '22px', fontWeight: '600', letterSpacing: '-.01em' }}>
                  {t($.pageTitle)}
                </div>
                <div style={{ fontSize: '13px', color: '#71717A', marginTop: '3px' }}>{t($.pageSub)}</div>
              </div>
            </div>
            {$.showKpis ? (
              <>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))',
                    gap: '12px',
                    marginBottom: '16px',
                  }}
                >
                  {each($.kpis, (k, i5) => (
                    <Fragment key={i5}>
                      <button
                        onClick={k?.onClick}
                        style={{
                          background: '#fff',
                          border: '1px solid #E7E7EA',
                          borderRadius: '12px',
                          padding: '16px',
                          textAlign: 'left',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px',
                        }}
                        className="scp1"
                      >
                        <span style={{ fontSize: '12.5px', color: '#71717A' }}>{t(k?.label)}</span>
                        <span style={{ fontSize: '22px', fontWeight: '600', letterSpacing: '-.01em' }}>
                          {t(k?.value)}
                        </span>
                        <span style={{ fontSize: '12px', color: k?.dColor ?? '' }}>{t(k?.delta)}</span>
                      </button>
                    </Fragment>
                  ))}
                </div>
              </>
            ) : null}
            {$.on?.overview ? <OverviewPage $={$} /> : null}
            {$.on?.live ? <LivePage $={$} /> : null}
            {$.on?.review ? <ReviewPage $={$} /> : null}
            {$.on?.applications ? <ApplicationsPage $={$} /> : null}
            {$.on?.dispatch ? <DispatchPage $={$} /> : null}
            {$.on?.orders ? (
              <>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  {each($.ordFilters, (m, i25) => (
                    <Fragment key={i25}>
                      <div style={{ position: 'relative' }}>
                        <button
                          onClick={m?.onClick}
                          style={{
                            height: '34px',
                            padding: '0 12px',
                            borderRadius: '999px',
                            border: `1px solid ${m?.bd ?? ''}`,
                            background: m?.bg ?? '',
                            color: m?.fg ?? '',
                            fontSize: '12.5px',
                            cursor: 'pointer',
                            display: 'flex',
                            gap: '6px',
                            alignItems: 'center',
                          }}
                        >
                          <span style={{ color: '#71717A' }}>{t(m?.label)}:</span>
                          <span style={{ fontWeight: '500' }}>{t(m?.value)}</span>
                          <span style={{ fontSize: '10px' }}>▾</span>
                        </button>
                        {m?.open ? (
                          <>
                            <div
                              style={{
                                position: 'absolute',
                                left: '0',
                                top: '40px',
                                zIndex: '30',
                                minWidth: '200px',
                                maxHeight: '300px',
                                overflow: 'auto',
                                background: '#fff',
                                border: '1px solid #E7E7EA',
                                borderRadius: '10px',
                                boxShadow: '0 12px 30px rgba(0,0,0,.1)',
                                padding: '4px',
                              }}
                            >
                              {each(m?.options, (op, i26) => (
                                <Fragment key={i26}>
                                  <button
                                    onClick={op?.onClick}
                                    style={{
                                      display: 'block',
                                      width: '100%',
                                      textAlign: 'left',
                                      border: 'none',
                                      background: op?.sel ?? '',
                                      padding: '8px 10px',
                                      borderRadius: '7px',
                                      cursor: 'pointer',
                                      fontSize: '12.5px',
                                    }}
                                    className="scp0"
                                  >
                                    {t(op?.l)}
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </>
                        ) : null}
                      </div>
                    </Fragment>
                  ))}
                </div>
              </>
            ) : null}
            {$.on?.stores ? (
              <>
                <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
                  {each($.storeTabs, (item27, i27) => (
                    <Fragment key={i27}>
                      <button
                        onClick={item27?.onClick}
                        style={{
                          height: '34px',
                          padding: '0 14px',
                          borderRadius: '999px',
                          border: '1px solid #E4E4E7',
                          background: item27?.bg ?? '',
                          color: item27?.fg ?? '',
                          fontSize: '12.5px',
                          fontWeight: '500',
                          cursor: 'pointer',
                        }}
                      >
                        {t(item27?.label)}
                      </button>
                    </Fragment>
                  ))}
                </div>
              </>
            ) : null}
            {$.on?.notifications ? (
              <>
                <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
                  {each($.notifChips, (item28, i28) => (
                    <Fragment key={i28}>
                      <button
                        onClick={item28?.onClick}
                        style={{
                          height: '34px',
                          padding: '0 14px',
                          borderRadius: '999px',
                          border: '1px solid #E4E4E7',
                          background: item28?.bg ?? '',
                          color: item28?.fg ?? '',
                          fontSize: '12.5px',
                          fontWeight: '500',
                          cursor: 'pointer',
                        }}
                      >
                        {t(item28?.label)}
                      </button>
                    </Fragment>
                  ))}
                </div>
              </>
            ) : null}
            {$.on?.settings ? <SettingsPage $={$} /> : null}
            {$.on?.banners ? <BannersPage $={$} /> : null}
            {$.showCards ? (
              <>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))',
                    gap: '12px',
                    marginBottom: '16px',
                  }}
                >
                  {each($.cards, (cd, i36) => (
                    <Fragment key={i36}>
                      <div
                        style={{
                          background: '#fff',
                          border: '1px solid #E7E7EA',
                          borderRadius: '12px',
                          padding: '16px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '14px',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div
                            style={{
                              width: '42px',
                              height: '42px',
                              borderRadius: '11px',
                              background: cd?.tileBg ?? '',
                              position: 'relative',
                              overflow: 'hidden',
                              flex: 'none',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#fff',
                              fontWeight: '700',
                              fontSize: '16px',
                            }}
                          >
                            {t(cd?.initials)}
                            {cd?.hasImg ? (
                              <>
                                <div
                                  style={{
                                    position: 'absolute',
                                    width: cd?.lw ?? '',
                                    left: cd?.ll ?? '',
                                    top: cd?.lt ?? '',
                                    aspectRatio: cd?.ar ?? '',
                                    backgroundImage: cd?.bgImg ?? '',
                                    backgroundSize: '100% 100%',
                                    clipPath: cd?.clip ?? '',
                                  }}
                                ></div>
                              </>
                            ) : null}
                          </div>
                          <div style={{ flex: '1', minWidth: '0' }}>
                            <div style={{ fontWeight: '600', fontSize: '14px' }}>{t(cd?.title)}</div>
                            <div style={{ fontSize: '12px', color: '#71717A' }}>{t(cd?.sub)}</div>
                          </div>
                          <span
                            style={{
                              fontSize: '11.5px',
                              fontWeight: '600',
                              padding: '3px 9px',
                              borderRadius: '999px',
                              background: cd?.bg ?? '',
                              color: cd?.fg ?? '',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {t(cd?.status)}
                          </span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                          {each(cd?.stats, (x, i37) => (
                            <Fragment key={i37}>
                              <div
                                style={{ background: '#FAFAFA', borderRadius: '8px', padding: '8px 10px' }}
                              >
                                <div style={{ fontSize: '11px', color: '#71717A' }}>{t(x?.k)}</div>
                                <div style={{ fontWeight: '600', fontSize: '13px' }}>{t(x?.v)}</div>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                        {cd?.hasCats ? (
                          <>
                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                              {each(cd?.cats, (c, i38) => (
                                <Fragment key={i38}>
                                  <button
                                    onClick={c?.onClick}
                                    style={{
                                      height: '28px',
                                      padding: '0 10px',
                                      borderRadius: '999px',
                                      border: `1px solid ${c?.bd ?? ''}`,
                                      background: c?.bg ?? '',
                                      color: c?.fg ?? '',
                                      fontSize: '12px',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    {t(c?.label)}
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </>
                        ) : null}
                        {each(cd?.toggles, (item39, i39) => (
                          <Fragment key={i39}>
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                              }}
                            >
                              <span style={{ fontSize: '12.5px' }}>{t(item39?.label)}</span>
                              <button
                                onClick={item39?.onClick}
                                style={{
                                  width: '40px',
                                  height: '24px',
                                  border: 'none',
                                  borderRadius: '999px',
                                  background: item39?.track ?? '',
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
                                    left: `${item39?.knob ?? ''}px`,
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
                        {cd?.hasRange ? (
                          <>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <span style={{ fontSize: '12.5px', width: '64px' }}>{t(cd?.rangeLabel)}</span>
                              <input
                                type="range"
                                min={cd?.rmin}
                                max={cd?.rmax}
                                value={cd?.rv ?? ''}
                                onChange={cd?.onRange}
                                style={{ flex: '1', accentColor: '#F2622E' }}
                              />
                              <span style={{ fontWeight: '600', width: '36px', textAlign: 'right' }}>
                                {t(cd?.rangeVal)}
                              </span>
                            </div>
                          </>
                        ) : null}
                        {cd?.hasAction ? (
                          <>
                            <button
                              onClick={cd?.action}
                              style={{
                                height: '34px',
                                border: '1px solid #F8CACA',
                                borderRadius: '8px',
                                background: '#fff',
                                color: '#B91C1C',
                                fontWeight: '500',
                                cursor: 'pointer',
                              }}
                            >
                              {t(cd?.actionLabel)}
                            </button>
                          </>
                        ) : null}
                      </div>
                    </Fragment>
                  ))}
                  {$.showAdd ? (
                    <>
                      <button
                        onClick={$.addPlatform}
                        style={{
                          border: '1.5px dashed #D4D4D8',
                          borderRadius: '12px',
                          background: 'transparent',
                          minHeight: '200px',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          color: '#52525B',
                          fontWeight: '500',
                        }}
                        className="scp3"
                      >
                        <span style={{ fontSize: '22px' }}>+</span>Add platform
                      </button>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
            {$.tA?.show ? (
              <>
                <div
                  style={{
                    background: '#fff',
                    border: '1px solid #E7E7EA',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    marginBottom: '16px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      padding: '14px 16px',
                      borderBottom: '1px solid #F1F1F3',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: '600' }}>{t($.tA?.title)}</div>
                      <div style={{ fontSize: '12px', color: '#71717A' }}>{t($.tA?.sub)}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {each($.tA?.actions, (a, i40) => (
                        <Fragment key={i40}>
                          <button
                            onClick={a?.onClick}
                            style={{
                              height: '34px',
                              padding: '0 12px',
                              borderRadius: '8px',
                              border: a?.bd ?? '',
                              background: a?.bg ?? '',
                              color: a?.fg ?? '',
                              fontSize: '12.5px',
                              fontWeight: '500',
                              cursor: 'pointer',
                            }}
                          >
                            {t(a?.label)}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <div style={{ minWidth: '860px' }}>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: $.tA?.grid ?? '',
                          gap: '12px',
                          padding: '9px 16px',
                          background: '#FAFAFA',
                          fontSize: '11.5px',
                          fontWeight: '500',
                          color: '#71717A',
                        }}
                      >
                        {each($.tA?.cols, (c, i41) => (
                          <Fragment key={i41}>
                            <span
                              onClick={c?.onClick}
                              style={{
                                textAlign: c?.align ?? '',
                                cursor: c?.cur ?? '',
                                userSelect: 'none',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {t(c?.label)}
                              {t(c?.arrow)}
                            </span>
                          </Fragment>
                        ))}
                      </div>
                      {$.tA?.ready ? (
                        <>
                          {each($.tA?.rows, (r, i42) => (
                            <Fragment key={i42}>
                              <div
                                onClick={r?.onClick}
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: $.tA?.grid ?? '',
                                  gap: '12px',
                                  padding: '10px 16px',
                                  borderTop: '1px solid #F1F1F3',
                                  alignItems: 'center',
                                  cursor: r?.cursor ?? '',
                                  animation: 'adFade .25s',
                                }}
                                className="scp4"
                              >
                                {each(r?.cells, (x, i43) => (
                                  <Fragment key={i43}>
                                    <div style={{ textAlign: x?.align ?? '', minWidth: '0' }}>
                                      {x?.isText ? (
                                        <>
                                          <div
                                            style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}
                                          >
                                            <span
                                              style={{
                                                fontWeight: x?.w ?? '',
                                                color: x?.color ?? '',
                                                textDecoration: x?.strike ?? '',
                                                whiteSpace: 'nowrap',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                              }}
                                            >
                                              {t(x?.t)}
                                            </span>
                                            {x?.hasSub ? (
                                              <>
                                                <span
                                                  style={{
                                                    fontSize: '11.5px',
                                                    color: '#71717A',
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                  }}
                                                >
                                                  {t(x?.sub)}
                                                </span>
                                              </>
                                            ) : null}
                                          </div>
                                        </>
                                      ) : null}
                                      {x?.isChip ? (
                                        <>
                                          <span
                                            style={{
                                              display: 'inline-flex',
                                              lineHeight: '1.3',
                                              fontSize: '11.5px',
                                              fontWeight: '500',
                                              padding: '3px 9px',
                                              borderRadius: '999px',
                                              background: x?.bg ?? '',
                                              color: x?.fg ?? '',
                                              whiteSpace: 'nowrap',
                                              maxWidth: '100%',
                                              overflow: 'hidden',
                                              textOverflow: 'ellipsis',
                                            }}
                                          >
                                            {t(x?.t)}
                                          </span>
                                        </>
                                      ) : null}
                                      {x?.isChips ? (
                                        <>
                                          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                                            {each(x?.list, (y, i44) => (
                                              <Fragment key={i44}>
                                                <span
                                                  style={{
                                                    fontSize: '11px',
                                                    padding: '2px 7px',
                                                    borderRadius: '5px',
                                                    background: y?.bg ?? '',
                                                    color: y?.fg ?? '',
                                                  }}
                                                >
                                                  {t(y?.t)}
                                                </span>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </>
                                      ) : null}
                                      {x?.isBtn ? (
                                        <>
                                          <button
                                            onClick={x?.onClick}
                                            style={{
                                              height: '30px',
                                              padding: '0 12px',
                                              borderRadius: '7px',
                                              border: x?.bbd ?? '',
                                              background: x?.bbg ?? '',
                                              color: x?.bfg ?? '',
                                              fontSize: '12px',
                                              fontWeight: '500',
                                              cursor: 'pointer',
                                              whiteSpace: 'nowrap',
                                            }}
                                          >
                                            {t(x?.t)}
                                          </button>
                                        </>
                                      ) : null}
                                    </div>
                                  </Fragment>
                                ))}
                              </div>
                            </Fragment>
                          ))}
                        </>
                      ) : null}
                      {$.tA?.loading ? (
                        <>
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <div
                              style={{
                                height: '44px',
                                borderTop: '1px solid #F1F1F3',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px',
                                padding: '0 16px',
                                animation: 'adShim 1.2s infinite',
                              }}
                            >
                              <span
                                style={{
                                  height: '10px',
                                  width: '18%',
                                  background: '#EFEFF1',
                                  borderRadius: '5px',
                                }}
                              ></span>
                              <span
                                style={{
                                  height: '10px',
                                  width: '30%',
                                  background: '#F4F4F5',
                                  borderRadius: '5px',
                                }}
                              ></span>
                              <span
                                style={{
                                  height: '10px',
                                  width: '14%',
                                  background: '#F4F4F5',
                                  borderRadius: '5px',
                                }}
                              ></span>
                            </div>
                            <div
                              style={{
                                height: '44px',
                                borderTop: '1px solid #F1F1F3',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px',
                                padding: '0 16px',
                                animation: 'adShim 1.2s infinite .15s',
                              }}
                            >
                              <span
                                style={{
                                  height: '10px',
                                  width: '22%',
                                  background: '#EFEFF1',
                                  borderRadius: '5px',
                                }}
                              ></span>
                              <span
                                style={{
                                  height: '10px',
                                  width: '24%',
                                  background: '#F4F4F5',
                                  borderRadius: '5px',
                                }}
                              ></span>
                              <span
                                style={{
                                  height: '10px',
                                  width: '18%',
                                  background: '#F4F4F5',
                                  borderRadius: '5px',
                                }}
                              ></span>
                            </div>
                            <div
                              style={{
                                height: '44px',
                                borderTop: '1px solid #F1F1F3',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px',
                                padding: '0 16px',
                                animation: 'adShim 1.2s infinite .3s',
                              }}
                            >
                              <span
                                style={{
                                  height: '10px',
                                  width: '16%',
                                  background: '#EFEFF1',
                                  borderRadius: '5px',
                                }}
                              ></span>
                              <span
                                style={{
                                  height: '10px',
                                  width: '34%',
                                  background: '#F4F4F5',
                                  borderRadius: '5px',
                                }}
                              ></span>
                              <span
                                style={{
                                  height: '10px',
                                  width: '10%',
                                  background: '#F4F4F5',
                                  borderRadius: '5px',
                                }}
                              ></span>
                            </div>
                          </div>
                        </>
                      ) : null}
                      {$.tA?.empty ? (
                        <>
                          <div
                            style={{
                              padding: '40px 16px',
                              textAlign: 'center',
                              color: '#71717A',
                              borderTop: '1px solid #F1F1F3',
                            }}
                          >
                            {t($.tA?.emptyText)}
                          </div>
                        </>
                      ) : null}
                      {$.tA?.error ? (
                        <>
                          <div
                            style={{
                              padding: '36px 16px',
                              textAlign: 'center',
                              borderTop: '1px solid #F1F1F3',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: '10px',
                            }}
                          >
                            <span style={{ color: '#B91C1C', fontWeight: '500' }}>
                              Couldn't load this table. The data service didn't respond.
                            </span>
                            <button
                              onClick={$.tA?.retry}
                              style={{
                                height: '34px',
                                padding: '0 14px',
                                border: '1px solid #E4E4E7',
                                borderRadius: '8px',
                                background: '#fff',
                                cursor: 'pointer',
                                fontWeight: '500',
                              }}
                            >
                              Retry
                            </button>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </div>
                  {$.tA?.pager ? (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'flex-end',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '10px 16px',
                          borderTop: '1px solid #F1F1F3',
                          fontSize: '12.5px',
                          color: '#71717A',
                        }}
                      >
                        <span>{t($.tA?.pageText)}</span>
                        <button
                          onClick={$.tA?.prev}
                          style={{
                            width: '30px',
                            height: '30px',
                            border: '1px solid #E4E4E7',
                            borderRadius: '7px',
                            background: '#fff',
                            cursor: 'pointer',
                            opacity: $.tA?.prevOp ?? '',
                          }}
                        >
                          ‹
                        </button>
                        <button
                          onClick={$.tA?.next}
                          style={{
                            width: '30px',
                            height: '30px',
                            border: '1px solid #E4E4E7',
                            borderRadius: '7px',
                            background: '#fff',
                            cursor: 'pointer',
                            opacity: $.tA?.nextOp ?? '',
                          }}
                        >
                          ›
                        </button>
                      </div>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
            {$.tB?.show ? (
              <>
                <div
                  style={{
                    background: '#fff',
                    border: '1px solid #E7E7EA',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    marginBottom: '16px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      padding: '14px 16px',
                      borderBottom: '1px solid #F1F1F3',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: '600' }}>{t($.tB?.title)}</div>
                      <div style={{ fontSize: '12px', color: '#71717A' }}>{t($.tB?.sub)}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {each($.tB?.actions, (a, i45) => (
                        <Fragment key={i45}>
                          <button
                            onClick={a?.onClick}
                            style={{
                              height: '34px',
                              padding: '0 12px',
                              borderRadius: '8px',
                              border: a?.bd ?? '',
                              background: a?.bg ?? '',
                              color: a?.fg ?? '',
                              fontSize: '12.5px',
                              fontWeight: '500',
                              cursor: 'pointer',
                            }}
                          >
                            {t(a?.label)}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <div style={{ minWidth: '860px' }}>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: $.tB?.grid ?? '',
                          gap: '12px',
                          padding: '9px 16px',
                          background: '#FAFAFA',
                          fontSize: '11.5px',
                          fontWeight: '500',
                          color: '#71717A',
                        }}
                      >
                        {each($.tB?.cols, (c, i46) => (
                          <Fragment key={i46}>
                            <span
                              onClick={c?.onClick}
                              style={{
                                textAlign: c?.align ?? '',
                                cursor: c?.cur ?? '',
                                userSelect: 'none',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {t(c?.label)}
                              {t(c?.arrow)}
                            </span>
                          </Fragment>
                        ))}
                      </div>
                      {$.tB?.ready ? (
                        <>
                          {each($.tB?.rows, (r, i47) => (
                            <Fragment key={i47}>
                              <div
                                onClick={r?.onClick}
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: $.tB?.grid ?? '',
                                  gap: '12px',
                                  padding: '10px 16px',
                                  borderTop: '1px solid #F1F1F3',
                                  alignItems: 'center',
                                  cursor: r?.cursor ?? '',
                                  animation: 'adFade .25s',
                                }}
                                className="scp4"
                              >
                                {each(r?.cells, (x, i48) => (
                                  <Fragment key={i48}>
                                    <div style={{ textAlign: x?.align ?? '', minWidth: '0' }}>
                                      {x?.isText ? (
                                        <>
                                          <div
                                            style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}
                                          >
                                            <span
                                              style={{
                                                fontWeight: x?.w ?? '',
                                                color: x?.color ?? '',
                                                textDecoration: x?.strike ?? '',
                                                whiteSpace: 'nowrap',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                              }}
                                            >
                                              {t(x?.t)}
                                            </span>
                                            {x?.hasSub ? (
                                              <>
                                                <span
                                                  style={{
                                                    fontSize: '11.5px',
                                                    color: '#71717A',
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                  }}
                                                >
                                                  {t(x?.sub)}
                                                </span>
                                              </>
                                            ) : null}
                                          </div>
                                        </>
                                      ) : null}
                                      {x?.isChip ? (
                                        <>
                                          <span
                                            style={{
                                              display: 'inline-flex',
                                              lineHeight: '1.3',
                                              fontSize: '11.5px',
                                              fontWeight: '500',
                                              padding: '3px 9px',
                                              borderRadius: '999px',
                                              background: x?.bg ?? '',
                                              color: x?.fg ?? '',
                                              whiteSpace: 'nowrap',
                                              maxWidth: '100%',
                                              overflow: 'hidden',
                                              textOverflow: 'ellipsis',
                                            }}
                                          >
                                            {t(x?.t)}
                                          </span>
                                        </>
                                      ) : null}
                                      {x?.isChips ? (
                                        <>
                                          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                                            {each(x?.list, (y, i49) => (
                                              <Fragment key={i49}>
                                                <span
                                                  style={{
                                                    fontSize: '11px',
                                                    padding: '2px 7px',
                                                    borderRadius: '5px',
                                                    background: y?.bg ?? '',
                                                    color: y?.fg ?? '',
                                                  }}
                                                >
                                                  {t(y?.t)}
                                                </span>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </>
                                      ) : null}
                                      {x?.isBtn ? (
                                        <>
                                          <button
                                            onClick={x?.onClick}
                                            style={{
                                              height: '30px',
                                              padding: '0 12px',
                                              borderRadius: '7px',
                                              border: x?.bbd ?? '',
                                              background: x?.bbg ?? '',
                                              color: x?.bfg ?? '',
                                              fontSize: '12px',
                                              fontWeight: '500',
                                              cursor: 'pointer',
                                              whiteSpace: 'nowrap',
                                            }}
                                          >
                                            {t(x?.t)}
                                          </button>
                                        </>
                                      ) : null}
                                    </div>
                                  </Fragment>
                                ))}
                              </div>
                            </Fragment>
                          ))}
                        </>
                      ) : null}
                      {$.tB?.loading ? (
                        <>
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <div
                              style={{
                                height: '44px',
                                borderTop: '1px solid #F1F1F3',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px',
                                padding: '0 16px',
                                animation: 'adShim 1.2s infinite',
                              }}
                            >
                              <span
                                style={{
                                  height: '10px',
                                  width: '18%',
                                  background: '#EFEFF1',
                                  borderRadius: '5px',
                                }}
                              ></span>
                              <span
                                style={{
                                  height: '10px',
                                  width: '30%',
                                  background: '#F4F4F5',
                                  borderRadius: '5px',
                                }}
                              ></span>
                              <span
                                style={{
                                  height: '10px',
                                  width: '14%',
                                  background: '#F4F4F5',
                                  borderRadius: '5px',
                                }}
                              ></span>
                            </div>
                            <div
                              style={{
                                height: '44px',
                                borderTop: '1px solid #F1F1F3',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px',
                                padding: '0 16px',
                                animation: 'adShim 1.2s infinite .15s',
                              }}
                            >
                              <span
                                style={{
                                  height: '10px',
                                  width: '22%',
                                  background: '#EFEFF1',
                                  borderRadius: '5px',
                                }}
                              ></span>
                              <span
                                style={{
                                  height: '10px',
                                  width: '24%',
                                  background: '#F4F4F5',
                                  borderRadius: '5px',
                                }}
                              ></span>
                              <span
                                style={{
                                  height: '10px',
                                  width: '18%',
                                  background: '#F4F4F5',
                                  borderRadius: '5px',
                                }}
                              ></span>
                            </div>
                            <div
                              style={{
                                height: '44px',
                                borderTop: '1px solid #F1F1F3',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px',
                                padding: '0 16px',
                                animation: 'adShim 1.2s infinite .3s',
                              }}
                            >
                              <span
                                style={{
                                  height: '10px',
                                  width: '16%',
                                  background: '#EFEFF1',
                                  borderRadius: '5px',
                                }}
                              ></span>
                              <span
                                style={{
                                  height: '10px',
                                  width: '34%',
                                  background: '#F4F4F5',
                                  borderRadius: '5px',
                                }}
                              ></span>
                              <span
                                style={{
                                  height: '10px',
                                  width: '10%',
                                  background: '#F4F4F5',
                                  borderRadius: '5px',
                                }}
                              ></span>
                            </div>
                          </div>
                        </>
                      ) : null}
                      {$.tB?.empty ? (
                        <>
                          <div
                            style={{
                              padding: '40px 16px',
                              textAlign: 'center',
                              color: '#71717A',
                              borderTop: '1px solid #F1F1F3',
                            }}
                          >
                            {t($.tB?.emptyText)}
                          </div>
                        </>
                      ) : null}
                      {$.tB?.error ? (
                        <>
                          <div
                            style={{
                              padding: '36px 16px',
                              textAlign: 'center',
                              borderTop: '1px solid #F1F1F3',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: '10px',
                            }}
                          >
                            <span style={{ color: '#B91C1C', fontWeight: '500' }}>
                              Couldn't load this table. The data service didn't respond.
                            </span>
                            <button
                              onClick={$.tB?.retry}
                              style={{
                                height: '34px',
                                padding: '0 14px',
                                border: '1px solid #E4E4E7',
                                borderRadius: '8px',
                                background: '#fff',
                                cursor: 'pointer',
                                fontWeight: '500',
                              }}
                            >
                              Retry
                            </button>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </div>
                  {$.tB?.pager ? (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'flex-end',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '10px 16px',
                          borderTop: '1px solid #F1F1F3',
                          fontSize: '12.5px',
                          color: '#71717A',
                        }}
                      >
                        <span>{t($.tB?.pageText)}</span>
                        <button
                          onClick={$.tB?.prev}
                          style={{
                            width: '30px',
                            height: '30px',
                            border: '1px solid #E4E4E7',
                            borderRadius: '7px',
                            background: '#fff',
                            cursor: 'pointer',
                            opacity: $.tB?.prevOp ?? '',
                          }}
                        >
                          ‹
                        </button>
                        <button
                          onClick={$.tB?.next}
                          style={{
                            width: '30px',
                            height: '30px',
                            border: '1px solid #E4E4E7',
                            borderRadius: '7px',
                            background: '#fff',
                            cursor: 'pointer',
                            opacity: $.tB?.nextOp ?? '',
                          }}
                        >
                          ›
                        </button>
                      </div>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
            {$.on?.notifications ? <NotificationsPage $={$} /> : null}
          </main>
        </div>
      </div>
      {$.menuOpen ? (
        <>
          <div onClick={$.closeMenus} style={{ position: 'fixed', inset: '0', zIndex: '15' }}></div>
        </>
      ) : null}
      {$.odOpen ? <OrderDrawer $={$} /> : null}
      {$.edOpen ? (
        <>
          <div
            onClick={$.closeDrawer}
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(24,24,27,.25)',
              zIndex: '60',
              animation: 'adFade .2s',
            }}
          ></div>
          <div
            style={{
              position: 'fixed',
              top: '0',
              right: '0',
              bottom: '0',
              width: '480px',
              maxWidth: '100vw',
              background: '#fff',
              zIndex: '61',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '-12px 0 40px rgba(0,0,0,.12)',
              animation: 'adSlide .25s cubic-bezier(.2,.8,.2,1)',
            }}
          >
            <div
              style={{
                padding: '18px 20px',
                borderBottom: '1px solid #F1F1F3',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <div style={{ flex: '1', minWidth: '0' }}>
                <div style={{ fontSize: '18px', fontWeight: '600' }}>{t($.ed?.title)}</div>
                <div style={{ fontSize: '12.5px', color: '#71717A' }}>{t($.ed?.sub)}</div>
              </div>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: '500',
                  padding: '3px 9px',
                  borderRadius: '999px',
                  background: $.ed?.bg ?? '',
                  color: $.ed?.fg ?? '',
                }}
              >
                {t($.ed?.chipT)}
              </span>
              <button
                onClick={$.closeDrawer}
                style={{
                  width: '32px',
                  height: '32px',
                  border: 'none',
                  background: '#F4F4F5',
                  borderRadius: '8px',
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>
            <div
              style={{
                flex: '1',
                overflow: 'auto',
                padding: '18px 20px 40px',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
              }}
            >
              {$.ed?.hasToggle ? (
                <>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      border: '1px solid #E7E7EA',
                      borderRadius: '10px',
                      padding: '12px 14px',
                    }}
                  >
                    <span style={{ fontWeight: '500' }}>{t($.ed?.toggle?.label)}</span>
                    <button
                      onClick={$.ed?.toggle?.onClick}
                      style={{
                        width: '40px',
                        height: '24px',
                        border: 'none',
                        borderRadius: '999px',
                        background: $.ed?.toggle?.track ?? '',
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
                          left: `${$.ed?.toggle?.knob ?? ''}px`,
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
              {each($.ed?.sections, (sec, i57) => (
                <Fragment key={i57}>
                  <div>
                    <div style={{ fontWeight: '600', marginBottom: '6px' }}>{t(sec?.title)}</div>
                    {each(sec?.rows, (r, i58) => (
                      <Fragment key={i58}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '12px',
                            padding: '8px 0',
                            borderBottom: '1px solid #F4F4F5',
                            fontSize: '12.5px',
                          }}
                        >
                          <span style={{ color: '#71717A' }}>{t(r?.k)}</span>
                          <span style={{ fontWeight: '500', textAlign: 'right' }}>{t(r?.v)}</span>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </Fragment>
              ))}
              {$.ed?.hasList ? (
                <>
                  <div>
                    <div style={{ fontWeight: '600', marginBottom: '6px' }}>{t($.ed?.listTitle)}</div>
                    {each($.ed?.list, (l, i59) => (
                      <Fragment key={i59}>
                        <button
                          onClick={l?.onClick}
                          style={{
                            width: '100%',
                            display: 'grid',
                            gridTemplateColumns: '90px minmax(0,1fr) 80px 120px',
                            gap: '8px',
                            alignItems: 'center',
                            padding: '9px 6px',
                            border: 'none',
                            borderBottom: '1px solid #F4F4F5',
                            background: 'none',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: '12.5px',
                          }}
                          className="scp2"
                        >
                          <span style={{ fontWeight: '500' }}>{t(l?.a)}</span>
                          <span style={{ color: '#71717A' }}>{t(l?.b)}</span>
                          <span>{t(l?.c)}</span>
                          <span style={{ color: '#52525B', textAlign: 'right' }}>{t(l?.d)}</span>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </>
              ) : null}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {each($.ed?.actions, (a, i60) => (
                  <Fragment key={i60}>
                    <button
                      onClick={a?.onClick}
                      style={{
                        height: '38px',
                        padding: '0 14px',
                        border: `1px solid ${a?.bd ?? ''}`,
                        borderRadius: '9px',
                        background: a?.bg ?? '',
                        color: a?.fg ?? '',
                        fontWeight: '500',
                        cursor: 'pointer',
                      }}
                    >
                      {t(a?.label)}
                    </button>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : null}
      {$.dlgOpen ? (
        <>
          <div
            onClick={$.closeDlg}
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(24,24,27,.35)',
              zIndex: '80',
              animation: 'adFade .15s',
            }}
          ></div>
          <div
            style={{
              position: 'fixed',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%,-50%)',
              width: '440px',
              maxWidth: 'calc(100vw - 32px)',
              background: '#fff',
              borderRadius: '14px',
              zIndex: '81',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              boxShadow: '0 20px 60px rgba(0,0,0,.2)',
              animation: 'adFade .15s',
            }}
          >
            <div style={{ fontSize: '16px', fontWeight: '600' }}>{t($.dlg?.title)}</div>
            {$.dlg?.isConfirm ? (
              <>
                <div style={{ color: '#52525B', lineHeight: '1.5' }}>{t($.dlg?.body)}</div>
              </>
            ) : null}
            {$.dlg?.isRefund ? (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <span style={{ color: '#52525B' }}>
                    {'Paid '}
                    {t($.dlg?.paid)}
                    {' · up to '}
                    {t($.dlg?.max)}
                    {' can be refunded via Nova Pay.'}
                  </span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={$.setFull}
                      style={{
                        flex: '1',
                        height: '40px',
                        border: `1.5px solid ${$.dlg?.fullBd ?? ''}`,
                        borderRadius: '9px',
                        background: '#fff',
                        cursor: 'pointer',
                        fontWeight: '500',
                      }}
                    >
                      Full refund
                    </button>
                    <button
                      onClick={$.setPartial}
                      style={{
                        flex: '1',
                        height: '40px',
                        border: `1.5px solid ${$.dlg?.partBd ?? ''}`,
                        borderRadius: '9px',
                        background: '#fff',
                        cursor: 'pointer',
                        fontWeight: '500',
                      }}
                    >
                      Partial refund
                    </button>
                  </div>
                  {$.dlg?.isPartial ? (
                    <>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        ₦
                        <input
                          value={$.dlgAmt ?? ''}
                          onChange={$.onDlgAmt}
                          placeholder="Amount"
                          autoFocus={true}
                          style={{
                            flex: '1',
                            height: '38px',
                            border: '1px solid #E4E4E7',
                            borderRadius: '8px',
                            padding: '0 10px',
                            outline: 'none',
                          }}
                        />
                      </label>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
            {$.dlg?.isReject ? (
              <>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', color: '#52525B' }}>
                  Reason
                  <select
                    value={$.dlgReason ?? ''}
                    onChange={$.onReason}
                    style={{
                      height: '38px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      background: '#fff',
                    }}
                  >
                    <option>Prices unreadable</option>
                    <option>Not a cart screenshot</option>
                    <option>Duplicate submission</option>
                    <option>Store not supported</option>
                    <option>Suspected tampering</option>
                  </select>
                </label>
              </>
            ) : null}
            {$.dlg?.isBanner ? (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <label
                    style={{
                      position: 'relative',
                      display: 'block',
                      aspectRatio: '2 / 1',
                      borderRadius: '14px',
                      border: `1.5px dashed ${$.bDrop ?? ''}`,
                      background: `#FAFAFA ${$.bPrev ?? ''} center/cover no-repeat`,
                      cursor: 'pointer',
                      overflow: 'hidden',
                    }}
                  >
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={$.pickBanner}
                      style={{ position: 'absolute', inset: '0', opacity: '0', cursor: 'pointer' }}
                    />
                    {$.bNoImg ? (
                      <>
                        <span
                          style={{
                            position: 'absolute',
                            inset: '0',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '4px',
                            color: '#52525B',
                            pointerEvents: 'none',
                          }}
                        >
                          <b style={{ fontWeight: '600' }}>Upload banner image</b>
                          <span style={{ fontSize: '12px', color: '#71717A' }}>
                            1080 × 540 px · 2:1 · JPG, PNG or WebP
                          </span>
                        </span>
                      </>
                    ) : null}
                  </label>
                  <span style={{ fontSize: '12px', color: $.bDimC ?? '' }}>{t($.bDimText)}</span>
                  <input
                    value={$.bName ?? ''}
                    onChange={$.onBName}
                    placeholder="Internal name, e.g. Weekend promo"
                    style={{
                      height: '38px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      outline: 'none',
                    }}
                  />
                  <div
                    style={{ display: 'flex', background: '#F4F4F5', borderRadius: '9px', padding: '3px' }}
                  >
                    <button
                      onClick={$.setLinkPage}
                      style={{
                        flex: '1',
                        height: '32px',
                        border: 'none',
                        borderRadius: '7px',
                        background: $.bPageBg ?? '',
                        cursor: 'pointer',
                        fontSize: '12.5px',
                        fontWeight: '500',
                      }}
                    >
                      Page in the app
                    </button>
                    <button
                      onClick={$.setLinkUrl}
                      style={{
                        flex: '1',
                        height: '32px',
                        border: 'none',
                        borderRadius: '7px',
                        background: $.bUrlBg ?? '',
                        cursor: 'pointer',
                        fontSize: '12.5px',
                        fontWeight: '500',
                      }}
                    >
                      External URL
                    </button>
                  </div>
                  {$.bIsPage ? (
                    <>
                      <select
                        value={$.bTarget ?? ''}
                        onChange={$.onBTarget}
                        style={{
                          height: '38px',
                          border: '1px solid #E4E4E7',
                          borderRadius: '8px',
                          padding: '0 8px',
                          background: '#fff',
                        }}
                      >
                        <option value="home">Home</option>
                        <option value="method">Add a cart</option>
                        <option value="upload">Upload screenshot</option>
                        <option value="connect">Connect an app</option>
                        <option value="orders">Orders</option>
                        <option value="profile">Profile</option>
                      </select>
                    </>
                  ) : null}
                  {$.bIsUrl ? (
                    <>
                      <input
                        value={$.bUrl ?? ''}
                        onChange={$.onBUrl}
                        placeholder="https://wheez.ng/promo"
                        style={{
                          height: '38px',
                          border: '1px solid #E4E4E7',
                          borderRadius: '8px',
                          padding: '0 10px',
                          outline: 'none',
                        }}
                      />
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
            {$.dlg?.isDoc ? (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div
                    style={{
                      background: '#F4F4F5',
                      borderRadius: '10px',
                      padding: '18px',
                      display: 'flex',
                      justifyContent: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: '230px',
                        aspectRatio: '1 / 1.3',
                        background: '#fff',
                        border: '1px solid #E4E4E7',
                        borderRadius: '6px',
                        padding: '16px',
                        boxSizing: 'border-box',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        boxShadow: '0 4px 14px rgba(0,0,0,.06)',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: '700',
                          letterSpacing: '.06em',
                          color: '#71717A',
                          textTransform: 'uppercase',
                        }}
                      >
                        {t($.dlg?.doc?.issuer)}
                      </span>
                      <span style={{ fontSize: '13px', fontWeight: '600' }}>{t($.dlg?.doc?.name)}</span>
                      <span style={{ fontSize: '11.5px', color: '#3F3F46' }}>{t($.dlg?.doc?.holder)}</span>
                      <span style={{ fontSize: '11.5px', fontFamily: 'ui-monospace,monospace' }}>
                        {t($.dlg?.doc?.no)}
                      </span>
                      <span
                        style={{ height: '4px', background: '#E4E4E7', borderRadius: '2px', marginTop: '8px' }}
                      ></span>
                      <span style={{ height: '4px', width: '80%', background: '#E4E4E7', borderRadius: '2px' }}></span>
                      <span style={{ height: '4px', width: '65%', background: '#E4E4E7', borderRadius: '2px' }}></span>
                      <span
                        style={{
                          marginTop: 'auto',
                          alignSelf: 'flex-end',
                          width: '44px',
                          height: '44px',
                          borderRadius: '50%',
                          border: '2px solid #CFE0FD',
                        }}
                      ></span>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '8px',
                      fontSize: '12px',
                      color: '#71717A',
                    }}
                  >
                    <span>{t($.dlg?.doc?.file)}</span>
                    <span>{t($.dlg?.doc?.size)}</span>
                  </div>
                  <span style={{ fontSize: '12.5px', color: '#52525B', lineHeight: '1.5' }}>
                    Check the name and number on the file match the application before you mark it verified.
                  </span>
                </div>
              </>
            ) : null}
            {$.dlg?.isApReject ? (
              <>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', color: '#52525B' }}>
                  Reason (sent to the vendor by email)
                  <select
                    value={$.dlgReason ?? ''}
                    onChange={$.onReason}
                    style={{
                      height: '38px',
                      border: '1px solid #E4E4E7',
                      borderRadius: '8px',
                      padding: '0 10px',
                      background: '#fff',
                    }}
                  >
                    <option>CAC number not found on the register</option>
                    <option>Documents don't match the business</option>
                    <option>ID doesn't match the owner</option>
                    <option>Area not covered yet</option>
                    <option>Business type not supported</option>
                    <option>Duplicate application</option>
                  </select>
                </label>
              </>
            ) : null}
            {$.dlg?.multi ? (
              <>
                <textarea
                  value={$.dlgText ?? ''}
                  onChange={$.onDlgText}
                  rows="4"
                  placeholder={$.dlg?.ph}
                  style={{
                    border: '1px solid #E4E4E7',
                    borderRadius: '9px',
                    padding: '10px',
                    fontSize: '13px',
                    lineHeight: '1.5',
                    outline: 'none',
                    resize: 'vertical',
                  }}
                ></textarea>
              </>
            ) : null}
            {$.dlg?.single ? (
              <>
                <input
                  value={$.dlgText ?? ''}
                  onChange={$.onDlgText}
                  placeholder={$.dlg?.ph}
                  autoFocus={true}
                  style={{
                    height: '40px',
                    border: '1px solid #E4E4E7',
                    borderRadius: '9px',
                    padding: '0 12px',
                    outline: 'none',
                  }}
                />
              </>
            ) : null}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button
                onClick={$.closeDlg}
                style={{
                  height: '38px',
                  padding: '0 14px',
                  border: '1px solid #E4E4E7',
                  borderRadius: '9px',
                  background: '#fff',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={$.dlgOk}
                style={{
                  height: '38px',
                  padding: '0 16px',
                  border: 'none',
                  borderRadius: '9px',
                  background: $.dlg?.okBg ?? '',
                  color: '#fff',
                  fontWeight: '500',
                  cursor: 'pointer',
                }}
              >
                {t($.dlg?.label)}
              </button>
            </div>
          </div>
        </>
      ) : null}
      {$.hasToast ? (
        <>
          <div
            style={{
              position: 'fixed',
              left: '50%',
              bottom: '28px',
              transform: 'translateX(-50%)',
              background: '#18181B',
              color: '#fff',
              padding: '11px 18px',
              borderRadius: '10px',
              zIndex: '90',
              fontWeight: '500',
              animation: 'adPop .2s ease both',
              pointerEvents: 'none',
              boxShadow: '0 8px 24px rgba(0,0,0,.2)',
            }}
          >
            {t($.toast)}
          </div>
        </>
      ) : null}
      {$.demoClosed ? (
        <>
          <button
            onClick={$.toggleDemo}
            style={{
              position: 'fixed',
              right: '20px',
              bottom: '20px',
              zIndex: '70',
              height: '38px',
              padding: '0 14px',
              borderRadius: '999px',
              border: 'none',
              background: '#18181B',
              color: '#fff',
              fontSize: '12.5px',
              fontWeight: '500',
              cursor: 'pointer',
              boxShadow: '0 6px 20px rgba(0,0,0,.2)',
            }}
          >
            Demo controls
          </button>
        </>
      ) : null}
      {$.demoOpen ? (
        <>
          <div onClick={$.toggleDemo} style={{ position: 'fixed', inset: '0', zIndex: '69' }}></div>
          <div
            style={{
              position: 'fixed',
              right: '20px',
              bottom: '20px',
              zIndex: '70',
              width: '280px',
              background: '#fff',
              border: '1px solid #E7E7EA',
              borderRadius: '14px',
              boxShadow: '0 16px 50px rgba(0,0,0,.18)',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              animation: 'adFade .15s',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <b style={{ fontWeight: '600' }}>Demo controls</b>
              <button
                onClick={$.toggleDemo}
                style={{
                  width: '26px',
                  height: '26px',
                  border: 'none',
                  background: '#F4F4F5',
                  borderRadius: '50%',
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>
            <button
              onClick={$.togglePause}
              style={{
                height: '34px',
                border: 'none',
                borderRadius: '8px',
                background: '#18181B',
                color: '#fff',
                cursor: 'pointer',
                fontWeight: '500',
              }}
            >
              {t($.pauseLabel)}
            </button>
            <button
              onClick={$.reset}
              style={{
                height: '34px',
                border: '1px solid #E4E4E7',
                borderRadius: '8px',
                background: '#fff',
                cursor: 'pointer',
              }}
            >
              Reset data
            </button>
            <span
              style={{
                fontSize: '11px',
                color: '#71717A',
                textTransform: 'uppercase',
                letterSpacing: '.05em',
                marginTop: '4px',
              }}
            >
              Scenarios
            </span>
            {each($.scen, (x, i61) => (
              <Fragment key={i61}>
                <button
                  onClick={x?.onClick}
                  style={{
                    height: '32px',
                    border: '1px solid #E4E4E7',
                    borderRadius: '8px',
                    background: '#fff',
                    cursor: 'pointer',
                    textAlign: 'left',
                    padding: '0 10px',
                    fontSize: '12.5px',
                  }}
                  className="scp2"
                >
                  {t(x?.label)}
                </button>
              </Fragment>
            ))}
            <span
              style={{
                fontSize: '11px',
                color: '#71717A',
                textTransform: 'uppercase',
                letterSpacing: '.05em',
                marginTop: '4px',
              }}
            >
              States
            </span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                onClick={$.showBannerAgain}
                style={{
                  flex: '1',
                  height: '32px',
                  border: '1px solid #E4E4E7',
                  borderRadius: '8px',
                  background: '#fff',
                  cursor: 'pointer',
                  fontSize: '12px',
                }}
              >
                Banner
              </button>
              <button
                onClick={$.simLoading}
                style={{
                  flex: '1',
                  height: '32px',
                  border: '1px solid #E4E4E7',
                  borderRadius: '8px',
                  background: '#fff',
                  cursor: 'pointer',
                  fontSize: '12px',
                }}
              >
                Loading
              </button>
              <button
                onClick={$.simError}
                style={{
                  flex: '1',
                  height: '32px',
                  border: '1px solid #E4E4E7',
                  borderRadius: '8px',
                  background: '#fff',
                  cursor: 'pointer',
                  fontSize: '12px',
                }}
              >
                Error
              </button>
            </div>
            <span style={{ fontSize: '11px', lineHeight: '1.45', color: '#71717A' }}>
              Orders paid in the customer prototype (Tolu, WZ-48213 to 48216) update here live.
            </span>
          </div>
        </>
      ) : null}
    </>
  );
}
