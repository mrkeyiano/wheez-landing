import { useCallback, useEffect, useMemo, useState } from 'react';
import { adminApi as api } from '../../../lib/api/admin';

// Vendor onboarding: every field is optional. List with completeness, a detail view where any field can
// be edited inline (PATCH: only changed fields are sent), documents can be uploaded, and a per-vendor
// completion link can be generated, shared on WhatsApp or revoked.

const TYPES = { Restaurant: 'restaurant', Grocery: 'grocery', Pharmacy: 'pharmacy', Bakery: 'bakery', Drinks: 'drinks', Other: 'other' };
const PREP = { 'Under 15 min': '<15', '15–30 min': '15-30', '30–45 min': '30-45', '45+ min': '45+' };
const ROLES = { Owner: 'owner', Manager: 'manager', Other: 'other' };
const ACCT = { 'Business account': 'business', 'Personal account of owner': 'personal' };
const FREQ = { Daily: 'daily', Weekly: 'weekly' };
const SECTIONS = [
  { title: 'Quick capture', fields: [
    { key: 'business.name', label: 'Store name', miss: 'business.name' },
    { key: 'contact.whatsapp', label: 'WhatsApp number', kind: 'tel', miss: 'contact.whatsapp' },
    { key: 'contact.callPhone', label: 'Phone for calls', kind: 'tel', miss: 'contact.callPhone' },
    { key: 'business.photos', label: 'Storefront photos', kind: 'files', miss: 'business.photos' },
    { key: 'location.lat', label: 'GPS latitude', kind: 'num', miss: 'location.coords' },
    { key: 'location.lng', label: 'GPS longitude', kind: 'num', miss: 'location.coords' },
    { key: 'agent.name', label: 'Agent name' },
    { key: 'agent.id', label: 'Agent ID' },
  ] },
  { title: 'Business', fields: [
    { key: 'business.type', label: 'Type', kind: 'select', options: TYPES, miss: 'business.type' },
    { key: 'business.sells', label: 'Sells (comma separated)', kind: 'list', miss: 'business.sells' },
    { key: 'business.description', label: 'Description', kind: 'area' },
    { key: 'business.logo', label: 'Logo', kind: 'file', miss: 'business.logo' },
  ] },
  { title: 'Location', fields: [
    { key: 'location.address', label: 'Address', miss: 'location.address' },
    { key: 'location.area', label: 'Area', miss: 'location.area' },
    { key: 'location.landmark', label: 'Landmark' },
    { key: 'location.prepTime', label: 'Prep time', kind: 'select', options: PREP, miss: 'location.prepTime' },
  ] },
  { title: 'Contact', fields: [
    { key: 'contact.owner', label: 'Owner / manager', miss: 'contact.owner' },
    { key: 'contact.role', label: 'Role', kind: 'select', options: ROLES, miss: 'contact.role' },
    { key: 'contact.email', label: 'Email', miss: 'contact.email' },
  ] },
  { title: 'Payouts', fields: [
    { key: 'payouts.bankName', label: 'Bank', miss: 'payouts.bank' },
    { key: 'payouts.accountNumber', label: 'Account number', kind: 'acct', miss: 'payouts.bank' },
    { key: 'payouts.accountName', label: 'Account name' },
    { key: 'payouts.accountType', label: 'Account type', kind: 'select', options: ACCT, miss: 'payouts.accountType' },
    { key: 'payouts.frequency', label: 'Payout frequency', kind: 'select', options: FREQ, miss: 'payouts.frequency' },
  ] },
  { title: 'Documents', fields: [
    { key: 'documents.cacNo', label: 'CAC number', miss: 'documents.cacNo' },
    { key: 'documents.idNo', label: 'NIN', kind: 'nin', miss: 'documents.idNo' },
    { key: 'documents.cac', label: 'CAC certificate', kind: 'file', miss: 'documents.cac' },
    { key: 'documents.menu', label: 'Menu / price list', kind: 'files', miss: 'documents.menu' },
  ] },
];

const get = (o, path) => path.split('.').reduce((a, k) => (a == null ? undefined : a[k]), o);
const setPath = (o, path, v) => {
  const [a, b] = path.split('.');
  return { ...o, [a]: { ...(o[a] || {}), [b]: v } };
};
const keyOf = (map, v) => Object.keys(map).find((k) => map[k] === v) ?? '';
const when = (iso) => (iso ? new Date(iso).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : '—');
const CH = { AGENT: 'Field agent', ADMIN: 'Admin', VENDOR_LINK: 'Vendor (link)' };
const SRC = { FIELD_AGENT: 'Field agent', ADMIN: 'Admin', VENDOR_LINK: 'Vendor link', WEBSITE: 'Website' };

const ui = {
  card: { background: '#fff', border: '1px solid #E4E4E7', borderRadius: 12, padding: 16 },
  input: { height: 36, border: '1px solid #D4D4D8', borderRadius: 8, padding: '0 10px', fontSize: 14, width: '100%', boxSizing: 'border-box' },
  btn: { height: 34, padding: '0 14px', borderRadius: 8, border: '1px solid #D4D4D8', background: '#fff', fontSize: 13.5, fontWeight: 600, cursor: 'pointer' },
  primary: { background: '#18181B', color: '#fff', borderColor: '#18181B' },
  chip: { background: '#FEF3C7', color: '#92400E', borderRadius: 6, padding: '1px 8px', fontSize: 11.5, fontWeight: 700 },
};
const Bar = ({ pct }) => (
  <div style={{ height: 8, borderRadius: 4, background: '#E4E4E7', overflow: 'hidden', minWidth: 80 }}>
    <div style={{ width: `${pct}%`, height: '100%', background: pct >= 100 ? '#16A34A' : pct >= 50 ? '#F2622E' : '#DC2626' }} />
  </div>
);

export default function VendorOnboardingPage() {
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState('');
  const [filter, setFilter] = useState('all'); // all | incomplete | stale
  const [sortBy, setSortBy] = useState('recent'); // recent | completeness
  const [dir, setDir] = useState('asc');
  const [sel, setSel] = useState(null);
  const [adding, setAdding] = useState(false);

  const load = useCallback(() => {
    api.vendorOnbList({ incomplete: filter === 'incomplete', incompleteOver30d: filter === 'stale', sort: sortBy, dir }).then(setRows, (e) => setErr(e.message));
  }, [filter, sortBy, dir]);
  useEffect(load, [load]);

  if (sel) return <Detail id={sel} onBack={() => { setSel(null); load(); }} />;
  if (adding) return <Detail id={null} onBack={() => { setAdding(false); load(); }} onCreated={(id) => { setAdding(false); setSel(id); }} />;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        {[['all', 'All'], ['incomplete', 'Incomplete'], ['stale', 'Incomplete and onboarded more than 30 days ago']].map(([k, l]) => (
          <button key={k} style={{ ...ui.btn, ...(filter === k ? ui.primary : {}) }} onClick={() => setFilter(k)}>{l}</button>
        ))}
        <span style={{ flex: 1 }} />
        <button style={ui.btn} onClick={() => { if (sortBy === 'completeness') setDir(dir === 'asc' ? 'desc' : 'asc'); else { setSortBy('completeness'); setDir('asc'); } }}>
          Sort by completeness {sortBy === 'completeness' ? (dir === 'asc' ? '↑' : '↓') : ''}
        </button>
        {sortBy === 'completeness' ? <button style={ui.btn} onClick={() => setSortBy('recent')}>Newest first</button> : null}
        <button style={{ ...ui.btn, ...ui.primary }} onClick={() => setAdding(true)}>Add vendor</button>
      </div>
      {err ? <div style={{ color: '#B91C1C' }}>{err}</div> : null}
      <div style={{ ...ui.card, padding: 0, overflow: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr style={{ textAlign: 'left', color: '#71717A', fontSize: 12.5 }}>
              {['Vendor', 'ID', 'Source', 'Phone', 'Completeness', 'Missing', 'Onboarded'].map((h) => <th key={h} style={{ padding: '10px 14px', fontWeight: 600 }}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {(rows || []).map((r) => (
              <tr key={r.id} onClick={() => setSel(r.id)} style={{ borderTop: '1px solid #F4F4F5', cursor: 'pointer' }}>
                <td style={{ padding: '10px 14px', fontWeight: 600 }}>{r.name || <span style={ui.chip}>Missing</span>}</td>
                <td style={{ padding: '10px 14px' }}>{r.id}</td>
                <td style={{ padding: '10px 14px' }}>{SRC[r.source] || r.source}</td>
                <td style={{ padding: '10px 14px' }}>{r.phone || <span style={ui.chip}>Missing</span>}</td>
                <td style={{ padding: '10px 14px', minWidth: 150 }}><div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Bar pct={r.completeness} /><b>{r.completeness}%</b></div></td>
                <td style={{ padding: '10px 14px' }}>{r.missingFields.length}</td>
                <td style={{ padding: '10px 14px' }}>{when(r.onboardedAt)}</td>
              </tr>
            ))}
            {rows && !rows.length ? <tr><td colSpan={7} style={{ padding: 20, color: '#71717A' }}>No vendors match.</td></tr> : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Detail({ id, onBack, onCreated }) {
  const [v, setV] = useState(null); // vendor record from the server
  const [edit, setEdit] = useState({}); // path → typed value (only changed fields)
  const [files, setFiles] = useState({});
  const [log, setLog] = useState([]);
  const [link, setLink] = useState(null);
  const [fresh, setFresh] = useState(null); // freshly generated link (only shown once)
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const refresh = useCallback(() => {
    if (!id) return;
    api.vendorOnbGet({ id }).then(setV, (e) => setErr(e.message));
    api.vendorOnbActivity({ id }).then(setLog, () => {});
    api.vendorOnbLink({ id }).then(setLink, () => {});
  }, [id]);
  useEffect(refresh, [refresh]);

  const missing = useMemo(() => new Set(v?.missingFields || []), [v]);
  const valueOf = (f) => {
    if (f.key in edit) return edit[f.key];
    const x = get(v?.data, f.key);
    if (f.kind === 'select') return keyOf(f.options, x);
    if (f.kind === 'acct' || f.kind === 'nin' || f.kind === 'file' || f.kind === 'files') return '';
    return Array.isArray(x) ? x.join(', ') : x == null ? '' : String(x);
  };

  const save = () => {
    setErr(''); setMsg('');
    let data = {};
    for (const f of SECTIONS.flatMap((s) => s.fields)) {
      if (!(f.key in edit)) continue;
      const raw = edit[f.key];
      let x = raw;
      if (raw === '') x = null; // an admin may clear a field: explicit null
      else if (f.kind === 'select') x = f.options[raw];
      else if (f.kind === 'list') x = raw.split(',').map((t) => t.trim()).filter(Boolean);
      else if (f.kind === 'num') x = Number(raw);
      data = setPath(data, f.key, x);
    }
    const fileEntries = Object.fromEntries(Object.entries(files).filter(([, x]) => (Array.isArray(x) ? x.length : x)));
    if (!id && !Object.keys(data).length && !Object.keys(fileEntries).length) { setErr('Fill in at least one field.'); return; }
    if (id && !Object.keys(data).length && !Object.keys(fileEntries).length) { setErr('Nothing changed.'); return; }
    setBusy(true);
    const run = id
      ? api.vendorOnbSave({ id, data, files: fileEntries, existing: Object.fromEntries(Object.keys(fileEntries).map((k) => [k, get(v?.data, k) || []])) })
      : api.vendorOnbCreate({ data });
    run.then((r) => {
      setBusy(false); setEdit({}); setFiles({}); setMsg('Saved.');
      if (!id) onCreated(r.id); else refresh();
    }, (e) => { setBusy(false); setErr(e.message); });
  };

  const makeLink = () => api.vendorOnbMakeLink({ id }).then((r) => { setFresh(r); setLink(r); }, (e) => setErr(e.message));
  const revoke = () => api.vendorOnbRevokeLink({ id }).then((r) => { setFresh(null); setLink(r); refresh(); }, (e) => setErr(e.message));
  const copy = () => { try { navigator.clipboard.writeText(fresh.url); setMsg('Link copied.'); } catch (e) { setErr('Copy failed. Select the link and copy it.'); } };
  const name = v?.name || 'this vendor';
  const wa = () => {
    const to = fresh?.whatsappTo || (v?.phone || '').replace('+', '');
    const text = `Hi ${name}, please complete your Wheez vendor details here: ${fresh.url}. It takes about 3 minutes.`;
    window.open(`https://wa.me/${to}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };
  const state = link?.state || 'none';
  const stateText = { none: 'No link yet', active: `Active (expires on ${when(link?.expiresAt)})`, expired: `Expired on ${when(link?.expiresAt)}`, revoked: 'Revoked' }[state];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <button style={ui.btn} onClick={onBack}>← Back</button>
        <b style={{ fontSize: 17 }}>{id ? v?.name || 'Unnamed vendor' : 'Add vendor'}</b>
        {id && v ? <span style={{ color: '#71717A' }}>{v.id} · {SRC[v.source] || v.source}</span> : null}
      </div>
      {id && v ? (
        <div style={ui.card}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Bar pct={v.completeness} /><b>{v.completeness}% complete</b></div>
          {v.missingLabels?.length ? <div style={{ marginTop: 8, color: '#52525B', fontSize: 13.5 }}><b>Missing:</b> {v.missingLabels.join(', ')}</div> : null}
        </div>
      ) : null}
      {SECTIONS.map((sec) => (
        <div key={sec.title} style={ui.card}>
          <b>{sec.title}</b>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))', gap: 12, marginTop: 10 }}>
            {sec.fields.map((f) => {
              const isMissing = id && f.miss && missing.has(f.miss);
              const masked = (f.kind === 'acct' || f.kind === 'nin') ? get(v?.data, f.key) : null;
              const existing = f.kind === 'files' ? get(v?.data, f.key) || [] : f.kind === 'file' ? (get(v?.data, f.key) ? [get(v?.data, f.key)] : []) : null;
              const links = (v?.files || []).filter((x) => existing?.some((e) => e.key === x.key));
              return (
                <label key={f.key} style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13 }}>
                  <span style={{ fontWeight: 600, display: 'flex', gap: 6, alignItems: 'center' }}>{f.label}{isMissing ? <span style={ui.chip}>Missing</span> : null}</span>
                  {f.kind === 'select' ? (
                    <select style={ui.input} value={valueOf(f)} onChange={(e) => setEdit({ ...edit, [f.key]: e.target.value })}>
                      <option value="">—</option>
                      {Object.keys(f.options).map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : f.kind === 'area' ? (
                    <textarea rows={2} maxLength={160} style={{ ...ui.input, height: 'auto', padding: 8 }} value={valueOf(f)} onChange={(e) => setEdit({ ...edit, [f.key]: e.target.value })} />
                  ) : f.kind === 'file' || f.kind === 'files' ? (
                    <>
                      <input type="file" multiple={f.kind === 'files'} accept="image/*,application/pdf" onChange={(e) => { const l = [...e.target.files]; setFiles({ ...files, [f.key]: f.kind === 'files' ? l : l[0] }); }} />
                      {links.map((l) => <a key={l.id} href={l.url} target="_blank" rel="noreferrer" style={{ fontSize: 12.5 }}>View saved file ({l.kind})</a>)}
                    </>
                  ) : (
                    <input style={ui.input} value={valueOf(f)} placeholder={masked ? `${masked} (type to replace)` : ''}
                      onChange={(e) => setEdit({ ...edit, [f.key]: f.kind === 'acct' ? e.target.value.replace(/\D/g, '').slice(0, 10) : f.kind === 'nin' ? e.target.value.replace(/\D/g, '').slice(0, 11) : e.target.value })} />
                  )}
                </label>
              );
            })}
          </div>
        </div>
      ))}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <button style={{ ...ui.btn, ...ui.primary }} disabled={busy} onClick={save}>{busy ? 'Saving…' : id ? 'Save changes' : 'Create vendor'}</button>
        {msg ? <span style={{ color: '#15803D' }}>{msg}</span> : null}
        {err ? <span style={{ color: '#B91C1C' }}>{err}</span> : null}
      </div>
      {id ? (
        <>
          <div style={ui.card}>
            <b>Completion link</b>
            <div style={{ color: '#52525B', fontSize: 13.5, margin: '6px 0' }}>
              {stateText} · used {link?.useCount ?? 0} times · last used {when(link?.lastUsedAt)}
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button style={ui.btn} onClick={makeLink}>{state === 'active' ? 'Regenerate (revokes the old link)' : 'Generate link'}</button>
              <button style={ui.btn} disabled={!fresh} onClick={copy}>Copy link</button>
              <button style={ui.btn} disabled={state !== 'active'} onClick={revoke}>Revoke link</button>
              <button style={ui.btn} disabled={!fresh || !(fresh.whatsappTo || v?.phone)} onClick={wa}>Share on WhatsApp</button>
            </div>
            {fresh ? <input readOnly style={{ ...ui.input, marginTop: 8 }} value={fresh.url} onFocus={(e) => e.target.select()} /> : null}
            {state === 'active' && !fresh ? <div style={{ color: '#71717A', fontSize: 12.5, marginTop: 6 }}>For security only a hash of the link is stored, so an existing link can't be shown again. Regenerate to copy or share a new one.</div> : null}
            {!v?.phone ? <div style={{ color: '#92400E', fontSize: 12.5, marginTop: 6 }}>No phone on file: the vendor will see an empty form without any saved data. Add a WhatsApp number to protect saved data with a code.</div> : null}
          </div>
          <div style={ui.card}>
            <b>Activity</b>
            {log.length ? log.map((a, i) => (
              <div key={i} style={{ borderTop: i ? '1px solid #F4F4F5' : 'none', padding: '8px 0', fontSize: 13.5 }}>
                <div><b>{CH[a.actorType] || a.actorType}</b>{a.actorId ? ` (${a.actorId})` : ''} · {a.action === 'create' ? 'created' : 'updated'} · <span style={{ color: '#71717A' }}>{when(a.at)}</span></div>
                {a.changes.map((c, j) => <div key={j} style={{ color: '#52525B' }}>{c.field}: {JSON.stringify(c.old) ?? '—'} → {JSON.stringify(c.new) ?? '—'}</div>)}
              </div>
            )) : <div style={{ color: '#71717A', marginTop: 6 }}>No activity yet.</div>}
          </div>
        </>
      ) : null}
    </div>
  );
}
