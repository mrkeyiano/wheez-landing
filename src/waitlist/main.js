// Wheez waitlist (wheez.co/waitlist): the ads landing page. Plain DOM, no React: the page is the design file as-is.
const WA = '2347035817311';
const areas = ['Lekki','Victoria Island','Ikoyi','Ajah','Yaba','Surulere','Ikeja','Gbagada','Maryland','Magodo','Festac','Ikorodu','Somewhere else'];
const wants = ['Food','Groceries','Pharmacy','Drinks','Snacks'];
const cats = [
  {t:'Food',bg:'#FFC72C',d:'Jollof, suya, shawarma and small chops from the restaurants you already love.',p:'M3 11h18M5 11a7 7 0 0 1 14 0M4 15h16l-1.5 4h-13z'},
  {t:'Groceries',bg:'#3DB0E4',d:'Your weekly shop from nearby supermarkets and markets, delivered to your door.',p:'M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6.2M9.5 20h.01M17 20h.01'},
  {t:'Pharmacy',bg:'#C7B8E5',d:'Everyday health essentials from local pharmacies, without the trip.',p:'M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z'}
];
const steps = [
  ['Pick your cart','Choose a restaurant, store or pharmacy, or bring the cart you already built on another app.'],
  ['Pay less','See the full price up front, fees included. Pay securely and your money is protected.'],
  ['Track it live','Follow your rider to your door. If something goes wrong, you get a full refund.']
];
const bill = [['Food','₦7,500','₦6,667'],['Service fee','₦400','₦300'],['Delivery','₦1,200','₦1,200']];
const qs = [
  ['When does Wheez launch?','Very soon. We are onboarding restaurants, stores and pharmacies across Lagos now. Waitlist members hear first, area by area.'],
  ['How is it cheaper?','We work directly with vendors and keep our fees lean, so the same cart from the same place costs less.'],
  ['Which areas will you cover?','We start in Lagos. Tell us your area in the form; it helps us decide where to open first.'],
  ['Is Wheez linked to other delivery apps?','No. Wheez is an independent service by Sendrail Technologies Ltd and is not affiliated with any delivery platform.'],
  ['I run a restaurant or shop. Can I join?','Yes. Message us on WhatsApp at +234 703 581 7311 and we will get your shop set up.']
];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);

$('area').insertAdjacentHTML('beforeend', areas.map(a => `<option>${a}</option>`).join(''));
// "Somewhere else" opens a box for the area itself, so the team knows where to open next.
const OTHER = 'Somewhere else';
$('area').addEventListener('change', () => {
  const other = $('area').value === OTHER;
  $('otherWrap').hidden = !other;
  if (other) $('areaOther').focus();
});
// Stroke icons (24px grid) for each order chip.
const WANT_ICONS = {
  Food: 'M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7',
  Groceries: 'm15 11-1 9M19 11l-4-7M2 11h20M3.5 11l1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4M4.5 15.5h15M5 11l4-7M9 11l1 9',
  Pharmacy: 'm10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7ZM8.5 8.5l7 7',
  Drinks: 'm6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8M5 8h14M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0M12 8l1-6h2',
  Snacks: 'M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5M8.5 8.5v.01M16 15.5v.01M12 12v.01M11 17v.01M7 14v.01',
};
const chipIcon = (w) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${WANT_ICONS[w]}"/></svg>`;
$('chips').innerHTML = wants.map(w => `<label style="display:inline"><input type="checkbox" value="${w}"><span>${chipIcon(w)}${w}</span></label>`).join('');
const mqItem = '<span style="display:flex;gap:28px">Same cart, smaller bill<span>Food, groceries, pharmacy &amp; more for less!</span></span>';
$('mq').innerHTML = mqItem.repeat(6);
$('cats').innerHTML = cats.map(c => `<div class="cat" style="background:${c.bg}"><div class="ic"><svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#231F20" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${c.p}"/></svg></div><h3>${c.t}</h3><p>${c.d}</p></div>`).join('');
$('steps').innerHTML = steps.map((s,i) => `<div class="step"><b>${i+1}</b><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
$('bill').innerHTML = '<div class="bl h"><span></span><span>Other apps</span><span>Wheez</span></div>' +
  bill.map(b => `<div class="bl"><span>${b[0]}</span><span>${b[1]}</span><span><b>${b[2]}</b></span></div>`).join('') +
  '<div class="bl t"><span>Total</span><span>₦9,100</span><span>₦8,167</span></div>';
$('qs').innerHTML = qs.map(q => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');

// Ad attribution: utm_* and the ad network's click id from the landing URL, kept for the session
// so an in-page reload or a back-and-forth still credits the ad that brought the visitor.
const AD_KEY = 'wheez.waitlist.ad';
function adInfo() {
  const p = new URLSearchParams(location.search);
  const utm = {};
  for (const k of ['source', 'medium', 'campaign', 'content', 'term']) {
    const v = p.get('utm_' + k);
    if (v) utm[k] = v.slice(0, 200);
  }
  const clickId = p.get('fbclid') || p.get('gclid') || p.get('ttclid') || p.get('twclid') || p.get('li_fat_id') || null;
  // Our own short link tag (wheez.co/waitlist?src=x-reply, ?src=referral) so each sign-up shows which link brought it.
  const src = (p.get('src') || '').replace(/[^a-z0-9_-]/gi, '').slice(0, 40) || null;
  const now = { utm, clickId, src, referrer: document.referrer || null, landingPath: (location.pathname + location.search).slice(0, 500) };
  try {
    const saved = JSON.parse(sessionStorage.getItem(AD_KEY) || 'null');
    if (Object.keys(utm).length || clickId || src || !saved) sessionStorage.setItem(AD_KEY, JSON.stringify(now));
    else return saved;
  } catch (e) {}
  return now;
}
const ad = adInfo();

// Sign-ups land in the "Wheez Waitlist Inbound" Nova agent's inbox through its public intake
// (no key; the agent only accepts posts from wheez.co). The ad source rides in `source` and the message.
const NOVA_INTAKE = 'https://api.nova.civai.co/api/public-agents/e7ea92ad0a624c6fa483a89ab3536049/intake';

function intakeBody(d) {
  const u = ad.utm || {};
  const source = ['waitlist', ad.src, u.source, u.campaign].filter(Boolean).join(':').slice(0, 80);
  // The Nova inbox renders Markdown: one bulleted line per detail, labels in bold.
  // Typed values are escaped so a name or area can't change the formatting.
  const md = (v) => String(v).replace(/[\\`*_[\]<>#|~]/g, (c) => '\\' + c);
  const row = (label, value) => value && `- **${label}:** ${md(value)}`;
  const adText = Object.keys(u).length ? Object.entries(u).map(([k, v]) => `${k} ${v}`).join(', ') : 'none (came direct)';
  const lines = [
    row('Area', d.area),
    row('Would order', d.wants.join(', ') || 'Not said'),
    row('Email', d.email),
    row('Ad', adText),
    row('Link tag', ad.src),
    row('Click id', ad.clickId),
    row('Came from', ad.referrer),
    row('Page', ad.landingPath),
  ].filter(Boolean);
  return {
    name: d.name,
    contact: d.phone,
    type: 'phone',
    region: 'NG',
    // Saved on the person's record beside their WhatsApp number, so exports carry both.
    ...(d.email ? { email: d.email } : {}),
    message: lines.join('\n').slice(0, 4000),
    request_type: 'Waitlist sign-up',
    source,
    company: $('company').value,
  };
}

// Saves the sign-up. Resolves 'saved', 'invalid' (with a reason to show) or 'offline'
// (Nova unreachable or over its daily limit: the page then offers the WhatsApp fallback).
async function save(d) {
  try {
    const res = await fetch(NOVA_INTAKE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(intakeBody(d)),
    });
    if (res.ok) return { result: 'saved' };
    if (res.status === 400) {
      const body = await res.json().catch(() => null);
      const detail = typeof body?.detail === 'string' ? body.detail : '';
      const phone = /phone|number|contact/i.test(detail);
      return { result: 'invalid', field: phone ? 'phone' : 'name', message: phone ? 'Please add a valid WhatsApp number.' : 'Please check your details and try again.' };
    }
  } catch (e) {}
  return { result: 'offline' };
}

function waLink(d) {
  const t = `Hi Wheez! Please add me to the waitlist.\nName: ${d.name}\nArea: ${d.area}\nInterested in: ${d.wants.join(', ') || 'Everything'}`;
  return `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
}

$('form').addEventListener('submit', async e => {
  e.preventDefault();
  const d = {
    name: $('name').value.trim(),
    phone: $('phone').value.trim(),
    email: $('email').value.trim(),
    area: $('area').value === OTHER ? $('areaOther').value.trim() : $('area').value,
    wants: [...document.querySelectorAll('#chips input:checked')].map(i => i.value),
  };
  const digits = d.phone.replace(/\D/g, '');
  if (!d.name) return showErr('Please add your first name.', 'name');
  if (digits.length < 10 || digits.length > 14) return showErr('Please add a valid WhatsApp number.', 'phone');
  if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) return showErr('That email looks off. Leave it blank if you like.', 'email');
  if ($('area').value === OTHER && d.area.length < 2) return showErr('Please tell us your area.', 'areaOther');
  if (!d.area) return showErr('Please pick your area.', 'area');
  $('err').textContent = '';
  $('go').disabled = true;
  const out = await save(d);
  $('go').disabled = false;
  if (out.result === 'invalid') return showErr(out.message, out.field);
  $('form').classList.add('off');
  $('done').classList.add('on');
  if (out.result !== 'saved') {
    $('done').querySelector('h2').textContent = 'One last tap';
    $('doneMsg').innerHTML = `Send us your spot on WhatsApp to lock it in.<br><br><a class="wa" href="${esc(waLink(d))}" target="_blank" rel="noopener">Confirm on WhatsApp</a><br><small>+234 703 581 7311</small>`;
  } else {
    $('doneMsg').textContent = `Thanks ${d.name}! We'll message you on WhatsApp the moment Wheez opens in ${d.area}.`;
    // Conversion event for ad pixels, when the page has one loaded.
    try { window.fbq?.('track', 'Lead'); window.ttq?.track?.('SubmitForm'); window.gtag?.('event', 'generate_lead'); } catch (e) {}
  }
});

function showErr(m, id) { $('err').textContent = m; $(id).focus(); }
