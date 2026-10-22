import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';
import Login from './Login';
import OTP from './OTP';
import StaffPicker from './StaffPicker';
import ApplicationStatus from './ApplicationStatus';
import Orders from './Orders';
import Items from './Items';
import Earnings from './Earnings';
import More from './More';
import ItemIssue from './ItemIssue';
import OrderDetail from './OrderDetail';
import PrescriptionCheck from './PrescriptionCheck';
import OrderHistory from './OrderHistory';
import Performance from './Performance';
import Promotions from './Promotions';
import Reviews from './Reviews';
import StoreSettings from './StoreSettings';
import Support from './Support';
import SupportChat from './SupportChat';
import Notifications from './Notifications';
import NewOrderAlert from './NewOrderAlert';
import MissedOrder from './MissedOrder';

// Screen: Vendor app
export default function VendorApp({ $ }) {
  return (
    <div
      data-screen-label="Vendor app"
      style={{
        width: '390px',
        height: '844px',
        borderRadius: '44px',
        background: '#fff',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 30px 80px rgba(0,0,0,.18)',
        display: 'flex',
        flexDirection: 'column',
        flex: 'none',
      }}
    >
      <div
        style={{
          height: '44px',
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 28px',
          fontSize: '14px',
          fontWeight: '600',
        }}
      >
        <span>9:41</span>
        <span style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <span style={{ width: '18px', height: '10px', borderRadius: '2px', background: '#1E1E1E' }}></span>
          <span
            style={{
              width: '24px',
              height: '11px',
              borderRadius: '3px',
              border: '1.5px solid #1E1E1E',
              boxSizing: 'border-box',
              padding: '1px',
            }}
          >
            <span
              style={{
                display: 'block',
                width: '70%',
                height: '100%',
                background: '#1E1E1E',
                borderRadius: '1px',
              }}
            ></span>
          </span>
        </span>
      </div>
      {$.authLogin ? (
        <>
          <Login $={$} />
        </>
      ) : null}
      {$.authOtp ? (
        <>
          <OTP $={$} />
        </>
      ) : null}
      {$.authStaff ? (
        <>
          <StaffPicker $={$} />
        </>
      ) : null}
      {$.authPending ? (
        <>
          <ApplicationStatus $={$} />
        </>
      ) : null}
      {$.tabOrders ? (
        <>
          <Orders $={$} />
        </>
      ) : null}
      {$.tabItems ? (
        <>
          <Items $={$} />
        </>
      ) : null}
      {$.tabEarn ? (
        <>
          <Earnings $={$} />
        </>
      ) : null}
      {$.tabMore ? (
        <>
          <More $={$} />
        </>
      ) : null}
      {$.vIssue ? (
        <>
          <ItemIssue $={$} />
        </>
      ) : null}
      {$.vDetail ? (
        <>
          <OrderDetail $={$} />
        </>
      ) : null}
      {$.vRx ? (
        <>
          <PrescriptionCheck $={$} />
        </>
      ) : null}
      {$.vHist ? (
        <>
          <OrderHistory $={$} />
        </>
      ) : null}
      {$.vPerf ? (
        <>
          <Performance $={$} />
        </>
      ) : null}
      {$.vPromos ? (
        <>
          <Promotions $={$} />
        </>
      ) : null}
      {$.vReviews ? (
        <>
          <Reviews $={$} />
        </>
      ) : null}
      {$.vSettings ? (
        <>
          <StoreSettings $={$} />
        </>
      ) : null}
      {$.vSupport ? (
        <>
          <Support $={$} />
        </>
      ) : null}
      {$.vChat ? (
        <>
          <SupportChat $={$} />
        </>
      ) : null}
      {$.vInbox ? (
        <>
          <Notifications $={$} />
        </>
      ) : null}
      {$.showNav ? (
        <>
          <div
            style={{
              height: '78px',
              flex: 'none',
              borderTop: '1px solid #EEEBE7',
              display: 'flex',
              padding: '0 8px 14px',
              background: '#fff',
            }}
          >
            {each($.navItems, (n, i46) => (
              <Fragment key={i46}>
                <button
                  onClick={n?.pick}
                  style={{
                    flex: '1',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    color: n?.color ?? '',
                    position: 'relative',
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={n?.d}></path>
                  </svg>
                  <span style={{ fontSize: '12px', fontWeight: n?.w ?? '' }}>{t(n?.label)}</span>
                  {n?.badge ? (
                    <>
                      <span
                        style={{
                          position: 'absolute',
                          top: '12px',
                          left: 'calc(50% + 8px)',
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          background: '#F0A43A',
                          animation: 'vPulse 1s infinite',
                        }}
                      ></span>
                    </>
                  ) : null}
                </button>
              </Fragment>
            ))}
          </div>
        </>
      ) : null}
      {$.hasAlert ? (
        <>
          <NewOrderAlert $={$} />
        </>
      ) : null}
      {$.hasMissed ? (
        <>
          <MissedOrder $={$} />
        </>
      ) : null}
      {$.sheetOpen ? (
        <>
          <div
            onClick={$.closeSheet}
            style={{
              position: 'absolute',
              inset: '0',
              zIndex: '60',
              background: 'rgba(20,16,10,.45)',
              animation: 'vFade .2s',
            }}
          ></div>
          <div
            style={{
              position: 'absolute',
              left: '0',
              right: '0',
              bottom: '0',
              zIndex: '61',
              background: '#fff',
              borderRadius: '28px 28px 0 0',
              padding: '12px 22px 34px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              animation: 'vUp .28s cubic-bezier(.2,.8,.2,1)',
              maxHeight: '80%',
              overflow: 'auto',
              boxSizing: 'border-box',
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
            {$.shDecline ? (
              <>
                <span style={{ fontSize: '21px', fontWeight: '800' }}>{t($.shDeclineTitle)}</span>
                {each($.reasons, (r, i49) => (
                  <Fragment key={i49}>
                    <button
                      onClick={r?.pick}
                      style={{
                        height: '54px',
                        border: '1.5px solid #E6E3DF',
                        borderRadius: '14px',
                        background: '#fff',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        textAlign: 'left',
                        padding: '0 16px',
                      }}
                    >
                      {t(r?.r)}
                    </button>
                  </Fragment>
                ))}
                <span style={{ fontSize: '12.5px', color: '#8A8784' }}>
                  The customer is refunded straight away via Nova Pay.
                </span>
              </>
            ) : null}
            {$.shBreak ? (
              <>
                <span style={{ fontSize: '21px', fontWeight: '800' }}>Payment breakdown</span>
                <div style={{ display: 'flex', flexDirection: 'column', fontSize: '15px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '12px 0',
                      borderBottom: '1px solid #F1EFEC',
                    }}
                  >
                    <span style={{ color: '#5C5955' }}>Items at your delivery-app prices</span>
                    <span>{t($.bk?.gross)}</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '12px 0',
                      borderBottom: '1px solid #F1EFEC',
                    }}
                  >
                    <span style={{ color: '#5C5955' }}>wheez commission</span>
                    <span>{t($.bk?.comm)}</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '12px 0',
                      fontWeight: '800',
                      fontSize: '17px',
                    }}
                  >
                    <span>You receive</span>
                    <span>{t($.bk?.recv)}</span>
                  </div>
                </div>
                <span style={{ fontSize: '12.5px', color: '#8A8784', lineHeight: '1.45' }}>
                  Already paid by the customer. Paid out to you via Nova Pay on your payout schedule.
                </span>
                <button
                  onClick={$.closeSheet}
                  style={{
                    height: '54px',
                    border: 'none',
                    borderRadius: '14px',
                    background: '#1E1E1E',
                    color: '#fff',
                    fontSize: '16px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  Got it
                </button>
              </>
            ) : null}
            {$.shClosed ? (
              <>
                <span style={{ fontSize: '21px', fontWeight: '800' }}>Reopen when?</span>
                {each($.reopenOpts, (r, i50) => (
                  <Fragment key={i50}>
                    <button
                      onClick={r?.pick}
                      style={{
                        height: '54px',
                        border: '1.5px solid #E6E3DF',
                        borderRadius: '14px',
                        background: '#fff',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        textAlign: 'left',
                        padding: '0 16px',
                      }}
                    >
                      {t(r?.o)}
                    </button>
                  </Fragment>
                ))}
              </>
            ) : null}
            {$.shBranch ? (
              <>
                <span style={{ fontSize: '21px', fontWeight: '800' }}>Switch branch</span>
                {each($.branches, (b, i51) => (
                  <Fragment key={i51}>
                    <button
                      onClick={b?.pick}
                      style={{
                        height: '56px',
                        border: `2px solid ${b?.ring ?? ''}`,
                        borderRadius: '14px',
                        background: '#fff',
                        fontSize: '16px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        textAlign: 'left',
                        padding: '0 16px',
                      }}
                    >
                      {t($.homeStore?.name)}
                      {' · '}
                      {t(b?.b)}
                    </button>
                  </Fragment>
                ))}
              </>
            ) : null}
            {$.shAdd ? (
              <>
                <span style={{ fontSize: '21px', fontWeight: '800' }}>Add an item</span>
                <input
                  value={$.addName ?? ''}
                  onChange={$.onAddName}
                  placeholder="Item name"
                  style={{
                    height: '52px',
                    borderRadius: '12px',
                    border: '1.5px solid #E6E3DF',
                    padding: '0 14px',
                    fontSize: '15px',
                    outline: 'none',
                  }}
                />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {each($.addCats, (c, i52) => (
                    <Fragment key={i52}>
                      <button
                        onClick={c?.pick}
                        style={{
                          height: '36px',
                          padding: '0 12px',
                          borderRadius: '999px',
                          border: 'none',
                          background: c?.bg ?? '',
                          color: c?.fg ?? '',
                          fontSize: '13px',
                          fontWeight: '700',
                          cursor: 'pointer',
                        }}
                      >
                        {t(c?.label)}
                      </button>
                    </Fragment>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    value={$.newCat ?? ''}
                    onChange={$.onNewCat}
                    placeholder="New category, e.g. Soups"
                    style={{
                      flex: '1',
                      minWidth: '0',
                      height: '44px',
                      borderRadius: '12px',
                      border: '1.5px dashed #D6D2CD',
                      padding: '0 14px',
                      fontSize: '14px',
                      outline: 'none',
                    }}
                  />
                  <button
                    onClick={$.saveCat}
                    style={{
                      height: '44px',
                      padding: '0 14px',
                      border: '1.5px solid #1E1E1E',
                      borderRadius: '12px',
                      background: '#fff',
                      fontSize: '13.5px',
                      fontWeight: '700',
                      cursor: 'pointer',
                    }}
                  >
                    Add
                  </button>
                </div>
                <input
                  value={$.addPrice ?? ''}
                  onChange={$.onAddPrice}
                  inputMode="numeric"
                  placeholder="Price on your delivery app (₦)"
                  style={{
                    height: '52px',
                    borderRadius: '12px',
                    border: '1.5px solid #E6E3DF',
                    padding: '0 14px',
                    fontSize: '15px',
                    outline: 'none',
                  }}
                />
                {$.hasAddPreview ? (
                  <>
                    <span style={{ fontSize: '14px', fontWeight: '700', color: '#1F7A45' }}>
                      {t($.addPreview)}
                    </span>
                  </>
                ) : null}
                <button
                  onClick={$.saveItem}
                  style={{
                    height: '56px',
                    border: 'none',
                    borderRadius: '14px',
                    background: '#F2622E',
                    color: '#fff',
                    fontSize: '17px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  Save item
                </button>
              </>
            ) : null}
            {$.shCat ? (
              <>
                <span style={{ fontSize: '21px', fontWeight: '800' }}>New category</span>
                <span style={{ fontSize: '14px', lineHeight: '1.45', color: '#5C5955' }}>
                  {'Group your items the way your kitchen thinks about them. You have '}
                  {t($.catCount)}.
                </span>
                <input
                  value={$.newCat ?? ''}
                  onChange={$.onNewCat}
                  placeholder="e.g. Soups, Breakfast, Small chops"
                  autoFocus={true}
                  style={{
                    height: '52px',
                    borderRadius: '12px',
                    border: '1.5px solid #E6E3DF',
                    padding: '0 14px',
                    fontSize: '15px',
                    outline: 'none',
                  }}
                />
                <button
                  onClick={$.saveCat}
                  style={{
                    height: '56px',
                    border: 'none',
                    borderRadius: '14px',
                    background: '#F2622E',
                    color: '#fff',
                    fontSize: '17px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  Add category
                </button>
              </>
            ) : null}
            {$.shBank ? (
              <>
                <span style={{ fontSize: '21px', fontWeight: '800' }}>Change bank account</span>
                {$.bank1 ? (
                  <>
                    <input
                      value={$.bankAcct ?? ''}
                      onChange={$.onBankAcct}
                      inputMode="numeric"
                      placeholder="10-digit account number"
                      style={{
                        height: '52px',
                        borderRadius: '12px',
                        border: '1.5px solid #E6E3DF',
                        padding: '0 14px',
                        fontSize: '16px',
                        outline: 'none',
                      }}
                    />
                    {$.hasBankHint ? (
                      <>
                        <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#1F7A45' }}>
                          {'Access Bank · '}
                          {t($.bankHint)}
                        </span>
                      </>
                    ) : null}
                    <button
                      onClick={$.bankNext}
                      style={{
                        height: '56px',
                        border: 'none',
                        borderRadius: '14px',
                        background: '#F2622E',
                        color: '#fff',
                        fontSize: '17px',
                        fontWeight: '700',
                        cursor: 'pointer',
                      }}
                    >
                      Continue
                    </button>
                  </>
                ) : null}
                {$.bank2 ? (
                  <>
                    <span style={{ fontSize: '14px', color: '#5C5955' }}>
                      Enter the code sent to the owner's phone.
                    </span>
                    <input
                      value={$.bankCode ?? ''}
                      onChange={$.onBankCode}
                      inputMode="numeric"
                      placeholder="6-digit code"
                      style={{
                        height: '52px',
                        borderRadius: '12px',
                        border: '1.5px solid #E6E3DF',
                        padding: '0 14px',
                        fontSize: '18px',
                        letterSpacing: '.2em',
                        outline: 'none',
                      }}
                    />
                    <button
                      onClick={$.bankVerify}
                      style={{
                        height: '56px',
                        border: 'none',
                        borderRadius: '14px',
                        background: '#F2622E',
                        color: '#fff',
                        fontSize: '17px',
                        fontWeight: '700',
                        cursor: 'pointer',
                      }}
                    >
                      Verify and save
                    </button>
                  </>
                ) : null}
              </>
            ) : null}
            {$.shDispute ? (
              <>
                <span style={{ fontSize: '21px', fontWeight: '800' }}>Dispute this refund</span>
                <span style={{ fontSize: '14px', lineHeight: '1.45', color: '#5C5955' }}>
                  Add your packing photo or anything that shows the order was complete.
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {each($.dPhotos, (p, i53) => (
                    <Fragment key={i53}>
                      <div
                        style={{ width: '76px', height: '76px', borderRadius: '14px', background: '#5DAA7D' }}
                      ></div>
                    </Fragment>
                  ))}
                  <button
                    onClick={$.dAdd}
                    style={{
                      width: '76px',
                      height: '76px',
                      borderRadius: '14px',
                      border: '1.5px dashed #D6D2CD',
                      background: '#fff',
                      fontSize: '12px',
                      fontWeight: '700',
                      cursor: 'pointer',
                    }}
                  >
                    + Photo
                  </button>
                </div>
                <button
                  onClick={$.dSubmit}
                  style={{
                    height: '56px',
                    border: 'none',
                    borderRadius: '14px',
                    background: '#1E1E1E',
                    color: '#fff',
                    fontSize: '17px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  Submit dispute
                </button>
              </>
            ) : null}
            {$.shCancelled ? (
              <>
                <span
                  style={{
                    height: '28px',
                    alignSelf: 'flex-start',
                    padding: '0 12px',
                    borderRadius: '999px',
                    background: '#FDE3D8',
                    color: '#B5321C',
                    display: 'flex',
                    alignItems: 'center',
                    fontSize: '12.5px',
                    fontWeight: '800',
                  }}
                >
                  #{t($.cancelledId)}
                </span>
                <span style={{ fontSize: '22px', lineHeight: '1.2', fontWeight: '800' }}>
                  wheez cancelled this order. Stop preparing.
                </span>
                <span style={{ fontSize: '14.5px', lineHeight: '1.5', color: '#5C5955' }}>
                  You'll be paid for food already prepared if support confirms it. Keep the food aside for 30
                  minutes.
                </span>
                <button
                  onClick={$.closeSheet}
                  style={{
                    height: '56px',
                    border: 'none',
                    borderRadius: '14px',
                    background: '#1E1E1E',
                    color: '#fff',
                    fontSize: '17px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  OK, stopped
                </button>
              </>
            ) : null}
          </div>
        </>
      ) : null}
      {$.hasToast ? (
        <>
          <div
            style={{
              position: 'absolute',
              left: '20px',
              right: '20px',
              bottom: '96px',
              zIndex: '80',
              background: '#1E1E1E',
              color: '#fff',
              borderRadius: '14px',
              padding: '13px 16px',
              fontSize: '14.5px',
              fontWeight: '500',
              textAlign: 'center',
              animation: 'vFade .2s',
            }}
          >
            {t($.toastText)}
          </div>
        </>
      ) : null}
    </div>
  );
}
