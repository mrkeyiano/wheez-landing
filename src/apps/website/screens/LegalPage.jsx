import { Fragment } from 'react';
import { t, each } from '../../../runtime/template';
import { VENDOR_TERMS } from '../legal/vendorTerms';

// `**x**` marks bold in the legal copy.
function inline(text) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

const TABLE_CELL = { padding: '10px 12px', border: '1px solid #E6DFD0', textAlign: 'left', verticalAlign: 'top' };

function Block({ b }) {
  if (b.type === 'p') return <p style={{ margin: '0' }}>{inline(b.text)}</p>;
  if (b.type === 'ol' || b.type === 'ul') {
    const List = b.type;
    return (
      <List style={{ margin: '0', paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {b.items.map((it, i) => (
          <li key={i}>{inline(it)}</li>
        ))}
      </List>
    );
  }
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: '15px', lineHeight: '1.5' }}>
        <thead>
          <tr>
            {b.head.map((h, i) => (
              <th key={i} style={{ ...TABLE_CELL, background: '#F7F2E9', fontWeight: '700' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {b.rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} style={TABLE_CELL}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function VendorTerms() {
  return (
    <>
      {VENDOR_TERMS.intro.map((b, i) => (
        <Block key={i} b={b} />
      ))}
      {VENDOR_TERMS.parts.map((part) => (
        <Fragment key={part.title}>
          <h2 style={{ margin: '24px 0 0', fontSize: '26px', fontWeight: '800', lineHeight: '1.2' }}>{part.title}</h2>
          {part.intro && <p style={{ margin: '0' }}>{part.intro}</p>}
          {part.sections.map((sec) => (
            <Fragment key={sec.title}>
              <h3 style={{ margin: '12px 0 0', fontSize: '19px', fontWeight: '800' }}>{sec.title}</h3>
              {sec.blocks.map((b, i) => (
                <Block key={i} b={b} />
              ))}
            </Fragment>
          ))}
        </Fragment>
      ))}
      <hr style={{ width: '100%', border: 'none', borderTop: '1px solid #E6DFD0', margin: '16px 0 0' }} />
      {VENDOR_TERMS.footer.map((b, i) => (
        <Block key={i} b={b} />
      ))}
    </>
  );
}

// Screen: page "legal"
export default function LegalPage({ $ }) {
  return (
    <>
      <section
        style={{
          background: '#111',
          padding: 'calc(86px + clamp(40px,6vw,80px)) clamp(20px,4vw,48px) clamp(64px,8vw,110px)',
          marginTop: '-86px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: '480px',
            height: '480px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,.1)',
            right: '-120px',
            top: '-100px',
          }}
        ></div>
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '24px',
          }}
        >
          <h1
            style={{
              margin: '0',
              fontSize: $.hero?.h1 ?? '',
              fontWeight: '800',
              fontStretch: '100%',
              textTransform: 'uppercase',
              lineHeight: '.92',
              letterSpacing: '-.025em',
              color: '#231F20',
              animation: 'wzUp .6s .1s both',
              textWrap: 'balance',
            }}
          >
            {t($.legalTitle)}
          </h1>
          <p
            style={{
              margin: '0',
              fontSize: 'clamp(18px,2vw,22px)',
              lineHeight: '1.45',
              color: '#231F20',
              maxWidth: '640px',
              fontWeight: '500',
              animation: 'wzUp .6s .2s both',
            }}
          >
            {$.legalTitle === 'Vendor Terms'
              ? 'Effective ' + VENDOR_TERMS.effective + '.'
              : 'Last updated [date]. This page will be drafted by our lawyers.'}
          </p>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
              justifyContent: 'center',
              animation: 'wzUp .6s .3s both',
            }}
          ></div>
        </div>
      </section>
      <section
        style={{ background: '#F7F2E9', padding: $.pad ?? '', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative' }}>
          <div
            style={{
              maxWidth: '760px',
              margin: '0 auto',
              background: '#fff',
              borderRadius: '24px',
              padding: '32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              fontSize: '17px',
              lineHeight: '1.6',
            }}
          >
            {$.legalTitle === 'Vendor Terms' ? (
              <VendorTerms />
            ) : (
              <p style={{ margin: '0' }}>
                {'[Legal copy for '}
                {t($.legalTitle)}
                {
                  ' goes here. Cover: how Wheez works, pricing, payments, cancellations and refunds, data we collect (cart screenshots, vendor and rider documents, bank details), storage, NDPA compliance and your rights.]'
                }
              </p>
            )}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {each($.legalLinks, (l, i37) => (
                <Fragment key={i37}>
                  <button
                    onClick={l?.onClick}
                    style={{
                      height: '40px',
                      padding: '0 14px',
                      borderRadius: '999px',
                      border: '2px solid #111',
                      background: '#fff',
                      fontWeight: '700',
                      cursor: 'pointer',
                    }}
                    className="scpt"
                  >
                    {t(l?.l)}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
