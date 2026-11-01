import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';
import Login from './Login';
import OTP from './OTP';
import WhosWorking from './WhosWorking';
import NotLiveYet from './NotLiveYet';
import Orders from './Orders';
import Money from './Money';
import StoreSettings from './StoreSettings';
import OrderDetail from './OrderDetail';
import Notifications from './Notifications';
import SupportChat from './SupportChat';
import NewOrderAlert from './NewOrderAlert';
import SomethingsMissing from './SomethingsMissing';
import RxCheck from './RxCheck';
import MissedOrder from './MissedOrder';

// Screen: Vendor app
export default function VendorApp({ $ }) {
  return (
    <div
      data-screen-label="Vendor app"
      data-device={$.device ?? ''}
      style={{
        width: $.fw ?? '',
        height: $.fh ?? '',
        borderRadius: $.frad ?? '',
        background: '#fff',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 30px 80px rgba(58,36,25,.22)',
        display: 'flex',
        flexDirection: 'column',
        flex: 'none',
        border: '10px solid #2A1C14',
        boxSizing: 'content-box',
      }}
    >
      <div
        style={{
          height: '30px',
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 18px',
          fontSize: '13px',
          fontWeight: '600',
          background: '#fff',
          position: 'relative',
          zIndex: '60',
        }}
      >
        <span>9:41</span>
        <span style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <span style={{ width: '16px', height: '9px', borderRadius: '2px', background: '#3A2419' }}></span>
          <span
            style={{
              width: '22px',
              height: '10px',
              borderRadius: '3px',
              border: '1.5px solid #3A2419',
              boxSizing: 'border-box',
              padding: '1px',
            }}
          >
            <span
              style={{
                display: 'block',
                width: '70%',
                height: '100%',
                background: '#3A2419',
                borderRadius: '1px',
              }}
            ></span>
          </span>
        </span>
      </div>
      {$.authPhone ? (
        <>
          <Login $={$} />
        </>
      ) : null}
      {$.authOtp ? (
        <>
          <OTP $={$} />
        </>
      ) : null}
      {$.authWho ? (
        <>
          <WhosWorking $={$} />
        </>
      ) : null}
      {$.authPending ? (
        <>
          <NotLiveYet $={$} />
        </>
      ) : null}
      {$.isIn ? (
        <>
          <div style={{ flex: '1', display: 'flex', flexDirection: 'column', minHeight: '0' }}>
            {$.offline ? (
              <>
                <div
                  style={{
                    flex: 'none',
                    background: '#3A2419',
                    color: '#fff',
                    padding: '12px 16px',
                    fontSize: '14px',
                    fontWeight: '600',
                    lineHeight: '1.35',
                    display: 'flex',
                    gap: '10px',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: '#F2A007',
                      flex: 'none',
                    }}
                  ></span>
                  You're offline. New orders still come to your WhatsApp.
                </div>
              </>
            ) : null}
            {$.paused ? (
              <>
                <button
                  onClick={$.unpause}
                  style={{
                    flex: 'none',
                    border: 'none',
                    background: '#C62E22',
                    color: '#fff',
                    padding: '14px 16px',
                    fontSize: '15px',
                    fontWeight: '700',
                    textAlign: 'left',
                    cursor: 'pointer',
                    minHeight: '56px',
                  }}
                >
                  Paused after 3 missed orders. Tap to reopen.
                </button>
              </>
            ) : null}
            <div style={{ flex: '1', overflowY: 'auto', minHeight: '0' }}>
              {$.tabOrders ? (
                <>
                  <Orders $={$} />
                </>
              ) : null}
              {$.tabMoney ? (
                <>
                  <Money $={$} />
                </>
              ) : null}
              {$.tabStore ? (
                <>
                  <StoreSettings $={$} />
                </>
              ) : null}
            </div>
            <div
              style={{
                flex: 'none',
                display: 'grid',
                gridTemplateColumns: $.navTpl ?? '',
                borderTop: '1px solid #EFE7E1',
                background: '#fff',
              }}
            >
              {each($.nav, (n, i17) => (
                <Fragment key={i17}>
                  <button
                    onClick={n?.on}
                    style={{
                      height: '66px',
                      border: 'none',
                      background: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '3px',
                      fontSize: '13px',
                      fontWeight: '800',
                      color: n?.fg ?? '',
                      cursor: 'pointer',
                    }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={n?.icon ?? ''}></path>
                    </svg>
                    {t(n?.label)}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>
        </>
      ) : null}
      {$.hasDetail ? (
        <>
          <OrderDetail $={$} />
        </>
      ) : null}
      {$.hasInbox ? (
        <>
          <Notifications $={$} />
        </>
      ) : null}
      {$.hasSupport ? (
        <>
          <SupportChat $={$} />
        </>
      ) : null}
      {$.hasAlert ? (
        <>
          <NewOrderAlert $={$} />
        </>
      ) : null}
      {$.hasMiss ? (
        <>
          <SomethingsMissing $={$} />
        </>
      ) : null}
      {$.hasRx ? (
        <>
          <RxCheck $={$} />
        </>
      ) : null}
      {$.hasMissed ? (
        <>
          <MissedOrder $={$} />
        </>
      ) : null}
      {$.hasSheet ? (
        <>
          <div
            style={{
              position: 'absolute',
              top: '30px',
              left: '0',
              right: '0',
              bottom: '0',
              zIndex: '40',
              background: 'rgba(42,28,20,.55)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              animation: 'vFade .2s',
            }}
          >
            <div onClick={$.closeSheet} style={{ flex: '1' }}></div>
            <div
              style={{
                background: '#fff',
                borderRadius: '26px 26px 0 0',
                padding: '20px 16px 22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                animation: 'vUp .25s',
                maxWidth: '600px',
                width: '100%',
                margin: '0 auto',
                boxSizing: 'border-box',
              }}
            >
              {$.sheetAccept ? (
                <>
                  <span style={{ fontSize: '22px', fontWeight: '800' }}>How long to prepare?</span>
                  <div
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(5,minmax(0,1fr))', gap: '6px' }}
                  >
                    {each($.prepOpts, (o, i32) => (
                      <Fragment key={i32}>
                        <button
                          onClick={o?.on}
                          style={{
                            height: '60px',
                            borderRadius: '14px',
                            border: `2.5px solid ${o?.bd ?? ''}`,
                            background: o?.bg ?? '',
                            color: o?.fg ?? '',
                            fontSize: '17px',
                            fontWeight: '800',
                            cursor: 'pointer',
                            lineHeight: '1.1',
                          }}
                        >
                          {t(o?.label)}
                          <br />
                          <span style={{ fontSize: '11px', fontWeight: '700' }}>min</span>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  <span style={{ fontSize: '14px', lineHeight: '1.45', color: '#5E4C41' }}>
                    We send the order to riders nearby. They see your prep time, so they arrive around when
                    it's ready.
                  </span>
                  <button
                    onClick={$.confirmAccept}
                    style={{
                      height: '66px',
                      border: 'none',
                      borderRadius: '18px',
                      background: '#17803D',
                      color: '#fff',
                      fontSize: '20px',
                      fontWeight: '800',
                      cursor: 'pointer',
                    }}
                  >
                    Accept · {t($.prepPick)} min
                  </button>
                </>
              ) : null}
              {$.sheetDecline ? (
                <>
                  <span style={{ fontSize: '22px', fontWeight: '800' }}>Why are you declining?</span>
                  {each($.declineOpts, (o, i33) => (
                    <Fragment key={i33}>
                      <button
                        onClick={o?.on}
                        style={{
                          minHeight: '56px',
                          borderRadius: '14px',
                          border: `2.5px solid ${o?.bd ?? ''}`,
                          background: o?.bg ?? '',
                          fontSize: '16px',
                          fontWeight: '700',
                          cursor: 'pointer',
                          textAlign: 'left',
                          padding: '0 16px',
                        }}
                      >
                        {t(o?.label)}
                      </button>
                    </Fragment>
                  ))}
                  <button
                    onClick={$.confirmDecline}
                    style={{
                      height: '60px',
                      border: 'none',
                      borderRadius: '18px',
                      background: $.declineBg ?? '',
                      color: '#fff',
                      fontSize: '18px',
                      fontWeight: '800',
                      cursor: 'pointer',
                    }}
                  >
                    Decline order
                  </button>
                </>
              ) : null}
              {$.sheetRxReject ? (
                <>
                  <span style={{ fontSize: '22px', fontWeight: '800' }}>Why reject the prescription?</span>
                  {each($.rxRejectOpts, (o, i34) => (
                    <Fragment key={i34}>
                      <button
                        onClick={o?.on}
                        style={{
                          minHeight: '56px',
                          borderRadius: '14px',
                          border: `2.5px solid ${o?.bd ?? ''}`,
                          background: o?.bg ?? '',
                          fontSize: '16px',
                          fontWeight: '700',
                          cursor: 'pointer',
                          textAlign: 'left',
                          padding: '0 16px',
                        }}
                      >
                        {t(o?.label)}
                      </button>
                    </Fragment>
                  ))}
                  <button
                    onClick={$.confirmRxReject}
                    style={{
                      height: '60px',
                      border: 'none',
                      borderRadius: '18px',
                      background: $.declineBg ?? '',
                      color: '#fff',
                      fontSize: '18px',
                      fontWeight: '800',
                      cursor: 'pointer',
                    }}
                  >
                    Reject and tell the customer
                  </button>
                </>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
      {$.hasToast ? (
        <>
          <div
            style={{
              position: 'absolute',
              left: '16px',
              right: '16px',
              bottom: '84px',
              zIndex: '50',
              display: 'flex',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                background: '#2A1C14',
                color: '#fff',
                borderRadius: '16px',
                padding: '14px 18px',
                fontSize: '15px',
                fontWeight: '700',
                lineHeight: '1.35',
                boxShadow: '0 10px 30px rgba(0,0,0,.25)',
                animation: 'vFade .2s',
                maxWidth: '420px',
              }}
            >
              {t($.toast)}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
