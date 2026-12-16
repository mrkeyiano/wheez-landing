import { PAGE_SEO, LEGAL_SEO, SITE } from './seo.js';
import { DCLogic } from '../../runtime/DCLogic';
import { websiteApi as api } from '../../lib/api/website';
import { draftFiles } from '../../lib/draftFiles';
import {
  BUSINESS_TYPES,
  BUSINESS_CATEGORIES,
  BRANCHES,
  PREP_TIMES,
  CONTACT_ROLES,
  ORDER_CHANNELS,
  ACCOUNT_TYPES,
  PAYOUT_FREQUENCIES,
  VEHICLES,
  OWNERSHIP,
  EXPERIENCE,
  CONTACT_IAM,
} from './applicationOptions';

// Page <-> URL path. Legal documents live under /legal/<slug>.
const DRAFT_KEY = 'wheez:draft:website';
const PHONE_TOKEN_TTL_MS = 23 * 60 * 60 * 1000; // the API issues 24h applicant tokens

const ROUTES = {
  home: '/',
  how: '/how-it-works',
  sell: '/sell',
  apply: '/sell/apply',
  riders: '/riders',
  rideApply: '/riders/apply',
  status: '/status',
  about: '/about',
  faq: '/faq',
  contact: '/contact',
  legal: '/legal',
};
const LEGAL = {
  'Terms of Service': 'terms',
  'Privacy Policy': 'privacy',
  'Refund Policy': 'refunds',
  'Vendor Terms': 'vendor-terms',
  'Rider Terms': 'rider-terms',
};
export default class WebsiteLogic extends DCLogic {
  // Option lists come from the API (site-config and the bank list).
  AREAS = this.props.data.areas;
  TYPES = Object.keys(BUSINESS_TYPES);
  SELLS = BUSINESS_CATEGORIES;
  DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  VSTEPS = ['Quick capture', 'Business', 'Location & Hours', 'Contact', 'Payouts', 'Review'];
  RSTEPS = ['About you', 'Vehicle', 'Payouts', 'Review'];
  freshV() {
    return {
      bizName: '',
      bizType: '',
      otherType: '',
      sells: [],
      desc: '',
      branches: '',
      apps: [],
      logo: null,
      photos: [],
      address: '',
      addrPicked: false,
      places: [],
      coords: null,
      area: '',
      pin: null,
      landmark: '',
      hours: this.DAYS.map((d, i) => ({ open: i < 6, from: '09:00', to: i === 6 ? '18:00' : '21:00' })),
      prep: '',
      owner: '',
      role: '',
      phone: '', // number for calls; same as WhatsApp unless waSame is off
      wa: '', // WhatsApp number (orders)
      waSame: true, // "calls go to the WhatsApp number"
      storefront: null, // camera photo of the storefront
      gps: null, // { lat, lng } from "Use my current location"
      agentName: '',
      hoursTouched: false, // hours are only sent once someone has actually set them
      capToken: '', // capture session for this vendor record
      email: '',
      channels: [],
      c2name: '',
      c2phone: '',
      bank: '',
      bankQ: '',
      acct: '',
      acctName: '',
      acctChecking: false,
      acctErr: '',
      acctType: '',
      freq: '',
      confirm: false,
      agree: false,
      tips: true,
    };
  }
  // Application bodies for POST /v1/public/applications/{vendor,rider}. Files are
  // the File objects picked in the form; the API client uploads them and swaps in
  // { key, name }. payouts.bankCode and location.lat/lng are also filled in there.
  // The phone comes from the applicant token, so it isn't in the body.
  vendorPayload(v) {
    const f = (m) => (m ? m.file : undefined);
    const pick = (o) => Object.fromEntries(Object.entries(o).filter(([, x]) => x !== undefined && x !== '' && x !== null && !(Array.isArray(x) && !x.length)));
    const pin = v.pin || v.gps || v.coords;
    const call = v.waSame ? v.wa : v.phone;
    const photos = [v.storefront, ...v.photos].filter(Boolean).map(f).filter(Boolean);
    const acctOk = v.acct.length === 10;
    const data = {
      business: pick({
        name: v.bizName.trim(),
        type: BUSINESS_TYPES[v.bizType],
        otherType: v.bizType === 'Other' ? v.otherType.trim() : undefined,
        sells: v.sells,
        description: v.desc.trim(),
        branches: BRANCHES[v.branches],
        apps: v.apps.includes('Yes, on other apps') ? ['other'] : undefined,
        logo: f(v.logo),
        photos,
      }),
      location: pick({
        address: v.address.trim(),
        area: v.area,
        lat: pin?.lat,
        lng: pin?.lng,
        landmark: v.landmark.trim(),
        hours: v.hoursTouched ? v.hours.map((h, i) => ({ day: this.DAYS[i].toLowerCase(), open: h.open, from: h.from, to: h.to })) : undefined,
        prepTime: PREP_TIMES[v.prep],
      }),
      contact: pick({
        owner: v.owner.trim(),
        role: CONTACT_ROLES[v.role],
        whatsapp: v.wa,
        callPhone: call,
        email: v.email.trim(),
        channels: v.channels.map((c) => ORDER_CHANNELS[c]),
        secondContact: v.c2name || v.c2phone ? pick({ name: v.c2name, phone: v.c2phone }) : undefined,
      }),
      payouts: pick({
        bankName: v.bank,
        accountNumber: acctOk ? v.acct : undefined,
        accountName: acctOk ? v.acctName : undefined,
        accountType: ACCOUNT_TYPES[v.acctType],
        frequency: PAYOUT_FREQUENCIES[v.freq],
      }),
      agent: pick({ name: v.agentName.trim() }),
    };
    for (const k of Object.keys(data)) if (!Object.keys(data[k]).length) delete data[k];
    return { data };
  }
  // True when nothing at all has been filled in (the one thing we refuse to save).
  vEmpty(v) {
    const { agent, ...rest } = this.vendorPayload(v).data;
    return !Object.values(rest).some((o) => Object.keys(o).length);
  }
  // The reverse of vendorPayload: a saved draft's `data` back into form state. Files and
  // the phone verification aren't saved, so the applicant re-picks and re-verifies those.
  vendorFromDraft(data) {
    const keyOf = (map, val) => Object.keys(map).find((k) => map[k] === val) ?? '';
    const b = data?.business ?? {},
      l = data?.location ?? {},
      c = data?.contact ?? {},
      p = data?.payouts ?? {};
    const v = this.freshV();
    const hours = Array.isArray(l.hours) ? l.hours : [];
    const put = (obj) => {
      for (const [k, x] of Object.entries(obj)) if (x !== undefined && x !== '' && x !== null) v[k] = x;
    };
    put({
      bizName: b.name,
      bizType: keyOf(BUSINESS_TYPES, b.type),
      otherType: b.otherType,
      sells: b.sells,
      desc: b.description,
      branches: keyOf(BRANCHES, b.branches),
      apps: b.apps?.length ? ['Yes, on other apps'] : undefined,
      address: l.address,
      addrPicked: l.lat != null && l.lng != null ? true : undefined,
      coords: l.lat != null && l.lng != null ? { lat: l.lat, lng: l.lng } : undefined,
      area: l.area,
      landmark: l.landmark,
      prep: keyOf(PREP_TIMES, l.prepTime),
      owner: c.owner,
      role: keyOf(CONTACT_ROLES, c.role),
      email: c.email,
      agentName: data?.agent?.name,
      channels: c.channels?.map((x) => keyOf(ORDER_CHANNELS, x)).filter(Boolean),
      c2name: c.secondContact?.name,
      c2phone: c.secondContact?.phone,
      bank: p.bankName,
      acct: p.accountNumber,
      acctName: p.accountName,
      acctType: keyOf(ACCOUNT_TYPES, p.accountType),
      freq: keyOf(PAYOUT_FREQUENCIES, p.frequency),
    });
    if (c.whatsapp) v.wa = c.whatsapp;
    if (c.callPhone && c.callPhone !== c.whatsapp) Object.assign(v, { phone: c.callPhone, waSame: false });
    if (hours.length === 7)
      v.hours = this.DAYS.map((day, i) => {
        const h = hours.find((x) => x.day === day.toLowerCase()) ?? hours[i];
        return { open: !!h.open, from: h.from, to: h.to };
      });
    return v;
  }
  // Nothing is saved to the server until the agent taps Save or Submit (saveVendor below).
  autosaveVendorDraft() {}
  // The reverse of riderPayload (files and phone verification aren't saved).
  riderFromDraft(data) {
    const keyOf = (map, val) => Object.keys(map).find((k) => map[k] === val) ?? '';
    const a = data?.about ?? {},
      ve = data?.vehicle ?? {},
      p = data?.payouts ?? {};
    const r = this.freshR();
    const put = (obj) => {
      for (const [k, x] of Object.entries(obj)) if (x !== undefined && x !== '' && x !== null) r[k] = x;
    };
    put({
      name: a.name,
      email: a.email,
      area: a.area,
      vehicle: keyOf(VEHICLES, ve.type),
      plate: ve.plate,
      owns: keyOf(OWNERSHIP, ve.ownership),
      apps: ve.apps?.length ? ve.apps : undefined,
      exp: keyOf(EXPERIENCE, ve.experience),
      bank: p.bankName,
      acct: p.accountNumber,
      acctName: p.accountName,
    });
    return r;
  }
  riderPayload(r) {
    const f = (m) => (m ? m.file : undefined);
    return {
      data: {
        about: { name: r.name.trim(), email: r.email.trim(), area: r.area },
        vehicle: {
          type: VEHICLES[r.vehicle],
          plate: r.plate.trim() || undefined,
          ownership: OWNERSHIP[r.owns],
          apps: r.apps.filter((a) => a !== 'None'),
          experience: EXPERIENCE[r.exp],
        },
        payouts: { bankName: r.bank, accountNumber: r.acct, accountName: r.acctName },
      },
      consents: { terms: r.agree, marketing: false },
    };
  }
  freshR() {
    return {
      name: '',
      phone: '',
      otpSent: false,
      otp: '',
      phoneOk: false,
      email: '',
      area: '',
      dob: '',
      vehicle: '',
      plate: '',
      owns: '',
      apps: [],
      exp: '',
      bank: '',
      bankQ: '',
      acct: '',
      acctName: '',
      acctChecking: false,
      acctErr: '',
      confirm: false,
      agree: false,
    };
  }
  state = {
    hero: 0,
    cust: false,
    cat: 'Most Popular',
    car: 1,
    stepOpen: 0,
    ...this.fromLocation(),
    w: 1280,
    menu: false,
    dl: false,
    toast: null,
    spend: 40000,
    ccat: 'Food',
    faqTab: 'Customers',
    banks: null, // bank names, loaded on first use of a payout step
    banksErr: '',
    faqQ: '',
    open: {},
    v: this.freshV(),
    step: 0,
    tried: {},
    vDone: false,
    appId: '',
    saveLater: false,
    saveTo: '',
    submitting: false,
    submitErr: '',
    r: this.freshR(),
    rstep: 0,
    rtried: {},
    rDone: false,
    rId: '',
    st: { q: '', otpSent: false, otp: '', result: null, err: '' },
    c: { name: '', contact: '', iam: 'Customer', topic: '', msg: '', sent: false, tried: false },
    sub: { name: '', email: '', ok: false, sent: false },
    ...this.loadDraft(),
  };
  // Vendor and rider application forms are autosaved in localStorage so a refresh
  // doesn't lose them. Picked files can't be stored, so those are re-picked.
  loadDraft() {
    let d;
    try {
      d = JSON.parse(window.localStorage.getItem(DRAFT_KEY));
    } catch (e) {}
    if (!d || typeof d !== 'object') return {};
    const out = {};
    // A phone verification token is only trusted for a short while.
    const fresh = Date.now() - (d.at || 0) < PHONE_TOKEN_TTL_MS;
    const revive = (blank, saved, step, lastStep) => {
      const form = { ...blank, ...saved, places: [], acctChecking: false, acctErr: '', otpSent: false, otp: '' };
      if (!fresh || !form.phoneToken) Object.assign(form, { phoneOk: false, phoneToken: undefined });
      if (!fresh) form.capToken = ''; // capture sessions expire after 24h
      return { form, step: Math.min(step, lastStep) };
    };
    if (d.v) {
      const { form, step } = revive(this.freshV(), d.v, d.step || 0, this.VSTEPS.length - 1);
      Object.assign(out, { v: form, step });
    }
    if (d.r) {
      const { form, step } = revive(this.freshR(), d.r, d.rstep || 0, this.RSTEPS.length - 1);
      Object.assign(out, { r: form, rstep: step });
    }
    return out;
  }
  saveDraft() {
    const s = this.state;
    const refs = { v: s.v, step: s.step, r: s.r, rstep: s.rstep, vDone: s.vDone, rDone: s.rDone };
    if (this.draftRefs && Object.keys(refs).every((k) => this.draftRefs[k] === refs[k])) return;
    this.draftRefs = refs;
    // Picked files are File objects wrapped in metadata; neither fits in localStorage.
    const clean = (o) => {
      const json = JSON.stringify(o, (_, val) =>
        val instanceof File || (val && typeof val === 'object' && val.file instanceof File) ? undefined : val,
      );
      return { data: JSON.parse(json, (_, v) => (Array.isArray(v) ? v.filter((x) => x != null) : v)) };
    };
    try {
      const v = s.vDone ? null : clean(s.v);
      const r = s.rDone ? null : clean(s.r);
      if (!v && !r) {
        window.localStorage.removeItem(DRAFT_KEY);
        draftFiles.clear();
        return;
      }
      window.localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({ at: Date.now(), v: v?.data, step: s.step, r: r?.data, rstep: s.rstep }),
      );
    } catch (e) {}
    this.syncDraftFiles('v', s.vDone ? null : s.v);
    this.syncDraftFiles('r', s.rDone ? null : s.r);
  }
  // Keeps the files of one form in IndexedDB, one entry per file field.
  syncDraftFiles(S, form) {
    if (!this.draftFilesReady) return; // still restoring; don't wipe what's stored
    const isMeta = (m) => m && typeof m === 'object' && m.file instanceof File;
    const fields = {};
    for (const [k, val] of Object.entries(form || {})) {
      if (isMeta(val)) fields[k] = [val];
      else if (Array.isArray(val) && val.some(isMeta)) fields[k] = val.filter(isMeta);
    }
    const prev = (this.draftFileSig = this.draftFileSig || {});
    const keys = new Set([...Object.keys(fields), ...Object.keys(prev).filter((k) => k.startsWith(S + ':')).map((k) => k.slice(2))]);
    for (const k of keys) {
      const list = fields[k] || [];
      const sig = list.map((m) => m.file);
      const old = prev[S + ':' + k] || [];
      if (sig.length === old.length && sig.every((f, i) => f === old[i])) continue;
      prev[S + ':' + k] = sig;
      if (!list.length) draftFiles.remove(S + ':' + k);
      else
        draftFiles.put(S + ':' + k, {
          multi: Array.isArray(form[k]),
          items: list.map((m) => ({ name: m.name, size: m.size, pdf: m.pdf, file: m.file })),
        });
    }
  }
  // The API rejected the applicant token (missing or expired), so the phone has to
  // be verified again. Everything else the applicant typed is kept.
  reverify(S, step) {
    this.setState((st) => ({
      submitting: false,
      [S]: { ...st[S], phoneOk: false, phoneToken: undefined, otpSent: false, otp: '' },
      [S === 'v' ? 'step' : 'rstep']: step,
    }));
    this.toast('Please verify your phone number again to submit.');
    try {
      window.scrollTo({ top: 0 });
    } catch (e) {}
  }
  // Puts the files stored for a form back into it (images get their preview again).
  async restoreDraftFiles(S, blank) {
    const patch = {};
    for (const k of Object.keys(blank)) {
      const saved = await draftFiles.get(S + ':' + k);
      if (!saved?.items?.length) continue;
      const items = await Promise.all(
        saved.items.map(
          (m) =>
            new Promise((resolve) => {
              if (m.pdf) return resolve({ ...m, url: null });
              const rd = new FileReader();
              rd.onload = () => resolve({ ...m, url: rd.result });
              rd.onerror = () => resolve({ ...m, url: null });
              rd.readAsDataURL(m.file);
            }),
        ),
      );
      patch[k] = saved.multi ? items : items[0];
      (this.draftFileSig = this.draftFileSig || {})[S + ':' + k] = items.map((m) => m.file);
    }
    if (Object.keys(patch).length) this.setState((st) => ({ [S]: { ...st[S], ...patch } }));
  }
  toast(m) {
    clearTimeout(this.tt);
    this.setState({ toast: m });
    this.tt = setTimeout(() => this.setState({ toast: null }), 2600);
  }
  fromLocation() {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    if (path === '/legal' || path.startsWith('/legal/')) {
      const slug = path.slice('/legal/'.length);
      const legal = Object.keys(LEGAL).find((k) => LEGAL[k] === slug) || 'Terms of Service';
      return { page: 'legal', legal };
    }
    const page = Object.keys(ROUTES).find((k) => ROUTES[k] === path) || 'home';
    return { page, legal: 'Terms of Service' };
  }
  // Addresses end in a slash, matching the canonical URLs and the static pages.
  pathFor(page, legal) {
    const path = page === 'legal' ? '/legal/' + (LEGAL[legal] || 'terms') : ROUTES[page] || '/';
    return path === '/' ? path : path + '/';
  }
  // Title, description, social tags and canonical for the page on screen (from seo.js), so
  // in-app navigation leaves the same head a direct visit gets.
  syncTitle() {
    const s = this.state;
    const legal = LEGAL_SEO[s.legal] || LEGAL_SEO['Terms of Service'];
    const seo = s.page === 'legal' ? { ...legal, path: '/legal/' + legal.slug + '/' } : PAGE_SEO[s.page] || PAGE_SEO.home;
    const url = SITE + seo.path;
    document.title = seo.title;
    const set = (sel, attr, val) => {
      const el = document.head.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    };
    set('meta[name="description"]', 'content', seo.desc);
    set('meta[property="og:title"]', 'content', seo.title);
    set('meta[property="og:description"]', 'content', seo.desc);
    set('meta[property="og:url"]', 'content', url);
    set('meta[name="twitter:title"]', 'content', seo.title);
    set('meta[name="twitter:description"]', 'content', seo.desc);
    set('link[rel="canonical"]', 'href', url);
  }
  onPop = () => {
    this.setState({ ...this.fromLocation(), menu: false });
    this.syncTitle();
  };
  componentDidMount() {
    window.addEventListener('popstate', this.onPop);
    Promise.all([this.restoreDraftFiles('v', this.freshV()), this.restoreDraftFiles('r', this.freshR())])
      .catch(() => {})
      .then(() => {
        this.draftFilesReady = true;
      });
    const s = this.state,
      path = this.pathFor(s.page, s.legal);
    // Unknown paths fall back to home; normalise the address bar to match.
    if (path !== window.location.pathname)
      window.history.replaceState(null, '', path + window.location.search);
    this.syncTitle();
    this.openResumeLink();
  }
  // A saved-for-later link carries two params: ?resume_kind=vendor|rider&resume_token=<token>
  // (an older ?resume=<token> link is treated as a vendor one).
  openResumeLink() {
    const q = new URLSearchParams(window.location.search);
    const resumeToken = q.get('resume_token') || q.get('resume');
    if (!resumeToken) return;
    const kind = q.get('resume_kind') === 'rider' ? 'rider' : 'vendor';
    const clean = () => {
      for (const k of ['resume_kind', 'resume_token', 'resume']) q.delete(k);
      const rest = q.toString();
      window.history.replaceState(null, '', window.location.pathname + (rest ? '?' + rest : ''));
    };
    const load = kind === 'rider' ? api.loadRiderResume : api.loadVendorResume;
    load({ resumeToken }).then(
      ({ step, data }) => {
        clean();
        if (!data) return this.toast("We couldn't open that saved application.");
        if (kind === 'rider') {
          this.setState({
            r: this.riderFromDraft(data),
            rstep: Math.max(0, Math.min(step, this.RSTEPS.length - 1)),
            rDone: false,
            rtried: {},
          });
          this.go('rideApply');
        } else {
          this.setState({
            v: this.vendorFromDraft(data),
            step: Math.max(0, Math.min(step, this.VSTEPS.length - 1)),
            vDone: false,
            tried: {},
          });
          this.go('apply');
        }
        this.toast('Welcome back. Verify your phone and re-add your files to continue.');
      },
      (err) => {
        clean();
        this.toast(err.message);
      },
    );
  }
  componentDidUpdate() {
    this.saveDraft();
  }
  componentWillUnmount() {
    window.removeEventListener('popstate', this.onPop);
    clearTimeout(this.placesT);
  }
  go = (p) => {
    this.setState({ page: p, menu: false });
    const path = this.pathFor(p, this.state.legal);
    if (path !== window.location.pathname) window.history.pushState(null, '', path);
    this.syncTitle();
    try {
      window.scrollTo({ top: 0 });
    } catch (e) {}
  };
  // Every Download app button goes to the waitlist until the apps are in the stores.
  // The utm tags let the waitlist inbox tell these sign-ups apart from ad traffic.
  dl = () => {
    window.location.href = '/waitlist/?utm_source=wheez.co&utm_medium=site&utm_campaign=download_app';
  };
  setV(k, val) {
    this.setState((s) => ({ v: { ...s.v, [k]: val, ...(k === 'hours' ? { hoursTouched: true } : {}) }, submitErr: '' }));
  }
  setR(k, val) {
    this.setState((s) => ({ r: { ...s.r, [k]: val } }));
  }
  tog(arr, x) {
    return arr.includes(x) ? arr.filter((y) => y !== x) : [...arr, x];
  }
  file(e, cb, imgOnly) {
    const f = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!f) return;
    const okT = imgOnly ? /^image\/(png|jpe?g|webp|heic|heif)$/ : /^(image\/(png|jpe?g)|application\/pdf)$/;
    if (!okT.test(f.type)) {
      cb(null, imgOnly ? 'Use a JPG, PNG, HEIC or WebP image.' : 'Wrong file type. Use PDF, JPG or PNG.');
      return;
    }
    const maxMb = imgOnly ? 10 : 5; // photos are compressed before upload
    if (f.size > maxMb * 1024 * 1024) {
      cb(null, 'File too large. Max ' + maxMb + 'MB.');
      return;
    }
    const meta = {
      name: f.name,
      size: (f.size / 1024 / 1024).toFixed(1) + ' MB',
      url: null,
      pdf: f.type === 'application/pdf',
      file: f, // sent to the API on submit
    };
    if (meta.pdf) {
      cb(meta);
      return;
    }
    const rd = new FileReader();
    rd.onload = () => cb({ ...meta, url: /^image\/hei[cf]$/.test(f.type) ? null : rd.result });
    rd.readAsDataURL(f);
  }
  digits(x, n) {
    return String(x).replace(/\D/g, '').slice(0, n);
  }
  emailOk(x) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x);
  }
  // Same minimum lengths as POST /v1/public/contact.
  contactMissing(c) {
    return c.name.trim().length < 2 || c.contact.trim().length < 5 || c.msg.trim().length < 5;
  }
  phoneOk(x) {
    return /^0?[789][01]\d{8}$/.test(x);
  }
  checkAcct(kind) {
    const S = kind === 'v' ? 'v' : 'r',
      o = this.state[S];
    if (o.acct.length !== 10 || !o.bank) return;
    this.setState((s) => ({ [S]: { ...s[S], acctChecking: true, acctName: '', acctErr: '' } }));
    const req = { bank: o.bank, accountNumber: o.acct };
    const stale = () => this.state[S].acct !== req.accountNumber || this.state[S].bank !== req.bank;
    api
      .resolveBankAccount({
        ...req,
        // Only used by the mock to echo a plausible account name.
        nameHint:
          (kind === 'v' ? o.bizName || 'Your business' : o.name || 'Account holder').toUpperCase() +
          (kind === 'v' && o.acctType === 'Business account' ? ' LTD' : ''),
      })
      .then(
        (res) => {
          if (stale()) return;
          this.setState((s) => ({ [S]: { ...s[S], acctChecking: false, acctName: res.accountName } }));
        },
        (err) => {
          if (stale()) return;
          this.setState((s) => ({
            [S]: {
              ...s[S],
              acctChecking: false,
              acctErr: err.message || 'Account not found. Check the number and bank.',
            },
          }));
        },
      );
  }
  // Nothing is required. These only flag a value that WAS entered but is malformed.
  vErr(i) {
    const v = this.state.v,
      e = {};
    if (i === 0) {
      if (v.wa && !this.phoneOk(v.wa)) e.wa = 'Enter a valid Nigerian number, e.g. 0803 123 4567.';
      if (!v.waSame && v.phone && !this.phoneOk(v.phone)) e.phone = 'Enter a valid Nigerian number, e.g. 0803 123 4567.';
    }
    if (i === 3) {
      if (v.email && !this.emailOk(v.email)) e.email = 'Enter a valid email address.';
      if (v.c2phone && !this.phoneOk(v.c2phone)) e.c2phone = 'Enter a valid Nigerian number.';
    }
    if (i === 4) {
      if (v.acct && v.acct.length !== 10) e.acct = 'Account number must be 10 digits.';
      else if (v.acct && v.acctErr) e.acct = v.acctErr;
    }
    return e;
  }
  rErr(i) {
    const r = this.state.r,
      e = {};
    if (i === 0) {
      if (r.name.trim().split(' ').length < 2) e.name = 'Enter your full name.';
      if (!this.phoneOk(r.phone)) e.phone = 'Enter a valid Nigerian number.';
      else if (!r.phoneOk) e.phone = 'Verify this number with the code we send.';
      if (!this.emailOk(r.email)) e.email = 'Enter a valid email.';
      if (!r.area) e.area = 'Pick the area you ride in.';
    }
    if (i === 1) {
      if (!r.vehicle) e.vehicle = 'Pick your vehicle.';
      if (r.vehicle && r.vehicle !== 'Bicycle' && r.plate.trim().length < 5)
        e.plate = 'Enter your plate number.';
      if (!r.owns) e.owns = 'Tell us who owns it.';
      if (!r.exp) e.exp = 'Pick your experience.';
    }
    if (i === 2) {
      if (!r.bank) e.bank = 'Pick your bank.';
      if (r.acct.length !== 10) e.acct = 'Account number must be 10 digits.';
      else if (r.acctErr) e.acct = r.acctErr;
      else if (!r.acctName) e.acct = 'Waiting for account check…';
    }
    if (i === 3) {
      if (!r.confirm) e.confirm = 'Please confirm.';
      if (!r.agree) e.agree = 'You need to agree to continue.';
    }
    return e;
  }
  // Suggestions are street-level, so keep the house number the vendor typed.
  withHouseNo(typed, label) {
    const no = (typed.match(/^\s*(\d+[A-Za-z]?)\b/) || [])[1];
    return no && !/^\d/.test(label) ? no + ' ' + label : label;
  }
  // Store address: suggestions come from GET /v1/public/places/autocomplete
  // (debounced). Picking one also gives the store's coordinates.
  onAddress(address) {
    this.setState((st) => ({ v: { ...st.v, address, addrPicked: false, coords: null } }));
    clearTimeout(this.placesT);
    if (address.trim().length < 3) {
      this.setState((st) => ({ v: { ...st.v, places: [] } }));
      return;
    }
    this.placesT = setTimeout(() => {
      api.placeSuggestions(address.trim()).then(
        (places) => {
          if (this.state.v.address === address) this.setState((st) => ({ v: { ...st.v, places } }));
        },
        () => {}, // suggestions are optional; the address is geocoded on submit anyway
      );
    }, 300);
  }
  // Phone number with SMS verification, shared by the vendor contact step and
  // the rider "About you" step. A verified phone gives the applicant token the
  // application is submitted with. S is the form's state key ('v' or 'r').
  phoneField(S, purpose, step, err) {
    const o = this.state[S];
    const triedKey = S === 'v' ? 'tried' : 'rtried';
    const patch = (p) => this.setState((st) => ({ [S]: { ...st[S], ...p } }));
    return this.F({
      kind: 'phone',
      label: 'Phone number',
      req: 1,
      err,
      value: o.phone,
      onChange: (e) => patch({ phone: this.digits(e.target.value, 11), phoneOk: false, otpSent: false, otp: '' }),
      verified: o.phoneOk,
      notVerified: !o.phoneOk,
      otpSent: o.otpSent && !o.phoneOk,
      canVerify: !o.otpSent && !o.phoneOk,
      otp: o.otp,
      verify: () => {
        if (!this.phoneOk(o.phone)) {
          this.setState((st) => ({ [triedKey]: { ...st[triedKey], [step]: true } }));
          return;
        }
        const phone = o.phone;
        api.requestPhoneOtp({ phone, purpose }).then(
          (res) => {
            if (this.state[S].phone !== phone) return;
            patch({ otpSent: true, challengeId: res.challengeId });
            this.toast('Code sent to +234 ' + phone.replace(/^0/, ''));
          },
          (err2) => this.toast(err2.message),
        );
      },
      onOtp: (e) => {
        const c = this.digits(e.target.value, 6);
        patch({ otp: c });
        if (c.length !== 6) return;
        const phone = o.phone;
        api.verifyPhoneOtp({ challengeId: this.state[S].challengeId, code: c }).then(
          (res) => {
            if (this.state[S].phone !== phone) return;
            patch({ phoneOk: true, phoneToken: res.verificationToken });
            this.toast('Phone verified');
          },
          (err2) => {
            patch({ otp: '' });
            this.toast(err2.message);
          },
        );
      },
    });
  }
  F(o) {
    const kinds = [
      'text',
      'area',
      'chips',
      'cards',
      'upload',
      'check',
      'hours',
      'map',
      'phone',
      'gps',
      'bank',
      'acct',
      'note',
    ];
    const f = {
      label: '',
      req: '',
      hint: '',
      err: '',
      placeholder: '',
      value: '',
      options: [],
      inputMode: 'text',
      sugg: [],
      photos: [],
      canAdd: false,
      rows: [],
      list: [],
      ...o,
    };
    kinds.forEach((k) => (f['is' + k[0].toUpperCase() + k.slice(1)] = f.kind === k));
    f.hasErr = !!f.err;
    f.hasHint = !!f.hint;
    f.reqMark = f.req ? ' *' : '';
    f.bd = f.err ? '#FF0000' : '#E2DDD8';
    return f;
  }
  opt(list, isOn, pick, multi) {
    return list.map((l) => {
      const on = isOn(l);
      return {
        l,
        on,
        onClick: () => pick(l),
        bg: on ? '#111' : '#fff',
        fg: on ? '#fff' : '#111',
        bd: on ? '#111' : '#E2DDD8',
        tick: multi && on ? '✓ ' : '',
      };
    });
  }
  up(meta, err, set, label, req, hint, imgOnly) {
    return this.F({
      kind: 'upload',
      label,
      req,
      hint: hint || 'PDF, JPG or PNG · max 5MB',
      err,
      has: !!meta,
      empty: !meta,
      name: meta ? meta.name : '',
      size: meta ? meta.size : '',
      isImg: !!(meta && meta.url),
      noImg: !(meta && meta.url),
      thumb: meta && meta.url ? 'url(' + meta.url + ')' : 'none',
      onFile: (e) =>
        this.file(
          e,
          (m, er) => {
            if (er) this.toast(er);
            else set(m);
          },
          imgOnly,
        ),
      remove: () => set(null),
      accept: imgOnly ? 'image/png,image/jpeg,image/webp,image/heic' : 'application/pdf,image/png,image/jpeg',
    });
  }
  // "Use my current location" → saves the device's GPS position (lat/lng) on the form.
  useMyLocation() {
    if (!navigator.geolocation) return this.setV('gpsErr', 'This device cannot share its location. Type the address instead.');
    this.setState((st) => ({ v: { ...st.v, gpsBusy: true, gpsErr: '' } }));
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        this.setState((st) => ({ v: { ...st.v, gpsBusy: false, gps: { lat: pos.coords.latitude, lng: pos.coords.longitude } } })),
      () => this.setState((st) => ({ v: { ...st.v, gpsBusy: false, gpsErr: 'Could not get the location. Allow location access or type the address.' } })),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    );
  }
  vFields() {
    const s = this.state,
      v = s.v,
      E = s.tried[s.step] ? this.vErr(s.step) : {},
      set = (k) => (e) => this.setV(k, e.target.value),
      S = (k, x) => this.setV(k, x);
    if (s.step === 0)
      return [
        this.F({ kind: 'note', label: 'Quick capture', hint: 'Takes about a minute. Everything is optional; the rest can be completed later.' }),
        this.F({
          kind: 'text',
          label: 'Restaurant / store name',
          placeholder: "e.g. Mama Tee's Kitchen",
          value: v.bizName,
          onChange: set('bizName'),
        }),
        this.F({
          kind: 'text',
          label: 'WhatsApp number (for orders)',
          inputMode: 'tel',
          placeholder: '0803 123 4567',
          value: v.wa,
          onChange: (e) => this.setV('wa', this.digits(e.target.value, 11)),
          err: E.wa,
        }),
        this.F({
          kind: 'check',
          label: 'Phone number for calls is the same as WhatsApp number',
          on: v.waSame,
          toggle: () => S('waSame', !v.waSame),
        }),
        ...(!v.waSame
          ? [
              this.F({
                kind: 'text',
                label: 'Phone number for calls',
                inputMode: 'tel',
                placeholder: '0803 123 4567',
                value: v.phone,
                onChange: (e) => this.setV('phone', this.digits(e.target.value, 11)),
                err: E.phone,
              }),
            ]
          : []),
        {
          ...this.up(v.storefront, '', (m) => S('storefront', m), 'Storefront photo', 0, 'Take a photo or choose from your gallery · JPG, PNG, HEIC or WebP · max 10MB', true),
        },
        this.F({
          kind: 'gps',
          label: 'Location',
          hint: v.gps ? 'Saved: ' + v.gps.lat.toFixed(5) + ', ' + v.gps.lng.toFixed(5) : v.gpsErr || 'Stand at the store entrance, then tap the button.',
          gpsBusy: !!v.gpsBusy,
          gpsLabel: v.gpsBusy ? 'Finding you…' : v.gps ? 'Update my location' : 'Use my current location',
          getGps: () => this.useMyLocation(),
        }),
        this.F({
          kind: 'text',
          label: 'Address (optional)',
          placeholder: 'Street and area',
          value: v.address,
          onChange: (e) => this.setState((st) => ({ v: { ...st.v, address: e.target.value, addrPicked: false, coords: null } })),
        }),
        this.F({
          kind: 'text',
          label: 'Agent name or ID',
          placeholder: 'Who is capturing this vendor?',
          value: v.agentName,
          onChange: set('agentName'),
        }),
      ];
    if (s.step === 1)
      return [
        this.F({
          kind: 'text',
          label: 'Business name',
          placeholder: "e.g. Mama Tee's Kitchen",
          value: v.bizName,
          onChange: set('bizName'),
          err: E.bizName,
        }),
        this.F({
          kind: 'cards',
          label: 'Business type',
          err: E.bizType,
          options: this.opt(
            this.TYPES,
            (x) => v.bizType === x,
            (x) => this.setState((st) => ({ v: { ...st.v, bizType: x, sells: [] } })),
          ),
        }),
        ...(v.bizType === 'Other'
          ? [
              this.F({
                kind: 'text',
                label: 'Tell us what you sell',
                      value: v.otherType,
                onChange: set('otherType'),
                err: E.otherType,
              }),
            ]
          : []),
        ...(v.bizType
          ? [
              this.F({
                kind: 'chips',
                label: 'What do you sell?',
                      err: E.sells,
                options: this.opt(
                  this.SELLS[v.bizType],
                  (x) => v.sells.includes(x),
                  (x) => S('sells', this.tog(v.sells, x)),
                  true,
                ),
              }),
            ]
          : []),
        this.F({
          kind: 'area',
          label: 'Short description',
          placeholder: "Tell customers what you're known for.",
          value: v.desc,
          onChange: (e) => this.setV('desc', e.target.value.slice(0, 160)),
          hint: v.desc.length + ' / 160',
        }),
        this.F({
          kind: 'chips',
          label: 'Number of branches',
          err: E.branches,
          hint: v.branches && v.branches !== '1' ? 'You can add your other branches after approval.' : '',
          options: this.opt(
            ['1', '2–5', '6+'],
            (x) => v.branches === x,
            (x) => S('branches', x),
          ),
        }),
        this.F({
          kind: 'chips',
          label: 'Are you already on any delivery apps?',
          options: this.opt(
            ['Yes, on other apps', 'Not yet'],
            (x) => v.apps.includes(x),
            (x) =>
              S(
                'apps',
                x === 'Not yet'
                  ? ['Not yet']
                  : this.tog(
                      v.apps.filter((a) => a !== 'Not yet'),
                      x,
                    ),
              ),
            true,
          ),
        }),
        this.up(v.logo, '', (m) => S('logo', m), 'Logo', 0, 'Optional · JPG, PNG or WebP · max 5MB', true),
        this.F({
          kind: 'note',
          label: 'Store photos',
          hint: v.photos.length + ' of 5 added · optional',
          photos: v.photos.map((p, i) => ({
            thumb: 'url(' + p.url + ')',
            remove: () =>
              S(
                'photos',
                v.photos.filter((_, j) => j !== i),
              ),
          })),
          canAdd: v.photos.length < 5,
          onFile: (e) =>
            this.file(
              e,
              (m, er) => (er ? this.toast(er) : S('photos', [...this.state.v.photos, m].slice(0, 5))),
              true,
            ),
        }),
      ];
    if (s.step === 2)
      return [
        this.F({
          kind: 'text',
          label: 'Store address',
          placeholder: 'Start typing, e.g. 14 Admiralty Way, Lekki Phase 1',
          value: v.address,
          onChange: (e) => this.onAddress(e.target.value),
          err: E.address,
          sugg: v.addrPicked
            ? []
            : (v.places || []).slice(0, 3).map((x) => ({
                l: x.label,
                onClick: () =>
                  this.setState((st) => ({
                    v: {
                      ...st.v,
                      address: this.withHouseNo(st.v.address, x.label),
                      addrPicked: true,
                      places: [],
                      coords: { lat: x.lat, lng: x.lng },
                      area: this.AREAS.find((ar) => ar !== 'Other' && x.label.includes(ar)) || st.v.area,
                    },
                  })),
              })),
        }),
        this.F({
          kind: 'chips',
          label: 'Area / LGA',
          err: E.area,
          options: this.opt(
            this.AREAS,
            (x) => v.area === x,
            (x) => S('area', x),
          ),
        }),
        this.F({
          kind: 'text',
          label: 'Landmark / pickup instructions',
          placeholder: 'e.g. Blue gate opposite the filling station. Riders come to the side door.',
          value: v.landmark,
          onChange: set('landmark'),
        }),
        this.F({
          kind: 'hours',
          label: 'Opening hours',
          err: E.hours,
          rows: v.hours.map((h, i) => ({
            day: this.DAYS[i],
            open: h.open,
            closed: !h.open,
            from: h.from,
            to: h.to,
            track: h.open ? '#0E7A45' : '#D8D2CC',
            knob: h.open ? 19 : 3,
            label: h.open ? 'Open' : 'Closed',
            toggle: () =>
              S(
                'hours',
                v.hours.map((x, j) => (j === i ? { ...x, open: !x.open } : x)),
              ),
            onFrom: (e) =>
              S(
                'hours',
                v.hours.map((x, j) => (j === i ? { ...x, from: e.target.value } : x)),
              ),
            onTo: (e) =>
              S(
                'hours',
                v.hours.map((x, j) => (j === i ? { ...x, to: e.target.value } : x)),
              ),
          })),
          copyMon: () => {
            S(
              'hours',
              v.hours.map(() => ({ ...v.hours[0] })),
            );
            this.toast('Copied Monday to all days');
          },
        }),
        this.F({
          kind: 'chips',
          label: 'Average preparation / packing time',
          err: E.prep,
          options: this.opt(
            ['Under 15 min', '15–30 min', '30–45 min', '45+ min'],
            (x) => v.prep === x,
            (x) => S('prep', x),
          ),
        }),
      ];
    if (s.step === 3)
      return [
        this.F({
          kind: 'text',
          label: 'Owner / manager full name',
          value: v.owner,
          onChange: set('owner'),
          err: E.owner,
        }),
        this.F({
          kind: 'chips',
          label: 'Role',
          err: E.role,
          options: this.opt(
            ['Owner', 'Manager', 'Other'],
            (x) => v.role === x,
            (x) => S('role', x),
          ),
        }),
        this.F({
          kind: 'text',
          label: 'Email address',
          inputMode: 'email',
          placeholder: 'you@business.ng',
          value: v.email,
          onChange: set('email'),
          err: E.email,
        }),
        this.F({
          kind: 'chips',
          label: 'Where should we send new orders?',
          err: E.channels,
          options: this.opt(
            ['Vendor app push notification', 'Email', 'WhatsApp'],
            (x) => v.channels.includes(x),
            (x) => S('channels', this.tog(v.channels, x)),
            true,
          ),
        }),
        this.F({
          kind: 'text',
          label: 'Second contact name',
          hint: "Optional · someone we can reach if you're busy.",
          value: v.c2name,
          onChange: set('c2name'),
        }),
        this.F({
          kind: 'text',
          label: 'Second contact phone',
          inputMode: 'tel',
          value: v.c2phone,
          onChange: (e) => this.setV('c2phone', this.digits(e.target.value, 11)),
          err: E.c2phone,
        }),
      ];
    if (s.step === 4)
      return this.bankFields('v', E).map((x) => ({ ...x, req: '', reqMark: '' })).concat([
        this.F({
          kind: 'chips',
          label: 'Account type',
          err: E.acctType,
          options: this.opt(
            ['Business account', 'Personal account of owner'],
            (x) => v.acctType === x,
            (x) => {
              S('acctType', x);
              setTimeout(() => this.checkAcct('v'), 10);
            },
          ),
        }),
        this.F({
          kind: 'chips',
          label: 'Payout frequency',
          err: E.freq,
          options: this.opt(
            ['Daily', 'Weekly'],
            (x) => v.freq === x,
            (x) => S('freq', x),
          ),
        }),
      ]);
    return [];
  }
  // The bank list is loaded when a payout step first shows, not with the page,
  // so a failing bank service can't stop the rest of the site from loading.
  // After a failure it's retried when the user types in the bank field.
  loadBanks() {
    if (this.state.banks || this.banksLoading) return;
    this.banksLoading = true;
    api.loadBanks().then(
      (banks) => {
        this.banksLoading = false;
        this.setState({ banks, banksErr: '' });
      },
      () => {
        this.banksLoading = false;
        this.setState({ banksErr: "Couldn't load the bank list. Type again to retry." });
      },
    );
  }
  bankFields(kind, E) {
    const o = this.state[kind],
      setO = (k, x) => (kind === 'v' ? this.setV(k, x) : this.setR(k, x));
    if (!this.state.banksErr) this.loadBanks();
    const list = (this.state.banks || []).filter((b) => b.toLowerCase().includes(o.bankQ.toLowerCase())).slice(0, 8);
    return [
      this.F({
        kind: 'bank',
        label: 'Bank',
        req: 1,
        err: E.bank || this.state.banksErr,
        q: o.bankQ,
        picked: o.bank,
        hasPicked: !!o.bank,
        noPicked: !o.bank,
        onQ: (e) => {
          this.setState((s) => ({ [kind]: { ...s[kind], bankQ: e.target.value, bank: '' }, banksErr: '' }));
          this.loadBanks();
        },
        list: list.map((b) => ({
          l: b,
          onClick: () => {
            this.setState((s) => ({ [kind]: { ...s[kind], bank: b, bankQ: b, acctName: '' } }));
            setTimeout(() => this.checkAcct(kind), 10);
          },
        })),
        showList: !o.bank && o.bankQ.length > 0,
        clear: () => this.setState((s) => ({ [kind]: { ...s[kind], bank: '', bankQ: '', acctName: '' } })),
      }),
      this.F({
        kind: 'acct',
        label: 'Account number',
        req: 1,
        err: E.acct,
        value: o.acct,
        onChange: (e) => {
          const d = this.digits(e.target.value, 10);
          this.setState((s) => ({ [kind]: { ...s[kind], acct: d, acctName: '', acctErr: '' } }));
          if (d.length === 10) setTimeout(() => this.checkAcct(kind), 10);
        },
        checking: o.acctChecking,
        hasName: !!o.acctName,
        name: o.acctName,
        hint: "Payouts are sent. The account name should match your business or the owner's ID.",
      }),
    ];
  }
  rFields() {
    const s = this.state,
      r = s.r,
      E = s.rtried[s.rstep] ? this.rErr(s.rstep) : {},
      set = (k) => (e) => this.setR(k, e.target.value),
      S = (k, x) => this.setR(k, x);
    if (s.rstep === 0)
      return [
        this.F({
          kind: 'text',
          label: 'Full name',
          req: 1,
          value: r.name,
          onChange: set('name'),
          err: E.name,
        }),
        this.phoneField('r', 'rider_application', 0, E.phone),
        this.F({
          kind: 'text',
          label: 'Email address',
          req: 1,
          inputMode: 'email',
          value: r.email,
          onChange: set('email'),
          err: E.email,
        }),
        this.F({
          kind: 'chips',
          label: 'Where do you ride?',
          req: 1,
          err: E.area,
          options: this.opt(
            this.AREAS,
            (x) => r.area === x,
            (x) => S('area', x),
          ),
        }),
      ];
    if (s.rstep === 1)
      return [
        this.F({
          kind: 'cards',
          label: 'Vehicle',
          req: 1,
          err: E.vehicle,
          options: this.opt(
            ['Motorbike', 'Car', 'Van', 'Bicycle'],
            (x) => r.vehicle === x,
            (x) => S('vehicle', x),
          ),
        }),
        ...(r.vehicle && r.vehicle !== 'Bicycle'
          ? [
              this.F({
                kind: 'text',
                label: 'Plate number',
                req: 1,
                placeholder: 'LAG 482 KJA',
                value: r.plate,
                onChange: (e) => this.setR('plate', e.target.value.toUpperCase()),
                err: E.plate,
              }),
            ]
          : []),
        this.F({
          kind: 'chips',
          label: 'Who owns the vehicle?',
          req: 1,
          err: E.owns,
          options: this.opt(
            ['I own it', 'Hire purchase', 'Company / fleet'],
            (x) => r.owns === x,
            (x) => S('owns', x),
          ),
        }),
        this.F({
          kind: 'chips',
          label: 'Already riding with any partner apps?',
          options: this.opt(
            ['inDrive', 'Bolt', 'Kwik', 'Gokada', 'None'],
            (x) => r.apps.includes(x),
            (x) =>
              S(
                'apps',
                x === 'None'
                  ? ['None']
                  : this.tog(
                      r.apps.filter((a) => a !== 'None'),
                      x,
                    ),
              ),
            true,
          ),
        }),
        this.F({
          kind: 'chips',
          label: 'Delivery experience',
          req: 1,
          err: E.exp,
          options: this.opt(
            ['New to delivery', 'Under 1 year', '1–3 years', '3+ years'],
            (x) => r.exp === x,
            (x) => S('exp', x),
          ),
        }),
      ];
    if (s.rstep === 2) return this.bankFields('r', E);
    return [];
  }
  extraVals(s) {
    return {
      logoSrc: s.logoHot ? '/assets/wheez-w-red.png' : '/assets/wheez-w-white.png',
      logoColor: s.logoHot ? '#FF0000' : '#fff',
      logoIn: () => this.setState({ logoHot: true }),
      logoOut: () => this.setState({ logoHot: false }),
    };
  }
  renderVals() {
    if (!window.__wzTag)
      window.__wzTag = setInterval(
        () => window.__wzSite && window.__wzSite.setState((st) => ({ tag: ((st.tag || 0) + 1) % 2 })),
        2200,
      );
    if (!this.rz) {
      this.rz = true;
      const f = () => this.setState({ w: window.innerWidth });
      window.addEventListener('resize', f);
      setTimeout(f, 0);
    }
    if (!window.__wzHero)
      window.__wzHero = setInterval(
        () => window.__wzSite && window.__wzSite.setState((st) => ({ hero: 0 })),
        4200,
      );
    window.__wzSite = this;
    const s = this.state,
      P = s.page,
      M = s.w < 820,
      T = s.w < 1100,
      v = s.v,
      r = s.r;
    const HEROES = [['Same cart.', 'Smaller bill.']];
    const CI = {
      cart: 'M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6.2M9.5 20h.01M17 20h.01',
      food: 'M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.6 1.2-2.5 3.4-2.5 6.2 0 2.3 1 3.8 2.5 3.8v8',
      basket: 'M3 9h18l-2 11H5zM8 9l4-6 4 6M9 13v4M15 13v4',
      pill: 'M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7zM7 7l10 10',
      box: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',
      heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
      link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
      camera: 'M4 8h3l2-3h6l2 3h3v11H4zM15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z',
      tag: 'M3 12.6V4.5A1.5 1.5 0 0 1 4.5 3h8.1l8.4 8.4-9.6 9.6zM7.5 7.5h.01M9 15l6-6',
    };
    const CAT = {
      'Most Popular': [
        ['Jollof & chicken', 'food', ['Pre-paid']],
        ['Weekly groceries', 'basket', ['Tracked']],
        ['Pharmacy refill', 'pill', ['Rx checked', 'Pre-paid']],
        ['Suya night', 'food', ['Live tracking']],
        ['Baby essentials', 'box', ['Tracked']],
      ],
      Food: [
        ['Jollof & chicken', 'food', ['Pre-paid']],
        ['Suya night', 'food', ['Live tracking']],
        ['Small chops', 'heart', ['Pre-paid']],
      ],
      Groceries: [
        ['Weekly groceries', 'basket', ['Tracked']],
        ['Fresh produce', 'basket', ['Pre-paid']],
        ['Pantry staples', 'box', ['Tracked']],
      ],
      Pharmacy: [
        ['Pharmacy refill', 'pill', ['Rx checked', 'Pre-paid']],
        ['Vitamins', 'pill', ['Tracked']],
        ['Personal care', 'heart', ['Pre-paid']],
      ],
      'Essentials & more': [
        ['Baby essentials', 'box', ['Tracked']],
        ['Household', 'box', ['Pre-paid']],
        ['Drinks', 'cart', ['Tracked']],
      ],
    };
    const dotC = {
      'Most Popular': '#fff',
      Food: '#C8A46E',
      Groceries: '#8E1F55',
      Pharmacy: '#FF4F00',
      'Essentials & more': '#3DB0E4',
    };
    const list = CAT[s.cat],
      n = list.length,
      ci = ((s.car % n) + n) % n,
      vis = M ? [ci] : [ci - 1, ci, ci + 1].map((x) => (x + n) % n);
    const STEPS3 = [
      [
        'Build your cart',
        'Step 1',
        'Build your cart anywhere.',
        'Shop on your usual delivery app like you always do.',
        '#FFC72C',
        'cart',
      ],
      [
        'Bring it to Wheez',
        'Step 2',
        'Bring it to Wheez.',
        "Upload a screenshot of your cart from any delivery app and we'll read it.",
        '#3DB0E4',
        'link',
      ],
      [
        'Pay less & relax',
        'Step 3',
        'Pay less & relax.',
        'See your discounted price, pay safely, and track your order to your door.',
        '#C7B8E5',
        'tag',
      ],
    ];
    const on = {};
    [
      'home',
      'how',
      'sell',
      'apply',
      'riders',
      'rideApply',
      'status',
      'about',
      'faq',
      'contact',
      'legal',
    ].forEach((k) => (on[k] = P === k));
    // Page links are real <a href> (crawlable, open in a new tab); a plain click stays in the app.
    const G = (p) => (e) => {
      if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1)) return;
      e?.preventDefault?.();
      this.go(p);
    };
    const href = Object.fromEntries(Object.entries(PAGE_SEO).map(([k, v]) => [k, v.path]));
    const navLinks = [
      ['How It Works', 'how'],
      ['Sell on Wheez', 'sell'],
      ['Ride with us', 'riders'],
      ['About', 'about'],
      ['FAQ', 'faq'],
    ].map(([l, p]) => ({ l, href: href[p], onClick: G(p), u: P === p ? '#FFC72C' : 'transparent' }));
    const rate = this.props.data.savingsRates[s.ccat] ?? 0;
    // FAQ content comes from the API.
    const FAQ = Object.fromEntries(
      Object.entries(this.props.data.faq).map(([k, list]) => [k, list.map((x) => [x.q, x.a])]),
    );
    const faqItems = (list, pre) =>
      list
        .filter(([q, a]) => !s.faqQ || (q + a).toLowerCase().includes(s.faqQ.toLowerCase()))
        .map(([q, a]) => {
          const k = pre + q,
            o = !!s.open[k];
          return {
            q,
            a,
            open: o,
            rot: o ? '45deg' : '0deg',
            bg: o ? '#FFC72C' : '#fff',
            toggle: () => this.setState((st) => ({ open: { ...st.open, [k]: !st.open[k] } })),
          };
        });
    const vf = this.vFields(),
      vErrNow = this.vErr(s.step),
      vValid = !Object.keys(vErrNow).length;
    const vAnyErr = [0, 3, 4].some((n) => Object.keys(this.vErr(n)).length);
    const rf = this.rFields(),
      rErrNow = this.rErr(s.rstep),
      rValid = !Object.keys(rErrNow).length;
    const fmt = (n) => '₦' + Math.round(n).toLocaleString('en-US');
    const vSum = [
      {
        t: 'Quick capture',
        step: 0,
        rows: [
          ['Store', v.bizName],
          ['WhatsApp', v.wa ? '+234 ' + v.wa.replace(/^0/, '') : ''],
          ['Calls', (v.waSame ? v.wa : v.phone) ? '+234 ' + (v.waSame ? v.wa : v.phone).replace(/^0/, '') : ''],
          ['Storefront photo', v.storefront ? v.storefront.name : ''],
          ['GPS', v.gps ? v.gps.lat.toFixed(5) + ', ' + v.gps.lng.toFixed(5) : ''],
          ['Agent', v.agentName],
        ],
      },
      {
        t: 'Business',
        step: 1,
        rows: [
          ['Type', v.bizType === 'Other' ? v.otherType : v.bizType],
          ['Sells', v.sells.join(', ')],
          ['Branches', v.branches],
          ['Delivery apps', v.apps.join(', ')],
          ['Logo', v.logo ? v.logo.name : ''],
          ['Photos', v.photos.length ? v.photos.length + ' added' : ''],
        ],
      },
      {
        t: 'Location & Hours',
        step: 2,
        rows: [
          ['Address', v.address],
          ['Area', v.area],
          ['Landmark', v.landmark],
          ['Hours', v.hoursTouched ? v.hours.filter((h) => h.open).length + ' days open' : ''],
          ['Prep time', v.prep],
        ],
      },
      {
        t: 'Contact',
        step: 3,
        rows: [
          ['Name', v.owner ? v.owner + (v.role ? ' (' + v.role + ')' : '') : ''],
          ['Email', v.email],
          ['New orders via', v.channels.join(', ')],
        ],
      },
      {
        t: 'Payouts',
        step: 4,
        rows: [
          ['Bank', v.bank],
          ['Account', v.acct ? v.acct + (v.acctName ? ' · ' + v.acctName : '') : ''],
          ['Type', v.acctType],
          ['Frequency', v.freq],
        ],
      },
    ].map((c) => ({
      ...c,
      rows: c.rows.map(([k, x]) => ({ k, x: x || '—' })),
      edit: () => this.setState({ step: c.step }),
    }));
    const rSum = [
      {
        t: 'About you',
        step: 0,
        rows: [
          ['Name', r.name],
          ['Phone', '+234 ' + r.phone.replace(/^0/, '') + (r.phoneOk ? ' ✓ verified' : '')],
          ['Email', r.email],
          ['Area', r.area],
        ],
      },
      {
        t: 'Vehicle',
        step: 1,
        rows: [
          ['Vehicle', r.vehicle + (r.plate ? ' · ' + r.plate : '')],
          ['Ownership', r.owns],
          ['Partner apps', r.apps.join(', ') || '—'],
          ['Experience', r.exp],
        ],
      },
      {
        t: 'Payouts',
        step: 2,
        rows: [
          ['Bank', r.bank],
          ['Account', r.acct + ' · ' + r.acctName],
        ],
      },
    ].map((c) => ({
      ...c,
      rows: c.rows.map(([k, x]) => ({ k, x: x || '—' })),
      edit: () => this.setState({ rstep: c.step }),
    }));
    const prog = (steps, cur) =>
      steps.map((l, i) => ({
        l,
        n: String(i + 1),
        bg: i < cur ? '#0E7A45' : i === cur ? '#FF0000' : '#fff',
        fg: i <= cur ? '#fff' : '#8C847E',
        bd: i < cur ? '#0E7A45' : i === cur ? '#FF0000' : '#E2DDD8',
        lw: i < cur ? '#0E7A45' : '#E2DDD8',
        line: i === steps.length - 1 ? 'transparent' : i < cur ? '#0E7A45' : '#E2DDD8',
        mark: i < cur ? '✓' : String(i + 1),
      }));
    // Save = keep what's filled in so far on this vendor's record. Submit = same call, then the thank-you screen.
    // Only a completely empty form is refused; nothing else is required.
    const saveVendor = (finish) => {
      this.setState((st2) => ({ tried: { ...st2.tried, 0: true, 3: true, 4: true } }));
      if (this.vEmpty(v)) return this.toast('Fill in at least one field first.');
      if (vAnyErr) return this.toast('Fix the highlighted fields');
      if (s.submitting) return;
      this.setState({ submitting: true, submitErr: '' });
      const draft = this.vendorPayload(v);
      api.saveVendorCapture({ data: draft.data, step: s.step, token: v.capToken, source: v.agentName.trim() ? 'FIELD_AGENT' : 'WEBSITE' }).then(
        (res) => {
          this.setState((st2) => ({ submitting: false, v: { ...st2.v, capToken: res.captureToken }, ...(finish ? { vDone: true, appId: res.applicationId } : {}) }));
          this.toast('Vendor saved. Missing details can be completed later.');
          if (finish) {
            try {
              window.scrollTo({ top: 0 });
            } catch (e) {}
          }
        },
        (err) => {
          if (err.code === 'bank_not_found') this.toast(err.message);
          else this.toast(err.message || "Couldn't save. Your answers are kept. Try again.");
          this.setState({ submitting: false, submitErr: err.status === 409 ? 'dup' : 'net' });
        },
      );
    };
    const submitV = () => saveVendor(true);
    const st = s.st;
    const lookup = () => {
      const q = st.q.trim().toUpperCase();
      if (q.length < 6) {
        this.setState({ st: { ...st, err: 'Enter your Application ID (WZV-…) or phone number.' } });
        return;
      }
      api.requestStatusOtp({ query: q }).then(
        (res) => {
          this.setState((x) => ({ st: { ...x.st, otpSent: true, err: '', otp: '', challengeId: res.challengeId } }));
          this.toast('Code sent to the phone on your application');
        },
        (err) => this.setState((x) => ({ st: { ...x.st, err: err.message } })),
      );
    };
    const onStOtp = (e) => {
      const c = this.digits(e.target.value, 6);
      const q = st.q.trim().toUpperCase();
      this.setState({ st: { ...st, otp: c, result: null } });
      if (c.length !== 6) return;
      api.verifyStatusOtp({ query: q, challengeId: this.state.st.challengeId, code: c }).then(
        (res) => {
          if (this.state.st.q.trim().toUpperCase() !== q) return;
          this.setState((x) => ({
            st: { ...x.st, result: res.status, token: res.statusToken, appId: res.applicationId },
          }));
        },
        (err) => {
          this.setState((x) => ({ st: { ...x.st, otp: '' } }));
          this.toast(err.message);
        },
      );
    };
    const stepIdx = { review: 1, info: 1, approved: 3, rejected: 1 }[st.result] ?? 0;
    const rTitle =
      { review: 'Under review', info: 'More info needed', approved: "You're in!", rejected: 'Not approved' }[
        st.result
      ] || '';
    return {
      on,
      M,
      T,
      notM: !M,
      ...this.extraVals(s),
      navWide: s.w >= 1180,
      navNarrow: s.w < 1180,
      isT: T,
      go: G,
      href,
      G_home: G('home'),
      G_how: G('how'),
      G_sell: G('sell'),
      G_apply: G('apply'),
      G_riders: G('riders'),
      G_rideApply: G('rideApply'),
      G_status: G('status'),
      G_about: G('about'),
      G_faq: G('faq'),
      G_contact: G('contact'),
      legalLinks: ['Terms of Service', 'Privacy Policy', 'Refund Policy', 'Vendor Terms', 'Rider Terms'].map(
        (l) => ({
          l,
          onClick: () => {
            this.setState({ legal: l });
            this.go('legal');
          },
        }),
      ),
      legalTitle: s.legal,
      navLinks,
      menu: s.menu,
      toggleMenu: () => this.setState({ menu: !s.menu }),
      dl: this.dl,
      dlOpen: s.dl,
      closeDl: () => this.setState({ dl: false }),
      play: () => window.open('https://play.google.com/store', '_blank'),
      ios: () => window.open('https://apps.apple.com', '_blank'),
      hero: {
        cols: M ? '1fr' : 'minmax(0,1.1fr) minmax(0,.9fr)',
        h1: M ? '54px' : T ? '84px' : '112px',
        align: M ? 'center' : 'left',
        jc: M ? 'center' : 'flex-start',
      },
      h2: M ? '44px' : T ? '64px' : '88px',
      h3: M ? '30px' : '44px',
      pad: M ? '64px 20px' : '110px 48px',
      grid2: M ? '1fr' : 'repeat(2,minmax(0,1fr))',
      grid3: M ? '1fr' : T ? 'repeat(2,minmax(0,1fr))' : 'repeat(3,minmax(0,1fr))',
      grid4: M ? '1fr' : T ? 'repeat(2,minmax(0,1fr))' : 'repeat(4,minmax(0,1fr))',
      spend: String(s.spend),
      spendF: fmt(s.spend),
      onSpend: (e) => this.setState({ spend: +e.target.value }),
      save: fmt(s.spend * rate),
      saveY: fmt(s.spend * rate * 12),
      rate: Math.round(rate * 100) + '%',
      ccats: ['Food', 'Groceries', 'Pharmacy', 'A bit of everything'].map((c) => ({
        l: c,
        bg: s.ccat === c ? '#231F20' : '#fff',
        fg: s.ccat === c ? '#fff' : '#231F20',
        onClick: () => this.setState({ ccat: c }),
      })),
      faqHome: faqItems(FAQ.Customers.slice(0, 4), 'h'),
      faqVendor: faqItems(FAQ.Vendors.slice(0, 6), 'v'),
      faqRider: faqItems(FAQ.Riders, 'r'),
      faqList: faqItems(FAQ[s.faqTab], 'f'),
      faqEmpty: !faqItems(FAQ[s.faqTab], 'f').length,
      faqQ: s.faqQ,
      onFaqQ: (e) => this.setState({ faqQ: e.target.value }),
      faqTabs: ['Customers', 'Vendors', 'Riders'].map((t) => ({
        l: t,
        bg: s.faqTab === t ? '#111' : 'transparent',
        fg: s.faqTab === t ? '#fff' : '#111',
        onClick: () => this.setState({ faqTab: t }),
      })),
      vProg: prog(this.VSTEPS, s.step),
      vStepT: this.VSTEPS[s.step],
      vStepN: 'Step ' + (s.step + 1) + ' of 6',
      vFields: vf,
      vIsReview: s.step === 5 && !s.vDone,
      vIsForm: s.step < 5 && !s.vDone,
      vDone: s.vDone,
      vNotDone: !s.vDone,
      vSum,
      vBack: () => (s.step ? this.setState({ step: s.step - 1 }) : this.go('sell')),
      vBackL: s.step ? 'Back' : 'Cancel',
      // Steps can be skipped freely: Continue never blocks on an empty or unfinished step.
      vNext: () => {
        this.setState((st2) => ({ tried: { ...st2.tried, [s.step]: true }, step: Math.min(s.step + 1, 5) }));
        try {
          window.scrollTo({ top: 0 });
        } catch (e) {}
      },
      vSave: () => saveVendor(false),
      vSaveL: s.submitting ? 'Saving…' : 'Save',
      vSubmitL: s.submitting ? 'Submitting…' : 'Submit',
      vSubmit: () => saveVendor(true),
      vJump: (n) => this.setState({ step: n }),
      vNextBg: '#FFC72C',
      vNextFg: '#111',
      vNextBd: '#111',
      chk: (k) => ({ on: !!v[k], toggle: () => this.setV(k, !v[k]) }),
      vConfirm: {
        on: v.confirm,
        bd: s.tried[5] && !v.confirm ? '#FF0000' : '#111',
        bg: v.confirm ? '#111' : '#fff',
        toggle: () => this.setV('confirm', !v.confirm),
      },
      vAgree: {
        on: v.agree,
        bd: s.tried[5] && !v.agree ? '#FF0000' : '#111',
        bg: v.agree ? '#111' : '#fff',
        toggle: () => this.setV('agree', !v.agree),
      },
      vTips: {
        on: v.tips,
        bd: '#111',
        bg: v.tips ? '#111' : '#fff',
        toggle: () => this.setV('tips', !v.tips),
      },
      submitV,
      submitting: s.submitting,
      notSubmitting: !s.submitting,
      submitL: s.submitting ? 'Submitting…' : 'Submit',
      dupErr: s.submitErr === 'dup',
      netErr: s.submitErr === 'net',
      appId: s.appId,
      copyId: () => {
        try {
          navigator.clipboard.writeText(s.appId);
        } catch (e) {}
        this.toast('Application ID copied');
      },
      checkMine: () => {
        this.setState({ st: { q: s.appId, otpSent: false, otp: '', result: null, err: '' } });
        this.go('status');
      },
      newApp: () => {
        this.setState({ v: this.freshV(), step: 0, tried: {}, vDone: false });
      },
      saveLater: s.saveLater,
      openSave: () => this.setState({ saveLater: true, saveTo: v.email || v.phone }),
      closeSave: () => this.setState({ saveLater: false }),
      saveTo: s.saveTo,
      onSaveTo: (e) => this.setState({ saveTo: e.target.value }),
      doSave: () => {
        if (!this.emailOk(s.saveTo) && !this.phoneOk(this.digits(s.saveTo, 11))) {
          this.toast('Enter a valid email or phone');
          return;
        }
        const to = s.saveTo;
        const draft = { step: s.step, data: this.vendorPayload(v).data };
        // The draft can only be saved once the phone is verified (it needs the applicant token).
        (v.phoneToken ? api.saveVendorDraft({ ...draft, token: v.phoneToken }) : Promise.resolve())
          .then(() => api.sendResumeLink({ to, ...draft }))
          .then(
            () => {
              this.setState({ saveLater: false });
              this.toast('Resume link sent to ' + to);
            },
            (err) => this.toast(err.message),
          );
      },
      rProg: prog(this.RSTEPS, s.rstep),
      rStepT: this.RSTEPS[s.rstep],
      rStepN: 'Step ' + (s.rstep + 1) + ' of 4',
      rFields: rf,
      rIsReview: s.rstep === 3 && !s.rDone,
      rIsForm: s.rstep < 3 && !s.rDone,
      rDone: s.rDone,
      rNotDone: !s.rDone,
      rSum,
      rBack: () => (s.rstep ? this.setState({ rstep: s.rstep - 1 }) : this.go('riders')),
      rBackL: s.rstep ? 'Back' : 'Cancel',
      rNext: () => {
        this.setState((st2) => ({ rtried: { ...st2.rtried, [s.rstep]: true } }));
        if (rValid) {
          this.setState({ rstep: s.rstep + 1 });
          try {
            window.scrollTo({ top: 0 });
          } catch (e) {}
        } else this.toast('Fix the highlighted fields');
      },
      rNextBg: rValid ? '#FFC72C' : '#EFE9E3',
      rNextFg: rValid ? '#111' : '#9A928B',
      rNextBd: rValid ? '#111' : '#E2DDD8',
      rConfirm: {
        bd: s.rtried[4] && !r.confirm ? '#FF0000' : '#111',
        bg: r.confirm ? '#111' : '#fff',
        toggle: () => this.setR('confirm', !r.confirm),
      },
      rAgree: {
        bd: s.rtried[4] && !r.agree ? '#FF0000' : '#111',
        bg: r.agree ? '#111' : '#fff',
        toggle: () => this.setR('agree', !r.agree),
      },
      submitR: () => {
        this.setState((st2) => ({ rtried: { ...st2.rtried, 4: true } }));
        if (!rValid) return;
        if (s.submitting) return;
        this.setState({ submitting: true });
        api.submitRiderApplication(this.riderPayload(r), { token: r.phoneToken }).then(
          (res) => {
            this.setState({ submitting: false, rDone: true, rId: res.applicationId });
            try {
              window.scrollTo({ top: 0 });
            } catch (e) {}
          },
          (err) => {
            if (err.status === 401) return this.reverify('r', 0);
            this.setState({ submitting: false });
            this.toast(err.message || 'Something went wrong. Try again.');
          },
        );
      },
      rId: s.rId,
      newRide: () => this.setState({ r: this.freshR(), rstep: 0, rtried: {}, rDone: false }),
      stQ: st.q,
      onStQ: (e) =>
        this.setState({ st: { ...st, q: e.target.value, otpSent: false, result: null, err: '' } }),
      lookup,
      stErr: st.err,
      hasStErr: !!st.err,
      stOtpSent: st.otpSent && !st.result,
      stOtp: st.otp,
      onStOtp,
      hasResult: !!st.result && st.result !== 'none',
      noneResult: st.result === 'none',
      resTitle: rTitle,
      isReview: st.result === 'review',
      isInfo: st.result === 'info',
      isApproved: st.result === 'approved',
      isRejected: st.result === 'rejected',
      stSteps: ['Submitted', 'Under review', 'Onboarding call', 'Live'].map((l, i) => ({
        l,
        bg: st.result === 'rejected' && i === 1 ? '#FF0000' : i <= stepIdx ? '#0E7A45' : '#fff',
        fg: i <= stepIdx ? '#fff' : '#8C847E',
        bd: st.result === 'rejected' && i === 1 ? '#FF0000' : i <= stepIdx ? '#0E7A45' : '#E2DDD8',
        mark:
          st.result === 'rejected' && i === 1
            ? '✕'
            : i < stepIdx || (i === stepIdx && st.result === 'approved')
              ? '✓'
              : String(i + 1),
      })),
      reupload: (e) =>
        this.file(e, (m, er) =>
          er
            ? this.toast(er)
            : api
                .reuploadDocument({
                  applicationId: st.appId || st.q.trim().toUpperCase(),
                  token: st.token,
                  kind: 'cac',
                  file: m.file,
                })
                .then(
                  (res) => {
                    this.toast("CAC certificate re-uploaded. We'll take another look.");
                    this.setState((x) => ({ st: { ...x.st, result: res.status || 'review' } }));
                  },
                  (err2) => this.toast(err2.message),
                ),
        ),
      resetSt: () => this.setState({ st: { q: '', otpSent: false, otp: '', result: null, err: '' } }),
      cF: s.c,
      onC: (k) => (e) => this.setState({ c: { ...s.c, [k]: e.target.value } }),
      cName: s.c.name,
      cContact: s.c.contact,
      cTopic: s.c.topic,
      cMsg: s.c.msg,
      onCName: (e) => this.setState({ c: { ...s.c, name: e.target.value } }),
      onCContact: (e) => this.setState({ c: { ...s.c, contact: e.target.value } }),
      onCTopic: (e) => this.setState({ c: { ...s.c, topic: e.target.value } }),
      onCMsg: (e) => this.setState({ c: { ...s.c, msg: e.target.value } }),
      cIam: ['Customer', 'Vendor', 'Rider', 'Other'].map((x) => ({
        l: x,
        bg: s.c.iam === x ? '#111' : '#fff',
        fg: s.c.iam === x ? '#fff' : '#111',
        onClick: () => this.setState({ c: { ...s.c, iam: x } }),
      })),
      cSent: s.c.sent,
      cNotSent: !s.c.sent,
      cErr: s.c.tried && this.contactMissing(s.c),
      sendC: () => {
        if (this.contactMissing(s.c)) {
          this.setState({ c: { ...s.c, tried: true } });
          return;
        }
        const { name, contact, iam, topic, msg } = s.c;
        // The API has no topic or "Other" field, so both are folded into the message.
        const lead = [iam === 'Other' ? 'I am: Other' : '', topic.trim() ? 'Topic: ' + topic.trim() : '']
          .filter(Boolean)
          .join('\n');
        api.sendContactMessage({ iAm: CONTACT_IAM[iam], name, contact, message: lead ? lead + '\n\n' + msg : msg }).then(
          () => this.setState((x) => ({ c: { ...x.c, sent: true } })),
          (err) => this.toast(err.message),
        );
      },
      resetC: () =>
        this.setState({
          c: { name: '', contact: '', iam: 'Customer', topic: '', msg: '', sent: false, tried: false },
        }),
      subName: s.sub.name,
      subEmail: s.sub.email,
      onSubName: (e) => this.setState({ sub: { ...s.sub, name: e.target.value } }),
      onSubEmail: (e) => this.setState({ sub: { ...s.sub, email: e.target.value } }),
      subOk: {
        bg: s.sub.ok ? '#111' : 'transparent',
        toggle: () => this.setState({ sub: { ...s.sub, ok: !s.sub.ok } }),
      },
      sendSub: () => {
        if (!s.sub.name || !this.emailOk(s.sub.email)) {
          this.toast('Enter your name and a valid email');
          return;
        }
        const { name, email, ok } = s.sub;
        if (!ok) {
          this.toast('Tick the box to get updates');
          return;
        }
        api.subscribeNewsletter({ name, email }).then(
          () => {
            this.setState((x) => ({ sub: { ...x.sub, sent: true } }));
            this.toast("You're on the list!");
          },
          (err) => this.toast(err.message),
        );
      },
      subSent: s.sub.sent,
      subNotSent: !s.sub.sent,
      hasToast: !!s.toast,
      toast: s.toast || '',
      custOpen: s.cust,
      custRot: s.cust ? '180deg' : '0deg',
      toggleCust: () => this.setState({ cust: !s.cust }),
      heroL1: HEROES[0][0],
      heroL2: HEROES[0][1],
      brandName: ['Chowdeck', 'Glovo'][(s.tag || 0) % 2],
      heroDots: HEROES.map((_, i) => ({
        w: i === s.hero ? '36px' : '10px',
        bg: i === s.hero ? '#231F20' : 'rgba(35,31,32,.3)',
        onClick: () => this.setState({ hero: i }),
      })),
      catTabs: Object.keys(CAT).map((k) => ({
        l: (k === 'Most Popular' ? '' : '') + k,
        bg: s.cat === k ? '#231F20' : 'transparent',
        fg: s.cat === k ? '#fff' : '#231F20',
        dot: s.cat === k ? '#fff' : dotC[k] === '#fff' ? '#FFC72C' : dotC[k],
        onClick: () => this.setState({ cat: k, car: 1 }),
      })),
      carCols: M ? '1fr' : 'repeat(3,minmax(0,1fr))',
      carItems: vis.map((x, j) => ({
        t: list[x][0],
        img:
          '/assets/illus/' +
          list[x][0]
            .toLowerCase()
            .replace(/&/g, '')
            .replace(/[^a-z]+/g, '-')
            .replace(/-+$/, '') +
          '.svg',
        icon: CI[list[x][1]],
        tags: list[x][2].map((t) => ({ t })),
        op: M || j === 1 ? 1 : 0.55,
        sc: M || j === 1 ? 1.06 : 0.9,
        shape: M || j === 1 ? '#FF4F00' : '#EFE6D6',
        color: M || j === 1 ? '#FF4F00' : '#8C847E',
      })),
      carDots: list.map((_, i) => ({
        w: i === ci ? '28px' : '8px',
        bg: i === ci ? '#fff' : 'rgba(255,255,255,.4)',
      })),
      carPrev: () => this.setState({ car: ci - 1 }),
      carNext: () => this.setState({ car: ci + 1 }),
      steps: STEPS3.map(([tab, k, t, d, bg, ic], i) => ({
        tab,
        img: 'url(/assets/people/step' + (i + 1) + '.jpg)',
        hasImg: true,
        noImg: false,
        kicker: k,
        t,
        d,
        bg,
        icon: CI[ic],
        open: s.stepOpen === i,
        closed: s.stepOpen !== i,
        flex: s.stepOpen === i ? (M ? '0 0 auto' : '1 1 0') : M ? '0 0 78px' : '0 0 104px',
        wm: M ? 'horizontal-tb' : 'vertical-rl',
        rot: M ? 'none' : 'rotate(180deg)',
        onClick: () => this.setState({ stepOpen: i }),
      })),
      stepH: M ? 'auto' : '560px',
      stepDir: M ? 'column' : 'row',
      stepGrid: T ? '1fr' : 'minmax(0,1fr) minmax(0,1fr)',
      calcCols: T ? '1fr' : 'minmax(0,1.4fr) minmax(0,.8fr)',
      footCols: T ? '1fr' : 'minmax(0,1.1fr) minmax(0,1fr) minmax(0,.8fr)',
      showSub: !['apply', 'rideApply', 'status', 'legal'].includes(P),
      qr:
        this.qr ||
        (this.qr = Array.from({ length: 81 }, (_, i) => {
          const x = i % 9,
            y = Math.floor(i / 9),
            corner = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5);
          const ring = corner && !(x % 6 === 1 && y % 6 === 1);
          return { c: corner ? (ring ? '#111' : '#fff') : (i * 7919) % 3 ? '#111' : '#fff' };
        })),
      mobileBar: M && !['apply', 'rideApply'].includes(P),
    };
  }
}
