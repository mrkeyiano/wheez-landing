import { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { websiteApi as api } from '../../lib/api/website';

// /vendor/complete/{token}: one vendor finishes their own details. The link identifies the vendor; the
// page never sends a vendor id. Saved data shows only after a code sent to the phone on file, with
// sensitive values masked (they can be replaced, never read in full).

const TYPES = { Restaurant: 'restaurant', Grocery: 'grocery', Pharmacy: 'pharmacy', Bakery: 'bakery', Drinks: 'drinks', Other: 'other' };
const PREP = { 'Under 15 min': '<15', '15–30 min': '15-30', '30–45 min': '30-45', '45+ min': '45+' };
const ROLES = { Owner: 'owner', Manager: 'manager', Other: 'other' };
const ACCT = { 'Business account': 'business', 'Personal account of owner': 'personal' };
const FREQ = { Daily: 'daily', Weekly: 'weekly' };

// key = dotted path in the vendor record. kind: text | tel | email | area | select | list | file | files
const SECTIONS = [
  { title: 'Your business', fields: [
    { key: 'business.name', label: 'Store name', kind: 'text' },
    { key: 'business.type', label: 'Business type', kind: 'select', options: TYPES },
    { key: 'business.sells', label: 'What you sell (separate with commas)', kind: 'list' },
    { key: 'business.description', label: 'Short description (160 characters)', kind: 'area', max: 160 },
    { key: 'business.logo', label: 'Logo', kind: 'file' },
    { key: 'business.photos', label: 'Storefront photos', kind: 'files', camera: true },
  ] },
  { title: 'Location', fields: [
    { key: 'location.address', label: 'Address', kind: 'text' },
    { key: 'location.area', label: 'Area', kind: 'text' },
    { key: 'location.landmark', label: 'Landmark', kind: 'text' },
    { key: 'location.prepTime', label: 'Usual preparation time', kind: 'select', options: PREP },
  ] },
  { title: 'Contact', fields: [
    { key: 'contact.owner', label: 'Owner / manager full name', kind: 'text' },
    { key: 'contact.role', label: 'Role', kind: 'select', options: ROLES },
    { key: 'contact.whatsapp', label: 'WhatsApp number (for orders)', kind: 'tel' },
    { key: 'contact.callPhone', label: 'Phone number for calls', kind: 'tel' },
    { key: 'contact.email', label: 'Email address', kind: 'email' },
  ] },
  { title: 'Payouts', fields: [
    { key: 'payouts.bankName', label: 'Bank', kind: 'text' },
    { key: 'payouts.accountNumber', label: 'Account number', kind: 'acct', sensitive: true },
    { key: 'payouts.accountName', label: 'Account name', kind: 'text' },
    { key: 'payouts.accountType', label: 'Account type', kind: 'select', options: ACCT },
    { key: 'payouts.frequency', label: 'Payout frequency', kind: 'select', options: FREQ },
  ] },
  { title: 'Documents', fields: [
    { key: 'documents.cacNo', label: 'CAC registration number', kind: 'text' },
    { key: 'documents.idNo', label: 'NIN', kind: 'nin', sensitive: true },
    { key: 'documents.cac', label: 'CAC certificate', kind: 'file' },
    { key: 'documents.menu', label: 'Menu / price list', kind: 'files' },
  ] },
];
// profile-field key (server) → the form field that fills it
const MISSING_TO_FIELD = { 'location.coords': 'location.address', 'payouts.bank': 'payouts.accountNumber' };

const get = (o, path) => path.split('.').reduce((a, k) => (a == null ? undefined : a[k]), o);
const set = (o, path, v) => {
  const [a, b] = path.split('.');
  return { ...o, [a]: { ...(o[a] || {}), [b]: v } };
};
const str = (v) => (Array.isArray(v) ? v.join(', ') : v == null ? '' : String(v));
const keyOfValue = (map, val) => Object.keys(map).find((k) => map[k] === val) ?? '';

const C = { ink: '#111', line: '#E2DDD8', yellow: '#FFC72C', red: '#FF0000', bg: '#FFFBF5', muted: '#5C5550', warn: '#FFF4D6' };
const input = { height: 50, border: `2px solid ${C.line}`, borderRadius: 12, padding: '0 14px', fontSize: 16, width: '100%', boxSizing: 'border-box', background: '#fff' };
const btn = (primary) => ({ height: 54, padding: '0 22px', borderRadius: 13, border: `2px solid ${C.ink}`, background: primary ? C.yellow : '#fff', fontSize: 16.5, fontWeight: 800, cursor: 'pointer' });

function Shell({ children }) {
  return (
    <div style={{ minHeight: '100vh', background: C.bg, fontFamily: 'inherit', color: C.ink }}>
      <div style={{ maxWidth: 640, margin: '0 auto', padding: '28px 16px 80px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: '-.02em' }}>Wheez</div>
        {children}
      </div>
    </div>
  );
}
const Card = ({ children, style }) => (
  <div style={{ background: '#fff', border: `2px solid ${C.line}`, borderRadius: 20, padding: 20, display: 'flex', flexDirection: 'column', gap: 14, ...style }}>{children}</div>
);

function CompletePage({ linkToken }) {
  const [phase, setPhase] = useState('opening'); // opening | code | form | saved | expired | error
  const [sentTo, setSentTo] = useState('');
  const [code, setCode] = useState('');
  const [err, setErr] = useState('');
  const [session, setSession] = useState('');
  const [store, setStore] = useState('');
  const [saved, setSaved] = useState({}); // what the server has (sensitive values masked)
  const [edit, setEdit] = useState({}); // path → new value typed by the vendor
  const [files, setFiles] = useState({}); // path → File | File[]
  const [missing, setMissing] = useState([]);
  const [pct, setPct] = useState(0);
  const [busy, setBusy] = useState(false);

  const enter = (r) => {
    setSession(r.sessionToken); setSaved(r.data || {}); setStore(r.storeName || ''); setPct(r.completeness || 0);
    setMissing(r.missingFields || []); setPhase('form');
  };
  const fail = (e) => {
    if (e.status === 410) setPhase('expired');
    else setErr(e.message || 'Something went wrong. Please try again.');
  };
  useEffect(() => {
    api.completionStart({ linkToken }).then((r) => {
      if (r.otpRequired) { setSentTo(r.sentTo); setPhase('code'); } else enter(r);
    }, (e) => (e.status === 410 ? setPhase('expired') : (setErr(e.message), setPhase('error'))));
  }, [linkToken]);

  const verify = () => {
    setErr(''); setBusy(true);
    api.completionVerify({ linkToken, code }).then((r) => { setBusy(false); enter(r); }, (e) => { setBusy(false); setCode(''); fail(e); });
  };

  const labelOf = useMemo(() => Object.fromEntries(SECTIONS.flatMap((s) => s.fields.map((f) => [f.key, f.label]))), []);
  const missingKeys = missing.map((k) => MISSING_TO_FIELD[k] || k);
  const valueOf = (f) => {
    if (f.key in edit) return edit[f.key];
    const v = get(saved, f.key);
    if (f.kind === 'select') return keyOfValue(f.options, v);
    if (f.sensitive || f.kind === 'file' || f.kind === 'files') return '';
    return str(v);
  };
  const change = (f, v) => setEdit((e) => ({ ...e, [f.key]: v }));

  const save = () => {
    setErr('');
    const data = {}; let next = {};
    for (const f of SECTIONS.flatMap((s) => s.fields)) {
      if (!(f.key in edit)) continue;
      const raw = edit[f.key];
      if (raw === '' || raw == null) continue; // clearing a field isn't possible from this page
      let v = raw;
      if (f.kind === 'select') v = f.options[raw];
      if (f.kind === 'list') v = raw.split(',').map((x) => x.trim()).filter(Boolean);
      next = set(next, f.key, v);
    }
    Object.assign(data, next);
    const fileEntries = Object.fromEntries(Object.entries(files).filter(([, v]) => (Array.isArray(v) ? v.length : v)));
    if (!Object.keys(data).length && !Object.keys(fileEntries).length) { setErr('Change at least one field first.'); return; }
    setBusy(true);
    api.completionSave({ session, data, files: fileEntries, existing: Object.fromEntries(Object.keys(fileEntries).map((k) => [k, get(saved, k) || []])) }).then((r) => {
      setBusy(false); setSaved(r.data || {}); setEdit({}); setFiles({}); setMissing(r.missingFields || []); setPct(r.completeness || 0); setPhase('saved');
      try { window.scrollTo({ top: 0 }); } catch (e) { /* ignore */ }
    }, (e) => { setBusy(false); fail(e); });
  };

  if (phase === 'opening') return <Shell><Card>Opening your link…</Card></Shell>;
  if (phase === 'expired') return <Shell><Card><h2 style={{ margin: 0 }}>This link has expired.</h2><p style={{ margin: 0 }}>This link has expired. Please contact Wheez for a new one.</p></Card></Shell>;
  if (phase === 'error') return <Shell><Card><p style={{ margin: 0 }}>{err}</p></Card></Shell>;
  if (phase === 'code') {
    return (
      <Shell>
        <Card>
          <h2 style={{ margin: 0 }}>Confirm it's you</h2>
          <p style={{ margin: 0, color: C.muted }}>We sent a 6-digit code to {sentTo}. Enter it to see and complete your details.</p>
          <input inputMode="numeric" autoFocus value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="6-digit code" style={{ ...input, letterSpacing: '.3em', fontSize: 20 }} />
          {err ? <div style={{ color: C.red, fontWeight: 600 }}>{err}</div> : null}
          <button style={btn(true)} disabled={busy || code.length !== 6} onClick={verify}>{busy ? 'Checking…' : 'Continue'}</button>
        </Card>
      </Shell>
    );
  }

  return (
    <Shell>
      {phase === 'saved' ? (
        <Card style={{ background: '#E7F6EC', borderColor: '#0E7A45' }}>
          <h2 style={{ margin: 0 }}>Thanks, your details are updated</h2>
          <p style={{ margin: 0 }}>Your profile is {pct}% complete. You can keep adding details below at any time with this link.</p>
        </Card>
      ) : null}
      <Card>
        <h2 style={{ margin: 0 }}>{store ? `Hi ${store}` : 'Complete your Wheez vendor details'}</h2>
        <div style={{ height: 10, borderRadius: 6, background: '#EFE9E3', overflow: 'hidden' }}><div style={{ width: `${pct}%`, height: '100%', background: '#0E7A45' }} /></div>
        <div style={{ color: C.muted }}>{pct}% complete · takes about 3 minutes</div>
        {missing.length ? (
          <div style={{ background: C.warn, border: `2px solid ${C.ink}`, borderRadius: 14, padding: 14 }}>
            <b>Still missing:</b>{' '}
            {[...new Set(missingKeys)].map((k) => labelOf[k] || k).join(', ')}
          </div>
        ) : null}
      </Card>
      {SECTIONS.map((sec) => (
        <Card key={sec.title}>
          <h3 style={{ margin: 0 }}>{sec.title}</h3>
          {sec.fields.map((f) => {
            const isMissing = missingKeys.includes(f.key);
            const savedMasked = f.sensitive ? get(saved, f.key) : null;
            const fileSaved = (f.kind === 'file' && get(saved, f.key)) || (f.kind === 'files' && (get(saved, f.key) || []).length);
            return (
              <label key={f.key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontWeight: 700, display: 'flex', gap: 8, alignItems: 'center' }}>
                  {f.label}
                  {isMissing ? <span style={{ background: C.warn, border: `1px solid ${C.ink}`, borderRadius: 8, padding: '1px 8px', fontSize: 12 }}>Missing</span> : null}
                </span>
                {f.kind === 'area' ? (
                  <textarea rows={3} maxLength={f.max} value={valueOf(f)} onChange={(e) => change(f, e.target.value)} style={{ ...input, height: 'auto', padding: 12, borderColor: isMissing ? C.ink : C.line }} />
                ) : f.kind === 'select' ? (
                  <select value={valueOf(f)} onChange={(e) => change(f, e.target.value)} style={{ ...input, borderColor: isMissing ? C.ink : C.line }}>
                    <option value="">—</option>
                    {Object.keys(f.options).map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : f.kind === 'file' || f.kind === 'files' ? (
                  <>
                    <input type="file" multiple={f.kind === 'files'} accept={f.key === 'documents.cac' || f.key === 'documents.menu' ? 'image/*,application/pdf' : 'image/*'} {...(f.camera ? { capture: 'environment' } : {})}
                      onChange={(e) => { const list = [...e.target.files]; setFiles((x) => ({ ...x, [f.key]: f.kind === 'files' ? list : list[0] })); }} style={{ ...input, height: 'auto', padding: 10 }} />
                    <span style={{ color: C.muted, fontSize: 13 }}>{fileSaved ? 'A file is already saved. Choosing another adds or replaces it. ' : ''}Max 10MB each; photos are shrunk before upload.</span>
                  </>
                ) : (
                  <input
                    type={f.kind === 'email' ? 'email' : 'text'} inputMode={f.kind === 'tel' || f.kind === 'acct' || f.kind === 'nin' ? 'numeric' : undefined}
                    value={valueOf(f)} placeholder={savedMasked ? `${savedMasked}  (enter a new one to replace)` : ''}
                    onChange={(e) => change(f, f.kind === 'tel' ? e.target.value.replace(/[^\d+\s]/g, '') : f.kind === 'acct' ? e.target.value.replace(/\D/g, '').slice(0, 10) : f.kind === 'nin' ? e.target.value.replace(/\D/g, '').slice(0, 11) : e.target.value)}
                    style={{ ...input, borderColor: isMissing ? C.ink : C.line }}
                  />
                )}
              </label>
            );
          })}
        </Card>
      ))}
      {err ? <div style={{ color: C.red, fontWeight: 700 }}>{err}</div> : null}
      <button style={btn(true)} disabled={busy} onClick={save}>{busy ? 'Saving…' : 'Save my details'}</button>
    </Shell>
  );
}

export function mountCompletion(linkToken) {
  document.title = 'Complete your details · Wheez';
  createRoot(document.getElementById('root')).render(<CompletePage linkToken={linkToken} />);
}
