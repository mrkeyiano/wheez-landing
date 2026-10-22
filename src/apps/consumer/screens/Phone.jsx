import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';
import Splash from './Splash';
import Onboarding from './Onboarding';
import SignUpPhone from './SignUpPhone';
import SignUpCode from './SignUpCode';
import AllowNotifications from './AllowNotifications';
import ChooseCartMethod from './ChooseCartMethod';
import ConnectApp from './ConnectApp';
import UploadScreenshot from './UploadScreenshot';
import ReadingCart from './ReadingCart';
import Quote from './Quote';
import UnderReview from './UnderReview';
import CouldntRead from './CouldntRead';
import Home from './Home';
import Cart from './Cart';
import Checkout from './Checkout';
import PayWithNovaPay from './PayWithNovaPay';
import PaymentReceived from './PaymentReceived';
import Tracking from './Tracking';
import Orders from './Orders';
import OrderDetails from './OrderDetails';
import CoverageCheck from './CoverageCheck';
import NotInYourArea from './NotInYourArea';
import CheckYourCart from './CheckYourCart';
import StoreNotOnWheez from './StoreNotOnWheez';
import DifferentBranch from './DifferentBranch';
import ItemIssueChat from './ItemIssueChat';
import ReviewTheChange from './ReviewTheChange';
import NovaPayTopUp from './NovaPayTopUp';
import ReportAProblem from './ReportAProblem';
import Profile from './Profile';

// Screen: Phone
export default function Phone({ $ }) {
  return (
    <div
      data-screen-label="Phone"
      style={{
        width: '390px',
        height: '844px',
        flex: 'none',
        position: 'relative',
        background: '#fff',
        borderRadius: '48px',
        overflow: 'hidden',
        boxShadow: '0 0 0 10px #161616,0 30px 80px rgba(0,0,0,.25)',
      }}
    >
      {$.on?.splash ? (
        <>
          <Splash $={$} />
        </>
      ) : null}
      {$.on?.onboard ? (
        <>
          <Onboarding $={$} />
        </>
      ) : null}
      {$.on?.phone ? (
        <>
          <SignUpPhone $={$} />
        </>
      ) : null}
      {$.on?.otp ? (
        <>
          <SignUpCode $={$} />
        </>
      ) : null}
      {$.on?.notify ? (
        <>
          <AllowNotifications $={$} />
        </>
      ) : null}
      {$.on?.method ? (
        <>
          <ChooseCartMethod $={$} />
        </>
      ) : null}
      {$.on?.connect ? (
        <>
          <ConnectApp $={$} />
        </>
      ) : null}
      {$.on?.upload ? (
        <>
          <UploadScreenshot $={$} />
        </>
      ) : null}
      {$.on?.reading ? (
        <>
          <ReadingCart $={$} />
        </>
      ) : null}
      {$.on?.quote ? (
        <>
          <Quote $={$} />
        </>
      ) : null}
      {$.on?.review ? (
        <>
          <UnderReview $={$} />
        </>
      ) : null}
      {$.on?.unreadable ? (
        <>
          <CouldntRead $={$} />
        </>
      ) : null}
      {$.on?.home ? (
        <>
          <Home $={$} />
        </>
      ) : null}
      {$.on?.cart ? (
        <>
          <Cart $={$} />
        </>
      ) : null}
      {$.on?.checkout ? (
        <>
          <Checkout $={$} />
        </>
      ) : null}
      {$.on?.pay ? (
        <>
          <PayWithNovaPay $={$} />
        </>
      ) : null}
      {$.on?.paid ? (
        <>
          <PaymentReceived $={$} />
        </>
      ) : null}
      {$.on?.tracking ? (
        <>
          <Tracking $={$} />
        </>
      ) : null}
      {$.on?.orders ? (
        <>
          <Orders $={$} />
        </>
      ) : null}
      {$.on?.orderDetail ? (
        <>
          <OrderDetails $={$} />
        </>
      ) : null}
      {$.on?.coverage ? (
        <>
          <CoverageCheck $={$} />
        </>
      ) : null}
      {$.on?.nocover ? (
        <>
          <NotInYourArea $={$} />
        </>
      ) : null}
      {$.on?.checkcart ? (
        <>
          <CheckYourCart $={$} />
        </>
      ) : null}
      {$.on?.notonwiz ? (
        <>
          <StoreNotOnWheez $={$} />
        </>
      ) : null}
      {$.on?.branch ? (
        <>
          <DifferentBranch $={$} />
        </>
      ) : null}
      {$.on?.issue ? (
        <>
          <ItemIssueChat $={$} />
        </>
      ) : null}
      {$.on?.issueSum ? (
        <>
          <ReviewTheChange $={$} />
        </>
      ) : null}
      {$.on?.topup ? (
        <>
          <NovaPayTopUp $={$} />
        </>
      ) : null}
      {$.on?.report ? (
        <>
          <ReportAProblem $={$} />
        </>
      ) : null}
      {$.on?.profile ? (
        <>
          <Profile $={$} />
        </>
      ) : null}
      <div
        style={{
          position: 'absolute',
          left: '0',
          right: '0',
          top: '0',
          height: '50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '6px 32px 0',
          boxSizing: 'border-box',
          fontSize: '15px',
          fontWeight: '600',
          zIndex: '30',
          pointerEvents: 'none',
        }}
      >
        <span>9:41</span>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '10px',
            transform: 'translateX(-50%)',
            width: '120px',
            height: '32px',
            borderRadius: '20px',
            background: '#111',
          }}
        ></div>
        <span style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
          <span style={{ width: '17px', height: '10px', borderRadius: '2px', background: '#1E1E1E' }}></span>
          <span
            style={{ width: '24px', height: '11px', borderRadius: '3px', border: '1.5px solid #1E1E1E' }}
          ></span>
        </span>
      </div>
      {$.showNav ? (
        <>
          <div
            style={{
              position: 'absolute',
              left: '0',
              right: '0',
              bottom: '0',
              height: '84px',
              background: '#fff',
              borderTop: '1px solid #F1EFEC',
              display: 'flex',
              justifyContent: 'space-around',
              paddingTop: '10px',
              boxSizing: 'border-box',
              zIndex: '20',
            }}
          >
            {each($.navItems, (n, i31) => (
              <Fragment key={i31}>
                <button
                  onClick={n?.onClick}
                  style={{
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                    width: '80px',
                    height: '50px',
                    color: n?.color ?? '',
                    fontSize: '11px',
                    fontWeight: n?.weight ?? '',
                    transition: 'color .15s',
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={n?.d}></path>
                  </svg>
                  {t(n?.label)}
                </button>
              </Fragment>
            ))}
          </div>
        </>
      ) : null}
      {$.hasBanner ? (
        <>
          <button
            onClick={$.bannerTap}
            style={{
              position: 'absolute',
              left: '10px',
              right: '10px',
              top: '50px',
              zIndex: '50',
              border: 'none',
              cursor: 'pointer',
              background: 'rgba(255,255,255,.96)',
              borderRadius: '22px',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              textAlign: 'left',
              boxShadow: '0 12px 36px rgba(0,0,0,.18)',
              animation: 'wzDown .35s cubic-bezier(.2,.8,.2,1)',
            }}
          >
            <img
              src="/assets/wheez-icon-red.png"
              alt="wheez"
              style={{ width: '40px', height: '40px', borderRadius: '11px', flex: 'none' }}
            />
            <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '12px',
                  color: '#8A8784',
                }}
              >
                <span>wheez</span>
                <span>now</span>
              </div>
              <div style={{ fontSize: '15px', fontWeight: '600' }}>{t($.bannerTitle)}</div>
              <div style={{ fontSize: '13.5px', lineHeight: '1.35', color: '#5C5955' }}>
                {t($.bannerBody)}
              </div>
            </div>
          </button>
        </>
      ) : null}
      {$.hasToast ? (
        <>
          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: '104px',
              transform: 'translateX(-50%)',
              zIndex: '60',
              background: '#1E1E1E',
              color: '#fff',
              padding: '12px 18px',
              borderRadius: '999px',
              fontSize: '14px',
              fontWeight: '500',
              whiteSpace: 'nowrap',
              animation: 'wzPop .25s ease both',
              pointerEvents: 'none',
            }}
          >
            {t($.toastText)}
          </div>
        </>
      ) : null}
      {$.sheetOpen ? (
        <>
          <div
            onClick={$.closeSheet}
            style={{
              position: 'absolute',
              inset: '0',
              zIndex: '40',
              background: 'rgba(20,16,10,.45)',
              animation: 'wzFade .2s',
            }}
          ></div>
          <div
            style={{
              position: 'absolute',
              left: '0',
              right: '0',
              bottom: '0',
              zIndex: '41',
              background: '#fff',
              borderRadius: '28px 28px 0 0',
              padding: '12px 24px 40px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              animation: 'wzUp .3s cubic-bezier(.2,.8,.2,1)',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '5px',
                borderRadius: '3px',
                background: '#E6E3DF',
                alignSelf: 'center',
              }}
            ></div>
            {$.sheetConnect ? (
              <>
                {$.cs?.idle ? (
                  <>
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                      <div
                        style={{
                          width: '52px',
                          height: '52px',
                          flex: 'none',
                          borderRadius: '15px',
                          background: $.cs?.logoBg ?? '',
                          position: 'relative',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          role="img"
                          aria-label={$.cs?.name}
                          style={{
                            position: 'absolute',
                            width: $.cs?.lw ?? '',
                            left: $.cs?.ll ?? '',
                            top: $.cs?.lt ?? '',
                            aspectRatio: $.cs?.ar ?? '',
                            backgroundImage: $.cs?.bgImg ?? '',
                            backgroundSize: '100% 100%',
                            clipPath: $.cs?.clip ?? '',
                          }}
                        ></div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        <span style={{ fontSize: '22px', fontWeight: '700' }}>
                          {'Connect '}
                          {t($.cs?.name)}
                        </span>
                        <span style={{ fontSize: '14px', color: '#8A8784' }}>
                          Sign in once. We'll find your carts.
                        </span>
                      </div>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                        fontSize: '14.5px',
                        lineHeight: '1.45',
                        color: '#5C5955',
                      }}
                    >
                      <span>• We read the carts you haven't paid for yet.</span>
                      <span>
                        {'• We never place orders or pay on '}
                        {t($.cs?.name)}.
                      </span>
                      <span>• Disconnect any time from your profile.</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <button
                        onClick={$.cxStart}
                        style={{
                          height: '56px',
                          width: '100%',
                          border: 'none',
                          borderRadius: '12px',
                          background: '#F2622E',
                          color: '#fff',
                          fontSize: '17px',
                          fontWeight: '500',
                          cursor: 'pointer',
                        }}
                        className="scp3"
                      >
                        {'Continue to '}
                        {t($.cs?.name)}
                      </button>
                      <button
                        onClick={$.closeSheet}
                        style={{
                          height: '48px',
                          width: '100%',
                          border: 'none',
                          background: 'none',
                          fontSize: '15px',
                          fontWeight: '500',
                          cursor: 'pointer',
                          color: '#8A8784',
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : null}
                {$.cs?.phone ? (
                  <>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                        animation: 'wzFade .2s',
                      }}
                    >
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <div
                          style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '12px',
                            background: $.cs?.logoBg ?? '',
                            position: 'relative',
                            overflow: 'hidden',
                            flex: 'none',
                          }}
                        >
                          <div
                            style={{
                              position: 'absolute',
                              width: $.cs?.lw ?? '',
                              left: $.cs?.ll ?? '',
                              top: $.cs?.lt ?? '',
                              aspectRatio: $.cs?.ar ?? '',
                              backgroundImage: $.cs?.bgImg ?? '',
                              backgroundSize: '100% 100%',
                              clipPath: $.cs?.clip ?? '',
                            }}
                          ></div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <span style={{ fontSize: '20px', fontWeight: '700' }}>
                            {'Link your '}
                            {t($.cs?.name)}
                            {' account'}
                          </span>
                          <span style={{ fontSize: '13px', color: '#8A8784' }}>
                            {'Use the number on your '}
                            {t($.cs?.name)}
                            {' account.'}
                          </span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <div
                          style={{
                            height: '56px',
                            padding: '0 14px',
                            borderRadius: '12px',
                            background: '#F7F6F3',
                            display: 'flex',
                            alignItems: 'center',
                            fontSize: '16px',
                            fontWeight: '600',
                          }}
                        >
                          +234
                        </div>
                        <div
                          style={{
                            flex: '1',
                            height: '56px',
                            padding: '0 14px',
                            borderRadius: '12px',
                            border: `1.5px solid ${$.cs?.phoneBd ?? ''}`,
                            display: 'flex',
                            alignItems: 'center',
                            transition: 'border-color .2s',
                          }}
                        >
                          <input
                            value={$.cxPhone ?? ''}
                            onChange={$.onCxPhone}
                            inputMode="numeric"
                            placeholder="803 412 7765"
                            autoFocus={true}
                            style={{
                              width: '100%',
                              border: 'none',
                              outline: 'none',
                              background: 'transparent',
                              fontSize: '16px',
                              fontWeight: '600',
                            }}
                          />
                        </div>
                      </div>
                      <button
                        onClick={$.cxSend}
                        style={{
                          height: '56px',
                          width: '100%',
                          border: 'none',
                          borderRadius: '12px',
                          background: $.cs?.sendBg ?? '',
                          color: '#fff',
                          fontSize: '17px',
                          fontWeight: '500',
                          cursor: 'pointer',
                        }}
                      >
                        {'Send '}
                        {t($.cs?.name)}
                        {' code'}
                      </button>
                      <span
                        style={{ fontSize: '12px', lineHeight: '1.5', color: '#8A8784', textAlign: 'center' }}
                      >
                        {t($.cs?.name)}
                        {" will text you a 6-digit code to confirm it's you."}
                      </span>
                    </div>
                  </>
                ) : null}
                {$.cs?.otp ? (
                  <>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                        animation: 'wzFade .2s',
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '20px', fontWeight: '700' }}>
                          {'Enter the '}
                          {t($.cs?.name)}
                          {' code'}
                        </span>
                        <span style={{ fontSize: '13px', color: '#8A8784' }}>
                          {'Sent by '}
                          {t($.cs?.name)}
                          {' to +234 '}
                          {t($.cs?.phoneFmt)}
                        </span>
                      </div>
                      <div style={{ position: 'relative', display: 'flex', gap: '8px' }}>
                        {each($.cs?.boxes, (b, i32) => (
                          <Fragment key={i32}>
                            <div
                              style={{
                                flex: '1',
                                height: '56px',
                                borderRadius: '12px',
                                background: '#F7F6F3',
                                border: `1.5px solid ${b?.bd ?? ''}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '22px',
                                fontWeight: '600',
                                transition: 'border-color .15s',
                              }}
                            >
                              {t(b?.ch)}
                            </div>
                          </Fragment>
                        ))}
                        <input
                          value={$.cxCode ?? ''}
                          onChange={$.onCxCode}
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          autoFocus={true}
                          style={{
                            position: 'absolute',
                            inset: '0',
                            width: '100%',
                            height: '100%',
                            opacity: '0',
                            fontSize: '16px',
                            border: 'none',
                            cursor: 'pointer',
                          }}
                        />
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <button
                          onClick={$.cxBack}
                          style={{
                            border: 'none',
                            background: 'none',
                            cursor: 'pointer',
                            padding: '8px 0',
                            fontSize: '14px',
                            fontWeight: '500',
                            color: '#8A8784',
                          }}
                        >
                          Change number
                        </button>
                        <button
                          onClick={$.cxResend}
                          style={{
                            border: 'none',
                            background: 'none',
                            cursor: 'pointer',
                            padding: '8px 0',
                            fontSize: '14px',
                            fontWeight: '600',
                            color: '#F2622E',
                          }}
                        >
                          Resend code
                        </button>
                      </div>
                      {$.demoTools ? (
                        <span style={{ fontSize: '12px', color: '#A8A4A0', textAlign: 'center' }}>
                          demo: any 6 digits
                        </span>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {$.cs?.loading ? (
                  <>
                    <div
                      style={{
                        height: '240px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '20px',
                        animation: 'wzFade .2s',
                      }}
                    >
                      <div
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '50%',
                          border: '3px solid #FDE3D8',
                          borderTopColor: '#F2622E',
                          animation: 'wzspin .9s linear infinite',
                        }}
                      ></div>
                      <div style={{ fontSize: '17px', color: '#5C5955' }}>
                        {'Linking your '}
                        {t($.cs?.name)}
                        {' account…'}
                      </div>
                    </div>
                  </>
                ) : null}
                {$.cs?.success ? (
                  <>
                    <div
                      style={{
                        height: '240px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '16px',
                        animation: 'wzFade .2s',
                      }}
                    >
                      <div
                        style={{
                          width: '72px',
                          height: '72px',
                          borderRadius: '50%',
                          background: '#5DAA7D',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <svg
                          width="34"
                          height="34"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m5 12.5 4.5 4.5L19 7.5"></path>
                        </svg>
                      </div>
                      <div style={{ fontSize: '22px', fontWeight: '700' }}>
                        {t($.cs?.name)}
                        {' connected'}
                      </div>
                      <div style={{ fontSize: '15px', color: '#8A8784' }}>{t($.cs?.foundText)}</div>
                    </div>
                  </>
                ) : null}
              </>
            ) : null}
            {$.sheetAddress ? (
              <>
                <span style={{ fontSize: '22px', fontWeight: '700' }}>{t($.addrTitle)}</span>
                {$.addrForm ? (
                  <>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                        animation: 'wzFade .2s',
                      }}
                    >
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {each($.addrLabels, (l, i33) => (
                          <Fragment key={i33}>
                            <button
                              onClick={l?.onClick}
                              style={{
                                height: '38px',
                                padding: '0 16px',
                                borderRadius: '999px',
                                border: `1.5px solid ${l?.bd ?? ''}`,
                                background: l?.bg ?? '',
                                fontSize: '14px',
                                fontWeight: '500',
                                cursor: 'pointer',
                              }}
                            >
                              {t(l?.label)}
                            </button>
                          </Fragment>
                        ))}
                      </div>
                      {$.addrOther ? (
                        <>
                          <input
                            value={$.newLabel ?? ''}
                            onChange={$.onNewLabel}
                            placeholder="Label, e.g. Mum's place"
                            style={{
                              height: '52px',
                              borderRadius: '12px',
                              border: '1.5px solid #E6E3DF',
                              padding: '0 14px',
                              fontSize: '15px',
                              outline: 'none',
                            }}
                          />
                        </>
                      ) : null}
                      <input
                        value={$.newLine ?? ''}
                        onChange={$.onNewLine}
                        placeholder="Street address, area"
                        autoFocus={true}
                        style={{
                          height: '52px',
                          borderRadius: '12px',
                          border: '1.5px solid #F2622E',
                          padding: '0 14px',
                          fontSize: '15px',
                          outline: 'none',
                        }}
                      />
                      <input
                        value={$.newNote ?? ''}
                        onChange={$.onNewNote}
                        placeholder="Landmark or directions (optional)"
                        style={{
                          height: '52px',
                          borderRadius: '12px',
                          border: '1.5px solid #E6E3DF',
                          padding: '0 14px',
                          fontSize: '15px',
                          outline: 'none',
                        }}
                      />
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                          onClick={$.cancelAddr}
                          style={{
                            height: '52px',
                            padding: '0 20px',
                            borderRadius: '12px',
                            border: '1.5px solid #E6E3DF',
                            background: '#fff',
                            fontSize: '15px',
                            fontWeight: '500',
                            cursor: 'pointer',
                          }}
                        >
                          Cancel
                        </button>
                        <button
                          onClick={$.saveAddr}
                          style={{
                            flex: '1',
                            height: '52px',
                            border: 'none',
                            borderRadius: '12px',
                            background: $.saveAddrBg ?? '',
                            color: '#fff',
                            fontSize: '16px',
                            fontWeight: '500',
                            cursor: 'pointer',
                          }}
                        >
                          Save address
                        </button>
                      </div>
                    </div>
                  </>
                ) : null}
                {$.addrList ? (
                  <>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {each($.addresses, (a, i34) => (
                        <Fragment key={i34}>
                          <button
                            onClick={a?.onClick}
                            style={{
                              border: `1.5px solid ${a?.ring ?? ''}`,
                              background: '#fff',
                              borderRadius: '16px',
                              padding: '14px 16px',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '12px',
                              cursor: 'pointer',
                              textAlign: 'left',
                            }}
                          >
                            <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                              <span style={{ fontSize: '15px', fontWeight: '600' }}>{t(a?.label)}</span>
                              <span style={{ fontSize: '13px', color: '#8A8784' }}>{t(a?.line)}</span>
                            </div>
                            <div
                              style={{
                                width: '22px',
                                height: '22px',
                                borderRadius: '50%',
                                border: `2px solid ${a?.ring ?? ''}`,
                                boxSizing: 'border-box',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <div
                                style={{
                                  width: '10px',
                                  height: '10px',
                                  borderRadius: '50%',
                                  background: a?.dot ?? '',
                                }}
                              ></div>
                            </div>
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    <button
                      onClick={$.openAddrForm}
                      style={{
                        height: '54px',
                        borderRadius: '16px',
                        border: '1.5px dashed #E4C77A',
                        background: '#FFF8E6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        fontSize: '15px',
                        fontWeight: '600',
                        cursor: 'pointer',
                      }}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      >
                        <path d="M12 5v14M5 12h14"></path>
                      </svg>
                      Add new address
                    </button>
                  </>
                ) : null}
              </>
            ) : null}
            {$.sheetSoon ? (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <span
                    style={{
                      alignSelf: 'flex-start',
                      height: '26px',
                      padding: '0 10px',
                      borderRadius: '999px',
                      background: '#F3F1EE',
                      color: '#8A8784',
                      display: 'flex',
                      alignItems: 'center',
                      fontSize: '12px',
                      fontWeight: '600',
                    }}
                  >
                    Coming soon
                  </span>
                  <span style={{ fontSize: '22px', fontWeight: '700' }}>Connecting apps is on the way</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.5', color: '#5C5955' }}>
                    We're working on this. For now, upload a screenshot of your cart, it only takes a few
                    seconds.
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <button
                    onClick={$.soonUpload}
                    style={{
                      height: '56px',
                      width: '100%',
                      border: 'none',
                      borderRadius: '12px',
                      background: '#F2622E',
                      color: '#fff',
                      fontSize: '17px',
                      fontWeight: '500',
                      cursor: 'pointer',
                    }}
                    className="scp3 scp2"
                  >
                    Upload a screenshot
                  </button>
                  <button
                    onClick={$.closeSheet}
                    style={{
                      height: '48px',
                      width: '100%',
                      border: 'none',
                      background: 'none',
                      fontSize: '15px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      color: '#5C5955',
                    }}
                  >
                    Close
                  </button>
                </div>
              </>
            ) : null}
            {$.sheetFee ? (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <span style={{ fontSize: '22px', fontWeight: '700' }}>About the delivery fee</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.5', color: '#5C5955' }}>
                    Delivery fee depends on distance, time and weather.
                  </span>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      fontSize: '14.5px',
                      lineHeight: '1.45',
                      color: '#5C5955',
                    }}
                  >
                    <span>• Distance from the store to you</span>
                    <span>• Busy times, like lunch and evenings</span>
                    <span>• Rain, when fewer riders are out</span>
                  </div>
                  <span style={{ fontSize: '13px', color: '#8A8784' }}>
                    You always see the final fee before you pay.
                  </span>
                </div>
                <button
                  onClick={$.closeSheet}
                  style={{
                    height: '56px',
                    width: '100%',
                    border: 'none',
                    borderRadius: '12px',
                    background: '#F2622E',
                    color: '#fff',
                    fontSize: '17px',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  Got it
                </button>
              </>
            ) : null}
            {$.sheetCancel ? (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <span style={{ fontSize: '22px', fontWeight: '700' }}>Cancel this order?</span>
                  <span style={{ fontSize: '15px', lineHeight: '1.5', color: '#5C5955' }}>
                    {"You'll get a full refund of "}
                    {t($.cancelAmt)}. Your refund is sent back via Nova Pay.
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <button
                    onClick={$.confirmCancel}
                    style={{
                      height: '56px',
                      width: '100%',
                      border: 'none',
                      borderRadius: '12px',
                      background: '#D9452B',
                      color: '#fff',
                      fontSize: '17px',
                      fontWeight: '500',
                      cursor: 'pointer',
                    }}
                  >
                    Cancel order
                  </button>
                  <button
                    onClick={$.closeSheet}
                    style={{
                      height: '48px',
                      width: '100%',
                      border: 'none',
                      background: 'none',
                      fontSize: '15px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      color: '#5C5955',
                    }}
                  >
                    Keep my order
                  </button>
                </div>
              </>
            ) : null}
            {$.sheetNova ? (
              <>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  <div
                    role="img"
                    aria-label="Nova Pay"
                    style={{
                      width: '84px',
                      height: '52px',
                      borderRadius: '15px',
                      background: '#F5F6F8 url(/assets/nova.png) center/88% auto no-repeat',
                      flex: 'none',
                      border: '1px solid #ECEEF2',
                      boxSizing: 'border-box',
                    }}
                  ></div>
                  <span style={{ fontSize: '22px', fontWeight: '700' }}>How Nova Pay works</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', gap: '14px' }}>
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        flex: 'none',
                        borderRadius: '50%',
                        background: '#FFC83D',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '14px',
                        fontWeight: '700',
                      }}
                    >
                      1
                    </span>
                    <span style={{ fontSize: '15px', lineHeight: '1.45', color: '#5C5955' }}>
                      Nova Pay creates an account just for this order.
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '14px' }}>
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        flex: 'none',
                        borderRadius: '50%',
                        background: '#FFC83D',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '14px',
                        fontWeight: '700',
                      }}
                    >
                      2
                    </span>
                    <span style={{ fontSize: '15px', lineHeight: '1.45', color: '#5C5955' }}>
                      Transfer the exact amount from any bank app within 30 minutes.
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '14px' }}>
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        flex: 'none',
                        borderRadius: '50%',
                        background: '#FFC83D',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '14px',
                        fontWeight: '700',
                      }}
                    >
                      3
                    </span>
                    <span style={{ fontSize: '15px', lineHeight: '1.45', color: '#5C5955' }}>
                      We confirm instantly. Refunds always go back via Nova Pay.
                    </span>
                  </div>
                </div>
                <button
                  onClick={$.closeSheet}
                  style={{
                    height: '56px',
                    width: '100%',
                    border: 'none',
                    borderRadius: '12px',
                    background: '#1E1E1E',
                    color: '#fff',
                    fontSize: '17px',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  Got it
                </button>
              </>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}
