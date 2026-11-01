import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';

// Screen: Item issue chat
export default function ItemIssueChat({ $ }) {
  return (
    <div
      data-screen-label="Item issue chat"
      style={{
        position: 'absolute',
        inset: '0',
        display: 'flex',
        flexDirection: 'column',
        background: '#FAF9F7',
        paddingTop: '50px',
        boxSizing: 'border-box',
        animation: $.anim ?? '',
      }}
    >
      <div
        style={{
          height: '60px',
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '0 14px 0 6px',
          borderBottom: '1px solid #EEEBE7',
          background: '#fff',
        }}
      >
        <button
          onClick={$.back}
          aria-label="Back"
          style={{
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width="20"
            height="20"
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
        <div
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '12px',
            background: '#FFC83D',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '13px',
            fontWeight: '700',
            flex: 'none',
          }}
        >
          MT
        </div>
        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
          <span style={{ fontSize: '15.5px', fontWeight: '600' }}>{t($.iv?.store)}</span>
          <span style={{ fontSize: '12px', color: '#8A8784' }}>Order #{t($.iv?.key)}</span>
        </div>
        <span
          style={{
            height: '30px',
            padding: '0 11px',
            borderRadius: '999px',
            background: $.iv?.timerBg ?? '',
            color: $.iv?.timerFg ?? '',
            display: 'flex',
            alignItems: 'center',
            fontSize: '12.5px',
            fontWeight: '600',
            whiteSpace: 'nowrap',
          }}
        >
          {t($.iv?.timerText)}
        </span>
      </div>
      <div
        style={{
          flex: '1',
          overflow: 'auto',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div
          style={{
            alignSelf: 'center',
            maxWidth: '290px',
            background: '#FFF1C7',
            borderRadius: '14px',
            padding: '10px 14px',
            fontSize: '13.5px',
            lineHeight: '1.45',
            textAlign: 'center',
            color: '#5C4A15',
          }}
        >
          {t($.iv?.sysText)}
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: '#FFC83D',
              flex: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '10px',
              fontWeight: '700',
            }}
          >
            MT
          </div>
          <div
            style={{
              maxWidth: '250px',
              background: '#fff',
              border: '1px solid #EEEBE7',
              borderRadius: '18px 18px 18px 6px',
              padding: '10px 14px',
              fontSize: '14.5px',
              lineHeight: '1.45',
            }}
          >
            Sorry, chicken finished. We have beef or goat meat.
          </div>
        </div>
        <div style={{ marginLeft: '36px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span
            style={{
              fontSize: '12px',
              fontWeight: '600',
              color: '#8A8784',
              textTransform: 'uppercase',
              letterSpacing: '.05em',
            }}
          >
            Replacements offered
          </span>
          {each($.iv?.opts, (o, i24) => (
            <Fragment key={i24}>
              <button
                onClick={o?.pick}
                style={{
                  border: `2px solid ${o?.bd ?? ''}`,
                  background: '#fff',
                  borderRadius: '16px',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'border-color .15s',
                }}
              >
                <div
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    border: `2px solid ${o?.bd2 ?? ''}`,
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
                  }}
                >
                  <div
                    style={{ width: '9px', height: '9px', borderRadius: '50%', background: o?.dot ?? '' }}
                  ></div>
                </div>
                <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontSize: '15px', fontWeight: '600' }}>{t(o?.name)}</span>
                  <span style={{ fontSize: '12.5px', fontWeight: '500', color: o?.diffColor ?? '' }}>
                    {t(o?.diffText)}
                  </span>
                </div>
                <span style={{ fontSize: '16px', fontWeight: '700' }}>{t(o?.price)}</span>
              </button>
            </Fragment>
          ))}
        </div>
        {each($.iv?.chat, (m, i25) => (
          <Fragment key={i25}>
            <div style={{ display: 'flex', justifyContent: m?.justify ?? '', animation: 'wzFade .25s' }}>
              <div
                style={{
                  maxWidth: '250px',
                  background: m?.bg ?? '',
                  color: m?.fg ?? '',
                  border: `1px solid ${m?.bd ?? ''}`,
                  borderRadius: m?.radius ?? '',
                  padding: '10px 14px',
                  fontSize: '14.5px',
                  lineHeight: '1.45',
                }}
              >
                {t(m?.text)}
              </div>
            </div>
          </Fragment>
        ))}
        <div
          style={{
            alignSelf: 'center',
            display: 'flex',
            gap: '6px',
            alignItems: 'center',
            fontSize: '11.5px',
            color: '#A8A4A0',
            textAlign: 'center',
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="5" y="11" width="14" height="10" rx="2"></rect>
            <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
          </svg>
          Messages go through wheez. The store never sees your number.
        </div>
      </div>
      <div
        style={{
          flex: 'none',
          padding: '10px 16px 26px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          borderTop: '1px solid #EEEBE7',
          background: '#fff',
        }}
      >
        <button
          onClick={$.chooseRepl}
          style={{
            height: '50px',
            width: '100%',
            border: 'none',
            borderRadius: '12px',
            background: $.iv?.chooseBg ?? '',
            color: '#fff',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
          }}
        >
          {t($.iv?.chooseLabel)}
        </button>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={$.removeItem}
            style={{
              flex: '1',
              height: '46px',
              border: '1.5px solid #E6E3DF',
              borderRadius: '12px',
              background: '#fff',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
            }}
          >
            {'Remove item & refund'}
          </button>
          <button
            onClick={$.askCancel}
            style={{
              flex: '1',
              height: '46px',
              border: '1.5px solid #F4C7BC',
              borderRadius: '12px',
              background: '#fff',
              color: '#D9452B',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
            }}
          >
            Cancel order
          </button>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input
            value={$.chatText ?? ''}
            onChange={$.onChat}
            onKeyDown={$.chatKey}
            placeholder={$.iv?.placeholder ?? ''}
            style={{
              flex: '1',
              height: '44px',
              borderRadius: '999px',
              border: '1.5px solid #E6E3DF',
              padding: '0 16px',
              fontSize: '14.5px',
              outline: 'none',
              fontFamily: 'inherit',
            }}
          />
          <button
            onClick={$.sendChat}
            aria-label="Send"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              border: 'none',
              background: '#1E1E1E',
              color: '#fff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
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
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6"></path>
            </svg>
          </button>
        </div>
        <button
          onClick={$.shotForOrder}
          style={{
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: '500',
            color: '#8A8784',
            padding: '2px 0',
          }}
        >
          Update cart with a new screenshot instead
        </button>
      </div>
    </div>
  );
}
