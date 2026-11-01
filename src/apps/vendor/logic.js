import { DCLogic } from '../../runtime/DCLogic';
import { config } from '../../lib/config';
import { vendorApi } from '../../lib/api/vendor';
import { vendorSession } from '../../lib/auth/session';

// Shape of the store workspace (see docs/api/vendor.md). Used while signed
// out, and to fill keys the API doesn't send (empty, never sample data).
const EMPTY_WS = {
  store: {
    id: '',
    name: '',
    area: '',
    address: '',
    status: 'open',
    reopen: '',
    paused: false,
    defaultPrep: 20,
    pickup: '',
    tone: 'Loud bell',
    whatsapp: true,
    documents: [],
  },
  staff: [],
  orders: [],
  money: {
    balance: 0,
    schedule: '',
    nextPayout: { Daily: '', Weekly: '' },
    bank: '',
    payoutFailed: false,
    deduction: null,
    payouts: [],
  },
  stats: { today: { accepted: 0, earned: 0 }, week: { orders: 0, earned: 0 }, topItems: [] },
  inbox: [],
  unread: 0,
  support: [],
};
const withDefaults = (ws) => ({
  ...EMPTY_WS,
  ...(ws || {}),
  store: { ...EMPTY_WS.store, ...(ws?.store || {}) },
  money: { ...EMPTY_WS.money, ...(ws?.money || {}) },
  stats: { ...EMPTY_WS.stats, ...(ws?.stats || {}) },
});
const copy = (v) => JSON.parse(JSON.stringify(v));
// Design decline reasons -> backend enum (POST /v1/vendor/orders/{id}/decline).
const DECLINE_REASON = {
  'Too busy': 'too_busy',
  'Closing soon': 'closing_soon',
  'Items finished': 'out_of_stock',
  Other: 'other',
};
// Default prep minutes -> backend prepTime bucket (PATCH /v1/vendor/store).
const prepBucket = (n) => (n < 15 ? '<15' : n <= 30 ? '15-30' : n <= 45 ? '30-45' : '45+');
const e164 = (p) =>
  '+234' +
  String(p || '')
    .replace(/\D/g, '')
    .replace(/^234/, '')
    .replace(/^0/, '')
    .slice(-10);
const autoDevice = () => (typeof window !== 'undefined' && window.innerWidth >= 768 ? 'tablet' : 'phone');

export default class VendorLogic extends DCLogic {
  K = {
    amber: ['#FFF0D1', '#9A5B00'],
    green: ['#E2F5E8', '#17803D'],
    blue: ['#E3ECFC', '#1D5FD1'],
    red: ['#FDE5E2', '#C62E22'],
    grey: ['#F2EEEA', '#6E5F55'],
  };
  ICON = {
    orders:
      'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 12h6M9 16h4',
    money: 'M3 7h18v12H3zM3 11h18M7 15h3',
    store: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6',
  };
  ws = withDefaults(this.props.data?.workspace);
  // Fire-and-forget server sync for actions the UI applies optimistically.
  sync(name, ...args) {
    return vendorApi[name](...args).catch((e) => {
      this.toast(e?.message || 'Could not save. Check your connection.');
    });
  }
  I(a) {
    return Array.isArray(a)
      ? { n: a[0], q: a[1], p: a[2], add: a[3] || '', note: a[4] || '' }
      : { add: '', note: '', ...a };
  }
  mk(id, name, items, x = {}) {
    return {
      id,
      name,
      items: items.map((a, i) => ({ id: `${id}-${i + 1}`, ...this.I(a) })),
      t: 0,
      stage: 'new',
      acceptLeft: 180,
      prep: 20,
      prepLeft: 1200,
      packed: {},
      checks: {},
      photo: false,
      rider: null,
      issue: null,
      code: '',
      rx: false,
      rxOk: false,
      changes: null,
      why: '',
      wzCancel: false,
      ...x,
    };
  }
  R(x = {}) {
    return { phase: 'assigned', eta: 360, find: 0, dt: 0, late: false, name: '', plate: '', partner: '', ...x };
  }
  // An order from the server (fixture shape) -> the design's order model.
  fromServer(src) {
    const { id, name, items, ...x } = src;
    return this.mk(id, name, items || [], { ...x, rider: x.rider ? this.R(x.rider) : null });
  }
  seed() {
    return this.ws.orders.map((o) => this.fromServer(copy(o)));
  }
  // State that comes from the store workspace (server data).
  wsState() {
    const w = this.ws,
      st = w.store,
      m = w.money;
    const owner = w.staff.find((x) => x.role === 'Owner') || w.staff[0] || { name: '', role: 'Owner' };
    return {
      staff: owner.name,
      role: owner.role,
      status: st.status,
      reopen: st.reopen || '',
      paused: !!st.paused,
      orders: this.seed(),
      prepPick: st.defaultPrep,
      defPrep: st.defaultPrep,
      balance: m.balance,
      schedule: m.schedule,
      payouts: copy(m.payouts),
      payoutFailed: !!m.payoutFailed,
      disputed: !!m.deduction?.disputed,
      pickup: st.pickup,
      staffL: w.staff.map((x) => [x.name, x.role, x.phone, x.id]),
      tone: st.tone,
      wa: st.whatsapp !== false,
      inbox: copy(w.inbox),
      unread: w.unread,
      sup: copy(w.support),
    };
  }
  init() {
    return {
      auth: 'phone',
      phone: '',
      otp: '',
      tab: 'orders',
      device: config.demoTools ? 'phone' : autoDevice(),
      otab: 'new',
      alert: null,
      missed: null,
      view: null,
      sheet: null,
      declineWhy: '',
      rxWhy: '',
      missRow: 0,
      offline: false,
      newPhone: '',
      newRole: 'Staff',
      supText: '',
      supOpen: false,
      rxChecks: {},
      toast: null,
      demoOpen: true,
      // auth flow (port)
      challengeId: null,
      application: null,
      sending: false,
      verifying: false,
      picking: false,
      ...this.wsState(),
    };
  }
  // Resume a saved session: pending application, staff picker, or straight into the app.
  restore(s) {
    const ses = this.props.data?.session;
    if (!ses) return s;
    if (ses.application?.status === 'pending') return { ...s, auth: 'pending', application: ses.application };
    if (ses.user) return { ...s, auth: 'in', staff: ses.user.name, role: ses.user.role || s.role };
    return { ...s, auth: 'who' };
  }
  state = this.restore(this.init());
  timers = [];
  componentDidMount() {
    this.ensureClock();
    if (this.state.auth === 'in') this.openStream();
    // Signed out elsewhere (another tab, or the API rejected the token).
    this.unsub = vendorSession.subscribe((ses) => {
      if (!ses && ['in', 'who', 'pending'].includes(this.state.auth) && !this.demoSession) this.reset();
    });
    if (!config.demoTools) {
      this.onResize = () => {
        const d = autoDevice();
        if (d !== this.state.device) this.setState({ device: d });
      };
      window.addEventListener('resize', this.onResize);
    }
  }
  componentWillUnmount() {
    this.timers.forEach(clearTimeout);
    if (this.unsub) this.unsub();
    this.closeLive();
    if (this.onResize) window.removeEventListener('resize', this.onResize);
  }
  ensureClock() {
    window.__wv2 = this;
    if (!window.__wv2Beat || Date.now() - window.__wv2Beat > 2500) {
      clearInterval(window.__wv2Tick);
      window.__wv2Beat = Date.now();
      window.__wv2Tick = setInterval(() => {
        window.__wv2Beat = Date.now();
        try {
          window.__wv2 && window.__wv2.tick();
        } catch (e) {
          console.error(e);
        }
      }, 1000);
    }
  }
  later(f, ms) {
    this.timers.push(setTimeout(f, ms));
  }
  fmt(n) {
    return (n < 0 ? '−₦' : '₦') + Math.abs(Math.round(n)).toLocaleString('en-US');
  }
  mmss(s) {
    const a = Math.abs(s);
    return (s < 0 ? '-' : '') + Math.floor(a / 60) + ':' + String(a % 60).padStart(2, '0');
  }
  ago(t) {
    return t < 60 ? 'Just now' : t < 3600 ? Math.floor(t / 60) + ' min ago' : Math.floor(t / 3600) + ' h ago';
  }
  recv(o) {
    return o.items.reduce((a, it) => a + it.q * it.p, 0);
  }
  cnt(o) {
    const n = o.items.reduce((a, it) => a + it.q, 0);
    return n + (n === 1 ? ' item' : ' items');
  }
  toast(m) {
    clearTimeout(this.tt);
    this.setState({ toast: m });
    this.tt = setTimeout(() => this.setState({ toast: null }), 2600);
  }
  notify(t, b, k = 'amber') {
    this.setState((s) => ({ inbox: [{ t, b, time: 'Just now', k }, ...s.inbox], unread: s.unread + 1 }));
  }
  O(id) {
    return this.state.orders.find((o) => o.id === id);
  }
  upd(id, f) {
    this.setState((s) => ({ orders: s.orders.map((o) => (o.id === id ? { ...o, ...f(o) } : o)) }));
  }
  beep() {
    try {
      const C = window.AudioContext || window.webkitAudioContext,
        c = new C();
      [0, 0.25, 0.5].forEach((d) => {
        const o = c.createOscillator(),
          g = c.createGain();
        o.frequency.value = 880;
        o.connect(g);
        g.connect(c.destination);
        g.gain.setValueAtTime(0.2, c.currentTime + d);
        g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + d + 0.2);
        o.start(c.currentTime + d);
        o.stop(c.currentTime + d + 0.22);
      });
    } catch (e) {
      // no audio available
    }
  }

  // ---- session (port) ----
  reset(extra = {}) {
    this.timers.forEach(clearTimeout);
    this.closeLive();
    this.demoSession = false;
    const keep = { device: this.state.device, demoOpen: this.state.demoOpen };
    this.setState({ ...this.init(), ...keep, ...extra });
  }
  signOut(extra = {}) {
    if (vendorSession.get()) vendorApi.logout().catch(() => {});
    vendorSession.clear();
    this.reset(extra);
  }
  loadWorkspace(ws) {
    this.ws = withDefaults(ws);
    this.setState(this.wsState());
  }
  // Demo jumps into the app without a real session must not be undone by the session watcher.
  markDemo() {
    if (!vendorSession.get()?.token) this.demoSession = true;
  }
  // Live order events (GET /v1/vendor/stream).
  openStream() {
    if (this.closeStream || this.streaming || !vendorSession.get()?.token) return;
    this.streaming = true;
    Promise.resolve(vendorApi.stream((ev) => this.onStream(ev)))
      .then((close) => {
        this.streaming = false;
        if (this.state.auth === 'in') this.closeStream = close;
        else if (typeof close === 'function') close();
      })
      .catch(() => {
        this.streaming = false;
      });
  }
  closeLive() {
    if (typeof this.closeStream === 'function') this.closeStream();
    this.closeStream = null;
  }
  onStream(ev) {
    const src = ev?.order;
    if (!src?.id) return;
    const exists = !!this.O(src.id);
    if (ev.type === 'vendor.order.new' && !exists) {
      this.ring(this.fromServer(src));
      return;
    }
    // A new order the API marks missed shows the missed-order screen.
    const was = this.O(src.id);
    if (src.stage === 'missed' && was && was.stage === 'new')
      this.setState((s) => ({ missed: src.id, alert: s.alert === src.id ? null : s.alert, missRow: s.missRow + 1 }));
    // Keep what only this device knows (packing ticks, checks, photo, typed code).
    this.setState((s) => ({
      orders: exists
        ? s.orders.map((o) => {
            if (o.id !== src.id) return o;
            const n = this.fromServer(src);
            return { ...n, packed: o.packed, checks: o.checks, photo: o.photo, code: o.code };
          })
        : [this.fromServer(src), ...s.orders],
    }));
  }
  sendCode = async () => {
    const s = this.state;
    if (s.phone.replace(/\D/g, '').length < 10) {
      this.toast('Enter your full phone number.');
      return;
    }
    if (s.sending) return;
    this.setState({ sending: true });
    try {
      const r = await vendorApi.requestOtp(e164(s.phone));
      this.setState({ auth: 'otp', otp: '', challengeId: r?.challengeId || null, sending: false });
      this.toast('Code sent by SMS.');
    } catch (e) {
      this.setState({ sending: false });
      this.toast(e?.message || 'Could not send the code. Try again.');
    }
  };
  verifyOtp = async () => {
    const s = this.state;
    if (s.otp.length < 6) {
      this.toast('Enter all 6 digits.');
      return;
    }
    if (s.verifying) return;
    this.setState({ verifying: true });
    let r;
    try {
      r = await vendorApi.verifyOtp(s.challengeId, s.otp);
    } catch (e) {
      this.setState({ verifying: false, otp: '' });
      this.toast(e?.message || 'That code is not correct. Try again.');
      return;
    }
    if (this.state.auth !== 'otp') return; // went back while verifying
    const base = {
      token: r.token,
      refreshToken: r.refreshToken,
      expiresAt: r.expiresAt,
      phone: e164(s.phone),
      application: r.application,
    };
    if (r.application?.status === 'pending') {
      vendorSession.set(base);
      this.setState({ verifying: false, auth: 'pending', application: r.application });
      return;
    }
    // Store-level token: lets us pick who is working. Staff is chosen next.
    vendorSession.set({ ...base, store: r.store });
    const ws = r.workspace || (await vendorApi.getWorkspace().catch(() => null));
    if (ws) this.loadWorkspace(ws);
    else if (r.staff) this.setState({ staffL: r.staff.map((x) => [x.name, x.role, x.phone, x.id]) });
    this.setState({ verifying: false, auth: 'who' });
  };
  async pickWho(name, role, id) {
    if (this.state.picking) return;
    const ses = vendorSession.get();
    if (ses?.token && id) {
      this.setState({ picking: true });
      try {
        const r = await vendorApi.selectStaff(id);
        vendorSession.set({
          ...vendorSession.get(),
          token: r?.token || ses.token,
          expiresAt: r?.expiresAt || ses.expiresAt,
          user: r?.user || { id, name, role },
        });
      } catch (e) {
        this.setState({ picking: false });
        this.toast(e?.message || 'Could not log in. Try again.');
        return;
      }
    } else this.markDemo();
    this.setState({ auth: 'in', staff: name, role, tab: 'orders', picking: false });
    this.ensureClock();
    this.openStream();
  }
  showPending = () => {
    const ses = vendorSession.get();
    if (ses?.application?.status === 'pending') {
      this.setState({ auth: 'pending', application: ses.application });
      return;
    }
    // The login code tells us the application status.
    this.sendCode();
  };
  backPhone = () => {
    if (this.state.auth === 'pending' && vendorSession.get()) this.signOut();
    else this.setState({ auth: 'phone' });
  };

  // ---- clock ----
  // Counts the visible timers down. State changes (missed orders, rider phases,
  // customer answers, deliveries) come from the API stream, never from the clock.
  tick() {
    if (this.state.auth !== 'in') return;
    this.setState((s) => ({
      orders: s.orders.map((o0) => {
        const o = { ...o0, t: o0.t + 1 };
        if (o.stage === 'new' && !o.issue) o.acceptLeft = Math.max(0, o.acceptLeft - 1);
        if (o.stage === 'prep') o.prepLeft = o.prepLeft - 1;
        if (o.issue && o.issue.step === 'wait') o.issue = { ...o.issue, left: Math.max(0, o.issue.left - 1) };
        if (o.rider) {
          const r = { ...o.rider };
          if (r.phase === 'finding') r.find++;
          else if (r.phase === 'assigned' && r.eta > 0) r.eta--;
          o.rider = r;
        }
        return o;
      }),
    }));
  }

  accepted(o, prep) {
    return {
      ...o,
      stage: 'prep',
      prep,
      prepLeft: prep * 60,
      rider: this.R({ phase: 'finding', find: 0 }),
      issue: o.issue ? { ...o.issue, step: 'closed' } : null,
    };
  }

  // A new order rings: alert on top, inbox note, sound.
  ring(o, extra = {}) {
    this.setState((st) => ({
      orders: [o, ...st.orders.filter((x) => x.id !== o.id)],
      alert: o.id,
      view: null,
      sheet: null,
      missed: null,
      tab: 'orders',
      otab: 'new',
      supOpen: false,
      rxChecks: {},
      ...extra,
    }));
    this.notify(
      'New order ' + o.id,
      o.name + ' · ' + this.cnt(o) + " · You'll receive " + this.fmt(this.recv(o)),
    );
    if (this.state.tone !== 'Silent') this.beep();
  }
  setV(k) {
    return (e) => this.setState({ [k]: e.target.value });
  }
  issUpd(id, f) {
    this.upd(id, (o) => ({ issue: { ...o.issue, ...f(o.issue) } }));
  }
  // Item issue as the API sees it: missing quantities per line, swap offers, message.
  issueBody(o, is) {
    return {
      missing: o.items.map((it, i) => ({ lineId: it.id, qty: is.miss[i] || 0 })).filter((x) => x.qty > 0),
      swaps: is.swaps.map((x) => ({ name: x.n, price: +x.p || 0 })),
      message: is.msg || '',
    };
  }

  renderVals() {
    const s = this.state,
      K = this.K,
      M = s.device === 'phone',
      own = s.role === 'Owner',
      W = this.ws;
    // area and address aren't in the API yet: shown as "—" rather than made up.
    const store = { name: W.store.name, area: W.store.area || '—', addr: W.store.address || '—' };
    const go = (st) => () => this.setState(st);
    const rec = (o) => this.recv(o);
    const riderStep = (r) => {
      if (!r) return null;
      if (r.phase === 'finding')
        return [
          r.find >= 600 ? 'Still looking for a rider' : 'Finding a rider · ' + this.mmss(r.find),
          'amber',
        ];
      if (r.phase === 'assigned')
        return [
          r.late
            ? 'Rider running late'
            : 'Rider assigned · ' + Math.max(1, Math.ceil(r.eta / 60)) + ' min away',
          'blue',
        ];
      if (r.phase === 'arrived') return ['Rider arrived · check the code', 'blue'];
      if (r.phase === 'picked') return ['Picked up · on the way', 'blue'];
      return ['Delivered', 'green'];
    };
    const chipOf = (o) => {
      const st = o.stage,
        w = st === 'new' && o.issue;
      if (st === 'new') return [w ? 'Waiting for customer' : 'New', 'amber'];
      if (st === 'prep') return ['Preparing', 'amber'];
      if (st === 'ready') return ['Ready', 'green'];
      if (st === 'done')
        return o.rider && o.rider.phase === 'delivered' ? ['Delivered', 'green'] : ['With rider', 'blue'];
      if (st === 'declined') return ['Declined', 'red'];
      if (st === 'missed') return ['Missed', 'red'];
      return ['Cancelled', 'red'];
    };
    const openO = (o) => () => {
      if (o.stage === 'new' && !o.issue) this.setState({ alert: o.id });
      else if (o.stage === 'new' && o.issue) this.setState({ view: { k: 'miss', id: o.id } });
      else this.setState({ view: { k: 'order', id: o.id } });
    };
    const card = (o) => {
      const [chip, ck] = chipOf(o),
        rs = ['prep', 'ready', 'done'].includes(o.stage) ? riderStep(o.rider) : null;
      let timer = '',
        tf = '#3A2419';
      if (o.stage === 'new' && !o.issue) {
        timer = 'Accept in ' + this.mmss(o.acceptLeft);
        tf = '#C62E22';
      } else if (o.stage === 'new' && o.issue && o.issue.step === 'wait') {
        timer = this.mmss(o.issue.left);
        tf = '#9A5B00';
      } else if (o.stage === 'prep') {
        timer = this.mmss(o.prepLeft);
        tf = o.prepLeft < 0 ? '#C62E22' : o.prepLeft < 180 ? '#9A5B00' : '#3A2419';
      }
      return {
        id: o.id,
        rx: o.rx,
        ago: this.ago(o.t),
        chip,
        chipBg: K[ck][0],
        chipFg: K[ck][1],
        meta: this.cnt(o) + ' · ' + o.name,
        recvLine: ['declined', 'missed', 'cancelled'].includes(o.stage)
          ? o.why
          : "You'll receive " + this.fmt(rec(o)),
        timer,
        timerFg: tf,
        hasStep: !!rs,
        step: rs ? rs[0] : '',
        stepBg: rs ? K[rs[1]][0] : '',
        stepFg: rs ? K[rs[1]][1] : '',
        border: o.stage === 'new' ? '#F2A007' : '#EDE3DB',
        open: openO(o),
      };
    };
    const groups = {
      new: s.orders.filter((o) => o.stage === 'new'),
      prep: s.orders.filter((o) => o.stage === 'prep'),
      ready: s.orders.filter((o) => o.stage === 'ready'),
      done: s.orders.filter((o) => ['done', 'declined', 'missed', 'cancelled'].includes(o.stage)),
    };
    const TABS = [
      ['new', 'NEW', 'amber', "No new orders. Keep the app open. We'll ring loudly."],
      ['prep', 'PREPARING', 'amber', 'Nothing cooking right now.'],
      ['ready', 'READY', 'green', 'No orders waiting for a rider.'],
      ['done', 'DONE', 'grey', 'Finished orders show here.'],
    ];
    const otabs = TABS.map(([k, l]) => {
      const n = groups[k].length,
        on = s.otab === k;
      return {
        label: l,
        n,
        on: go({ otab: k }),
        fg: on ? '#3A2419' : '#8F8279',
        bd: on ? '#F2622E' : 'transparent',
        cbg: k === 'new' && n ? '#F2A007' : on ? '#3A2419' : '#EFE7E1',
        cfg: k === 'new' && n ? '#3A2419' : on ? '#fff' : '#6E5F55',
      };
    });
    const cols = TABS.filter(([k]) => !M || s.otab === k).map(([k, l, c, e]) => ({
      label: l,
      n: groups[k].length,
      showHead: !M,
      cbg: K[c][0],
      cfg: K[c][1],
      items: groups[k].map(card),
      empty: !groups[k].length,
      emptyTxt: e,
      bg: M ? 'transparent' : '#FAF6F2',
      pad: M ? '0' : '10px',
    }));
    const base = W.stats.today.accepted;
    const accd = s.orders.filter((o) => ['prep', 'ready', 'done'].includes(o.stage)),
      rej = s.orders.filter((o) => ['declined', 'missed'].includes(o.stage)).length;
    const accTotal = base + accd.length + rej;
    const accRate = (accTotal ? Math.round(((base + accd.length) / accTotal) * 100) : 100) + '%';
    const statusOpts = [
      ['open', 'OPEN', '#17803D', '#fff'],
      ['busy', 'BUSY', '#F2A007', '#3A2419'],
      ['closed', 'CLOSED', '#C62E22', '#fff'],
    ].map(([k, l, c, f]) => {
      const on = s.status === k;
      return {
        label: l,
        bg: on ? c : 'transparent',
        fg: on ? f : '#3A2419',
        dot: on ? f : c,
        on: () => {
          const paused = k === 'closed' ? s.paused : false;
          this.setState({ status: k, reopen: '', paused, missRow: k === 'open' ? 0 : s.missRow });
          if (k !== s.status) {
            this.sync('updateStore', { status: k, paused });
            this.toast(
              k === 'open'
                ? "You're open. Orders are coming in."
                : k === 'busy'
                  ? 'Busy. Customers see +15 min.'
                  : 'Closed. No new orders.',
            );
          }
        },
      };
    });
    const reopenOpts = ['30 min', '1 hour', 'Tomorrow'].map((l) => ({
      label: l,
      bg: s.reopen === l ? '#fff' : 'transparent',
      bd: s.reopen === l ? '#C62E22' : '#F3C7C2',
      on: () => {
        this.setState({ reopen: l });
        this.sync('updateStore', { status: 'closed', reopenIn: l });
        this.toast(l === 'Tomorrow' ? "You'll reopen tomorrow at 8:00 AM." : "You'll reopen in " + l + '.');
      },
    }));
    const nav = [
      ['orders', 'Orders'],
      ['money', 'Money'],
      ['store', 'Store'],
    ]
      .filter(([k]) => own || k !== 'money')
      .map(([k, l]) => ({
        label: l,
        icon: this.ICON[k],
        fg: s.tab === k ? '#F2622E' : '#8F8279',
        on: go({ tab: k, view: null }),
      }));

    // detail
    const V = s.view,
      dO = V && V.k === 'order' ? this.O(V.id) : null;
    let d = {};
    if (dO) {
      const [chip, ck] = chipOf(dO),
        r = dO.rider,
        ph = r && r.phase,
        isPrep = dO.stage === 'prep',
        allPacked = dO.items.every((_, i) => dO.packed[i]);
      const codeOk = dO.code === dO.id.slice(3),
        codeBad = dO.code.length === 4 && !codeOk;
      const stepIdx = !r ? 0 : { finding: 1, assigned: 2, arrived: 3, picked: 4, delivered: 5 }[ph];
      const closedOut = ['declined', 'missed', 'cancelled'].includes(dO.stage) && !dO.wzCancel;
      d = {
        id: dO.id,
        sub: dO.name + ' · ' + this.cnt(dO),
        chip,
        chipBg: K[ck][0],
        chipFg: K[ck][1],
        label: isPrep ? '05 Preparing' : '06 Order tracking',
        wzCancel: dO.wzCancel,
        closedOut,
        closedTxt:
          dO.stage === 'missed'
            ? 'You missed this order. The customer was refunded.'
            : dO.stage === 'cancelled'
              ? 'Cancelled: ' + dO.why + ". Don't prepare."
              : 'Declined: ' + dO.why + '.',
        isPrep,
        prep: dO.prep,
        prepTime: this.mmss(dO.prepLeft),
        prepLabel: dO.prepLeft < 0 ? 'RUNNING LATE' : 'READY IN',
        prepBg: dO.prepLeft < 0 ? '#FDE5E2' : dO.prepLeft < 180 ? '#FFD98A' : '#F6F1EC',
        plus5: () => {
          this.upd(dO.id, (o) => ({ prepLeft: o.prepLeft + 300, prep: o.prep + 5 }));
          this.sync('extendPrep', dO.id, 5);
          this.toast('Customer told: 5 more minutes.');
        },
        plus10: () => {
          this.upd(dO.id, (o) => ({ prepLeft: o.prepLeft + 600, prep: o.prep + 10 }));
          this.sync('extendPrep', dO.id, 10);
          this.toast('Customer told: 10 more minutes.');
        },
        showItems: !dO.wzCancel,
        itemsHead: isPrep ? 'TAP EACH ITEM AS YOU PACK IT' : 'ITEMS',
        items: dO.items.map((it, i) => {
          const pk = !!dO.packed[i];
          return {
            label: it.q + ' × ' + it.n,
            add: it.add,
            hasAdd: !!it.add,
            note: it.note,
            hasNote: !!it.note,
            tick: isPrep,
            packed: pk,
            boxBd: pk ? '#17803D' : '#CDBFB4',
            boxBg: pk ? '#17803D' : '#fff',
            bd: it.ch ? '#F2A007' : pk && isPrep ? '#BFE5CB' : '#EDE3DB',
            bg: it.ch ? '#FFF7E3' : pk && isPrep ? '#F3FBF5' : '#fff',
            strike: 'none',
            hasPrice: !isPrep,
            price: this.fmt(it.q * it.p),
            toggle: () => {
              if (isPrep) this.upd(dO.id, (o) => ({ packed: { ...o.packed, [i]: !o.packed[i] } }));
            },
          };
        }),
        hasChanges: !!(dO.changes && dO.changes.length),
        changes: dO.changes || [],
        recv: this.fmt(rec(dO)),
        checks: [
          ['a', 'All items packed'],
          ['b', 'Bag sealed with Wheez sticker'],
          ['c', 'Drinks upright'],
        ].map(([k, l]) => {
          const on = !!dO.checks[k];
          return {
            label: l,
            on,
            bd: on ? '#17803D' : '#CDBFB4',
            bg: on ? '#17803D' : '#fff',
            toggle: () => this.upd(dO.id, (o) => ({ checks: { ...o.checks, [k]: !o.checks[k] } })),
          };
        }),
        togglePhoto: () => this.upd(dO.id, (o) => ({ photo: !o.photo })),
        photoLabel: dO.photo ? 'Photo added. Tap to remove.' : 'Take a photo of the packed order (optional)',
        photoBd: dO.photo ? '#17803D' : '#D9CCC1',
        photoBg: dO.photo ? '#E2F5E8' : '#fff',
        readyBg: allPacked ? '#17803D' : '#CDBFB4',
        readyHint: allPacked ? "The rider will be told it's ready." : 'Tick every item to finish.',
        markReady: () => {
          if (!allPacked) {
            this.toast('Tick every item first.');
            return;
          }
          this.upd(dO.id, () => ({ stage: 'ready' }));
          this.setState({ otab: 'ready' });
          this.sync('markReady', dO.id, {
            checks: { packed: !!dO.checks.a, sealed: !!dO.checks.b, drinksUpright: !!dO.checks.c },
            photo: !!dO.photo,
          });
          this.toast(dO.id + ' is ready. Rider notified.');
        },
        waitRider: dO.stage === 'ready' && ph !== 'arrived',
        canHand: dO.stage === 'ready' && ph === 'arrived',
        code: dO.code,
        codeOk,
        codeBad,
        codeNotOk: !codeOk,
        codeBoxes: [0, 1, 2, 3].map((i) => ({
          ch: dO.code[i] || '',
          bd: codeOk ? '#17803D' : codeBad ? '#C62E22' : dO.code.length === i ? '#F2622E' : '#E0D3C8',
          bg: codeOk ? '#E2F5E8' : '#fff',
        })),
        onCode: (e) => {
          const v = e.target.value.replace(/\D/g, '').slice(0, 4);
          this.upd(dO.id, () => ({ code: v }));
        },
        matchNo: () => {
          this.upd(dO.id, (o) => ({ code: o.id.slice(3) }));
        },
        handBg: codeOk ? '#17803D' : '#CDBFB4',
        handOver: () => {
          if (!codeOk) {
            this.toast("Check the rider's code first.");
            return;
          }
          this.upd(dO.id, (o) => ({ stage: 'done', rider: { ...o.rider, phase: 'picked', dt: 0 } }));
          this.setState({ otab: 'done' });
          this.sync('handOver', dO.id, dO.code);
          this.toast('Handed over to ' + r.name.split(' ')[0] + '.');
        },
        hasRider: !!r && !['declined', 'missed', 'cancelled'].includes(dO.stage) && ph !== 'delivered',
        finding: ph === 'finding',
        findTitle: r && r.find >= 600 ? 'Still looking. Wheez is on it.' : 'Finding a rider…',
        findSub:
          r && r.find >= 600
            ? "No rider yet after 10 min. We're calling riders nearby."
            : 'Sent to riders nearby · ' + (r ? this.mmss(r.find) : ''),
        assigned: ['assigned', 'arrived', 'picked'].includes(ph),
        rName: r ? r.name : '',
        rInit: r
          ? r.name
              .split(' ')
              .map((w) => w[0])
              .join('')
          : '',
        rPlate: r ? r.plate : '',
        rPartner: r ? r.partner : '',
        rStatus: ph === 'arrived' ? 'Arrived' : ph === 'picked' ? 'Picked up' : 'On the way',
        rsBg: ph === 'arrived' ? K.green[0] : K.blue[0],
        rsFg: ph === 'arrived' ? K.green[1] : K.blue[1],
        rEta:
          ph === 'assigned'
            ? 'Arriving in ' + Math.max(1, Math.ceil(r.eta / 60)) + ' min'
            : ph === 'arrived'
              ? 'At your store now'
              : 'Taking it to ' + dO.name,
        late: !!(r && r.late),
        showProblems: ph === 'assigned' || ph === 'arrived',
        riderLate: () => {
          this.upd(dO.id, () => ({ rider: this.R({ phase: 'finding', find: 0 }) }));
          this.sync('reportRider', dO.id, 'late');
          this.toast("We're finding another rider.");
        },
        wrongRider: () => {
          this.sync('reportRider', dO.id, 'wrong_rider');
          this.toast("Reported to Wheez. Don't hand over. Support will call you.");
          this.notify('Wrong rider reported', dO.id + ': Wheez support is checking.', 'red');
        },
        hasTimeline: ['prep', 'ready', 'done'].includes(dO.stage) || dO.wzCancel,
        timeline: [
          'Accepted',
          'Finding a rider',
          'Rider assigned',
          'Rider arrived',
          'Picked up',
          'Delivered',
        ].map((l, i) => {
          const done = i < stepIdx || (i === 5 && stepIdx === 5),
            cur = i === stepIdx && i !== 5;
          return {
            label: l,
            bg: done ? '#17803D' : '#fff',
            bd: done ? '#17803D' : cur ? '#F2622E' : '#D9CCC1',
            line: i === 5 ? 'transparent' : done ? '#17803D' : '#E3D8CF',
            fw: cur || done ? 800 : 500,
            fg: cur || done ? '#3A2419' : '#8F8279',
          };
        }),
      };
    }

    // alert
    const aO = s.alert ? this.O(s.alert) : null;
    let al = {};
    if (aO) {
      const rxNeed = aO.rx && !aO.rxOk;
      al = {
        id: aO.id,
        name: aO.name,
        count: this.cnt(aO),
        left: this.mmss(Math.max(0, aO.acceptLeft)),
        dash: 251.3 * (1 - Math.max(0, aO.acceptLeft) / 180),
        ringC: aO.acceptLeft < 60 ? '#C62E22' : '#F2622E',
        recv: this.fmt(rec(aO)),
        rxNeed,
        rxDone: aO.rx && aO.rxOk,
        items: aO.items.map((it) => ({
          label: it.q + ' × ' + it.n,
          add: it.add,
          hasAdd: !!it.add,
          note: it.note,
          hasNote: !!it.note,
        })),
        accBg: rxNeed ? '#CDBFB4' : '#17803D',
        openRx: go({ view: { k: 'rx', id: aO.id }, rxChecks: {} }),
        accept: () => {
          if (rxNeed) {
            this.toast('Check the prescription first.');
            return;
          }
          this.setState({ sheet: 'accept', prepPick: s.defPrep });
        },
        missing: () => {
          this.upd(aO.id, () => ({
            issue: { step: 'pick', miss: {}, swaps: [], msg: '', left: 300, chat: [], chatText: '' },
          }));
          this.setState({ alert: null, view: { k: 'miss', id: aO.id } });
        },
        decline: go({ sheet: 'decline', declineWhy: '' }),
      };
    }

    // missing
    const mO = V && V.k === 'miss' ? this.O(V.id) : null;
    let m = {};
    if (mO && mO.issue) {
      const is = mO.issue,
        st = is.step,
        anyMiss = Object.values(is.miss).some((v) => v > 0);
      const missNames = mO.items
        .map((it, i) => (is.miss[i] ? is.miss[i] + ' of ' + it.q + ' ' + it.n : null))
        .filter(Boolean);
      const oc = is.outcome,
        sw = oc === 'swap' ? is.swaps[is.pick || 0] : null;
      const OUT = {
        swap: ['Customer chose ' + (sw ? sw.n : '') + '. Updated order below.', 'green'],
        remove: ['Customer removed the item. Prepare the rest.', 'green'],
        cancel: ["Customer cancelled. Don't prepare.", 'red'],
        none: ['No answer. Their choice was applied: item removed.', 'amber'],
      }[oc] || ['', 'grey'];
      m = {
        id: mO.id,
        name: mO.name,
        label:
          {
            pick: "04 Something's missing · pick",
            swap: "04 Something's missing · swap",
            wait: "04 Something's missing · waiting",
            outcome: "04 Something's missing · outcome",
          }[st] || '04',
        isPick: st === 'pick',
        isSwap: st === 'swap',
        isWait: st === 'wait',
        isOut: st === 'outcome',
        back: () => {
          if (st === 'swap') this.issUpd(mO.id, () => ({ step: 'pick' }));
          else if (st === 'pick') {
            this.upd(mO.id, () => ({ issue: null }));
            this.setState({ view: null, alert: mO.id });
          } else this.setState({ view: null });
        },
        rows: mO.items.map((it, i) => {
          const mm = is.miss[i] || 0;
          return {
            label: it.q + ' × ' + it.n,
            m: mm,
            status: mm ? mm + ' of ' + it.q + ' finished' : 'Available',
            fg: mm ? '#9A5B00' : '#17803D',
            bd: mm ? '#F2A007' : '#EDE3DB',
            bg: mm ? '#FFF7E3' : '#fff',
            inc: () =>
              this.issUpd(mO.id, (x) => ({ miss: { ...x.miss, [i]: Math.min(it.q, (x.miss[i] || 0) + 1) } })),
            dec: () =>
              this.issUpd(mO.id, (x) => ({ miss: { ...x.miss, [i]: Math.max(0, (x.miss[i] || 0) - 1) } })),
          };
        }),
        nextBg: anyMiss ? '#F2622E' : '#CDBFB4',
        toSwap: () => {
          if (!anyMiss) {
            this.toast("Tap + on the item that's finished.");
            return;
          }
          const first = mO.items.find((it, i) => is.miss[i]);
          this.issUpd(mO.id, (x) => ({
            step: 'swap',
            swaps: x.swaps.length ? x.swaps : [{ n: '', p: '' }],
            msg: x.msg || 'Sorry, ' + first.n.toLowerCase() + ' is finished.',
          }));
        },
        missLine: 'Finished: ' + missNames.join(', ') + '.',
        swaps: is.swaps.map((x, i) => ({
          n: x.n,
          p: x.p,
          onN: (e) => {
            const v = e.target.value;
            this.issUpd(mO.id, (y) => ({ swaps: y.swaps.map((z, j) => (j === i ? { ...z, n: v } : z)) }));
          },
          onP: (e) => {
            const v = e.target.value.replace(/\D/g, '');
            this.issUpd(mO.id, (y) => ({ swaps: y.swaps.map((z, j) => (j === i ? { ...z, p: v } : z)) }));
          },
          rm: () => this.issUpd(mO.id, (y) => ({ swaps: y.swaps.filter((_, j) => j !== i) })),
        })),
        canAdd: is.swaps.length < 3,
        addSwap: () => this.issUpd(mO.id, (y) => ({ swaps: [...y.swaps, { n: '', p: '' }] })),
        msg: is.msg,
        onMsg: (e) => {
          const v = e.target.value;
          this.issUpd(mO.id, () => ({ msg: v }));
        },
        send: () => {
          const sw2 = is.swaps.filter((x) => x.n && x.p);
          if (!sw2.length) {
            this.toast('Add an item name and price, or choose No swap.');
            return;
          }
          this.issUpd(mO.id, () => ({
            step: 'wait',
            swaps: sw2,
            left: 300,
            chat: [
              ...(is.msg ? [{ w: 'me', text: is.msg }] : []),
              {
                w: 'sys',
                text:
                  'Options sent: ' +
                  sw2.map((x) => x.n + ' ' + this.fmt(+x.p)).join(' · ') +
                  ' · or remove it',
              },
            ],
          }));
          this.sync('reportItemIssue', mO.id, this.issueBody(mO, { ...is, swaps: sw2 }));
          this.toast('Sent to ' + mO.name + ' through Wheez.');
        },
        noSwap: () => {
          this.issUpd(mO.id, () => ({
            step: 'wait',
            swaps: [],
            left: 300,
            chat: [
              ...(is.msg ? [{ w: 'me', text: is.msg }] : []),
              { w: 'sys', text: 'We asked the customer: remove the item, or cancel the order?' },
            ],
          }));
          this.sync('reportItemIssue', mO.id, this.issueBody(mO, { ...is, swaps: [] }));
        },
        left: this.mmss(Math.max(0, is.left || 0)),
        chat: (is.chat || []).map((c) => ({
          text: c.text,
          align: c.w === 'me' ? 'flex-end' : c.w === 'sys' ? 'center' : 'flex-start',
          bg: c.w === 'me' ? '#3A2419' : c.w === 'sys' ? 'transparent' : '#fff',
          fg: c.w === 'me' ? '#fff' : c.w === 'sys' ? '#8F8279' : '#3A2419',
        })),
        chatText: is.chatText || '',
        onChat: (e) => {
          const v = e.target.value;
          this.issUpd(mO.id, () => ({ chatText: v }));
        },
        sendChat: () => {
          if (!is.chatText) return;
          this.issUpd(mO.id, (y) => ({ chat: [...y.chat, { w: 'me', text: y.chatText }], chatText: '' }));
          this.sync('sendOrderMessage', mO.id, is.chatText);
        },
        outTxt: OUT[0],
        outBg: K[OUT[1]][0],
        outFg: K[OUT[1]][1] === '#17803D' ? '#0F5A2A' : K[OUT[1]][1],
        outShowItems: oc !== 'cancel',
        outItems: mO.items.map((it) => ({
          label: it.q + ' × ' + it.n,
          tag: it.isNew ? 'NEW' : it.ch ? 'CHANGED' : '',
          bd: it.ch ? '#F2A007' : '#EDE3DB',
          bg: it.ch ? '#FFF7E3' : '#fff',
        })),
        changes: mO.changes || [],
        recv: this.fmt(rec(mO)),
        outBtn: oc === 'cancel' ? 'Close' : 'Start preparing · ' + s.defPrep + ' min',
        outBtnBg: oc === 'cancel' ? '#3A2419' : '#17803D',
        outGo: () => {
          if (oc === 'cancel') {
            this.setState({ view: null, otab: 'done' });
            return;
          }
          this.setState((st2) => ({
            orders: st2.orders.map((o) => (o.id === mO.id ? this.accepted(o, st2.defPrep) : o)),
            view: { k: 'order', id: mO.id },
            otab: 'prep',
          }));
          // Removed lines are a partial accept; an agreed swap was already applied by Wheez.
          const removed = is.removed || [];
          if (oc !== 'swap' && removed.length)
            this.sync('acceptPartial', mO.id, [...new Set(removed.map((x) => x.lineId))], {
              unavailable: removed,
              prepMinutes: s.defPrep,
            });
          else this.sync('acceptOrder', mO.id, s.defPrep);
          this.toast('Accepted. Sent to riders nearby.');
        },
      };
    }

    // rx
    const rO = V && V.k === 'rx' ? this.O(V.id) : null;
    let rx = {};
    if (rO) {
      const all = ['a', 'b', 'c'].every((k) => s.rxChecks[k]);
      const rxIt = rO.items.find((it) => it.rx) || rO.items[0] || { n: '', add: '' };
      rx = {
        id: rO.id,
        name: rO.rxName || rO.name,
        item: rxIt.n,
        itemLine: rxIt.add ? rxIt.n + ' · ' + rxIt.add : rxIt.n,
        okBg: all ? '#17803D' : '#CDBFB4',
        checks: [
          ['a', 'Valid prescription'],
          ['b', 'Name matches the order'],
          ['c', 'In date'],
        ].map(([k, l]) => {
          const on = !!s.rxChecks[k];
          return {
            label: l,
            on,
            bd: on ? '#17803D' : '#CDBFB4',
            bg: on ? '#17803D' : '#fff',
            toggle: () => this.setState((st) => ({ rxChecks: { ...st.rxChecks, [k]: !st.rxChecks[k] } })),
          };
        }),
        approve: () => {
          if (!all) {
            this.toast('Tick all three checks.');
            return;
          }
          this.upd(rO.id, () => ({ rxOk: true }));
          this.setState({ view: null });
          this.sync('approvePrescription', rO.id, { valid: true, nameMatches: true, inDate: true });
          this.toast('Prescription OK. You can accept now.');
        },
        reject: go({ sheet: 'rxReject', rxWhy: '' }),
      };
    }

    const sheetFor = s.alert || (V && V.id);
    const money = s.balance,
      ded = W.money.deduction,
      refunds = money > 0 && ded ? ded.amount : 0;
    const wkDone = s.orders.filter((o) => o.rider && o.rider.phase === 'delivered').length;
    const top = W.stats.topItems;
    const docs = W.store.documents;
    const app = s.application || { businessName: '', area: '', agent: '', steps: [] };
    // Demo panel (VITE_DEMO_TOOLS=true): only view switches; nothing here touches API data.
    const demoActs = [
      [s.offline ? 'Back online' : 'Go offline', () => this.setState({ offline: !s.offline })],
      [
        'Back to log in',
        () => {
          if (vendorSession.get()) this.signOut();
          else
            this.setState({ auth: 'phone', otp: '', view: null, alert: null, sheet: null, supOpen: false });
        },
      ],
    ].map(([label, f]) => ({
      label,
      on: () => {
        this.markDemo();
        f();
      },
    }));

    return {
      demoTools: config.demoTools,
      device: s.device,
      fw: M ? '360px' : '1024px',
      fh: M ? '760px' : '720px',
      frad: M ? '40px' : '28px',
      authPhone: s.auth === 'phone',
      authOtp: s.auth === 'otp',
      authWho: s.auth === 'who',
      authPending: s.auth === 'pending',
      isIn: s.auth === 'in',
      phone: s.phone,
      onPhone: (e) => this.setState({ phone: e.target.value.replace(/[^\d ]/g, '').slice(0, 13) }),
      sendCode: this.sendCode,
      showPending: this.showPending,
      backPhone: this.backPhone,
      talkAgent: () => this.toast('Calling ' + (app.agent || 'your agent') + ', your Wheez agent…'),
      otp: s.otp,
      onOtp: (e) => this.setState({ otp: e.target.value.replace(/\D/g, '').slice(0, 6) }),
      otpBoxes: [0, 1, 2, 3, 4, 5].map((i) => ({
        ch: s.otp[i] || '',
        bd: s.otp.length === i ? '#F2622E' : s.otp[i] ? '#3A2419' : '#EDE3DB',
      })),
      otpBg: s.otp.length === 6 ? '#F2622E' : '#CDBFB4',
      verifyOtp: this.verifyOtp,
      storeNameUp: (store.name + ', ' + store.area).toUpperCase(),
      whoList: s.staffL.map(([n, r, , id], i) => ({
        name: n,
        role: r,
        init: n[0],
        bg: ['#F2622E', '#3A2419', '#1D5FD1', '#17803D'][i % 4],
        pick: () => this.pickWho(n, r, id),
      })),
      pendStore: app.businessName + (app.area ? ', ' + app.area : ''),
      pendSteps: (app.steps || []).map(({ label: l, state: st }) => ({
        label: l,
        mark: st === 'done' ? '✓' : '',
        bg: st === 'done' ? '#17803D' : '#fff',
        bd: st === 'done' ? '#17803D' : st === 'cur' ? '#F2622E' : '#D9CCC1',
        fw: st === 'next' ? 500 : 800,
        state: st === 'done' ? 'Done' : st === 'cur' ? 'In progress' : '',
        fg: st === 'done' ? '#17803D' : '#F2622E',
      })),
      offline: s.offline,
      paused: s.paused,
      unpause: () => {
        this.setState({ paused: false, status: 'open', missRow: 0 });
        this.sync('updateStore', { paused: false, status: 'open' });
        this.toast("You're open again.");
      },
      tabOrders: s.tab === 'orders',
      tabMoney: s.tab === 'money' && own,
      tabStore: s.tab === 'store',
      storeName: store.name + ', ' + store.area,
      storeInit: store.name[0] || '',
      storeAddr: store.addr,
      whoLine:
        s.staff +
        ' (' +
        s.role +
        ') · ' +
        (s.status === 'open' ? 'Taking orders' : s.status === 'busy' ? 'Busy · +15 min' : 'Closed'),
      openSupport: go({ supOpen: true }),
      closeSupport: go({ supOpen: false }),
      openInbox: () => {
        if (s.unread) this.sync('markInboxRead');
        this.setState({ view: { k: 'inbox' }, unread: 0 });
      },
      hasUnread: s.unread > 0,
      unread: s.unread,
      topTpl: M ? 'minmax(0,1fr)' : 'minmax(0,1fr) minmax(0,1fr)',
      statusOpts,
      isBusy: s.status === 'busy',
      isClosed: s.status === 'closed',
      closedLine: s.reopen
        ? s.reopen === 'Tomorrow'
          ? 'Closed. Reopens tomorrow at 8:00 AM.'
          : 'Closed. Reopens in ' + s.reopen + '.'
        : 'Closed. Reopen in:',
      reopenOpts,
      todayN: base + rej + accd.length + groups.new.length,
      todayEarn: this.fmt(
        W.stats.today.earned + accd.filter((o) => o.stage !== 'cancelled').reduce((a, o) => a + rec(o), 0),
      ),
      todayAcc: accRate,
      isPhone: M,
      otabs,
      colTpl: M ? 'minmax(0,1fr)' : 'repeat(4,minmax(0,1fr))',
      cols,
      navTpl: 'repeat(' + nav.length + ',minmax(0,1fr))',
      nav,
      payoutFailed: s.payoutFailed,
      balance: this.fmt(money),
      // Payout dates and the bank aren't in the API yet: "—" rather than made up.
      payDate: W.money.nextPayout?.[s.schedule] || '—',
      schedOpts: ['Daily', 'Weekly'].map((l) => ({
        label: l,
        bg: s.schedule === l ? '#fff' : 'transparent',
        on: () => {
          this.setState({ schedule: l });
          if (l !== s.schedule) this.sync('setPayoutSchedule', l);
          this.toast('Payouts set to ' + l.toLowerCase() + '.');
        },
      })),
      breakdown: [
        ['Orders total (walk-in prices)', this.fmt(money + refunds), '#3A2419', 600, '0', 'none'],
        ['Refunds deducted', refunds ? this.fmt(-refunds) : '₦0', '#C62E22', 600, '0', 'none'],
        ['Adjustments', '₦0', '#3A2419', 600, '0', 'none'],
        ['Payout', this.fmt(money), '#3A2419', 800, '10px', '2px dashed #EDE3DB'],
      ].map(([k, v, fg, fw, pt, bt]) => ({ k, v, fg, fw, pt, bt })),
      deductionLine: ded ? this.fmt(ded.amount) + ' deducted: ' + ded.reason + ' (' + ded.orderId + ').' : '',
      bank: W.money.bank || '—',
      notDisputed: !s.disputed,
      disputed: s.disputed,
      dispute: () => {
        this.setState({ disputed: true });
        if (ded) this.sync('disputeDeduction', ded.orderId);
        this.toast('Photo added. Dispute sent.');
      },
      payouts: s.payouts.map((p) => {
        const c = p.status === 'Sent' ? K.green : p.status === 'Failed' ? K.red : K.amber;
        return { amt: this.fmt(p.amt), date: p.date, ref: p.ref, status: p.status, bg: c[0], fg: c[1] };
      }),
      wkOrders: W.stats.week.orders + wkDone,
      wkEarn: this.fmt(W.stats.week.earned + Math.max(0, money - W.money.balance)),
      topItems: top.map(([n, c]) => ({ n, c })),
      askUpdate: () => {
        const text = 'Please update my store logo/photos/address.';
        this.setState({ supOpen: true, sup: [...s.sup, { me: true, text }] });
        vendorApi
          .sendSupportMessage(text)
          .then((r) => r?.reply && this.setState((st) => ({ sup: [...st.sup, r.reply] })))
          .catch((e) => this.toast(e?.message || 'Message not sent. Try again.'));
      },
      pickup: s.pickup,
      onPickup: this.setV('pickup'),
      savePickup: () => {
        this.sync('updateStore', { pickupInstructions: s.pickup });
        this.toast('Saved. Riders will see this.');
      },
      isOwner: own,
      defPrepOpts: [10, 15, 20, 30, 45].map((n) => {
        const on = s.defPrep === n;
        return {
          label: n + 'm',
          bd: on ? '#F2622E' : '#EDE3DB',
          bg: on ? '#FFE9DF' : '#fff',
          fg: '#3A2419',
          on: () => {
            this.setState({ defPrep: n });
            if (n !== s.defPrep) this.sync('updateStore', { prepTime: prepBucket(n), defaultPrepMinutes: n });
          },
        };
      }),
      staffL: s.staffL.map(([n, r, p, id], i) => ({
        name: n,
        role: r,
        phone: p,
        canRemove: r !== 'Owner',
        remove: () => {
          this.setState((st) => ({ staffL: st.staffL.filter((_, j) => j !== i) }));
          if (id) this.sync('removeStaff', id);
          this.toast(n + ' removed.');
        },
      })),
      newPhone: s.newPhone,
      onNewPhone: (e) => this.setState({ newPhone: e.target.value.replace(/[^\d ]/g, '') }),
      roleOpts: ['Staff', 'Owner'].map((l) => ({
        label: l,
        bg: s.newRole === l ? '#fff' : 'transparent',
        on: go({ newRole: l }),
      })),
      addStaff: () => {
        if (s.newPhone.replace(/\D/g, '').length < 10) {
          this.toast('Enter a full phone number.');
          return;
        }
        const row = ['New staff', s.newRole, s.newPhone, null];
        this.setState((st) => ({ staffL: [...st.staffL, row], newPhone: '' }));
        vendorApi
          .addStaff({ name: 'New staff', phone: e164(s.newPhone), role: s.newRole.toLowerCase() })
          .then((r) => {
            if (r?.id)
              this.setState((st) => ({
                staffL: st.staffL.map((x) => (x === row ? [...row.slice(0, 3), r.id] : x)),
              }));
          })
          .catch((e) => {
            this.setState((st) => ({ staffL: st.staffL.filter((x) => x !== row) }));
            this.toast(e?.message || 'Could not send the invite. Try again.');
          });
        this.toast('Invite sent by SMS.');
      },
      toneOpts: ['Loud bell', 'Kitchen horn', 'Classic ring'].map((l) => ({
        label: l,
        bd: s.tone === l ? '#F2622E' : '#EDE3DB',
        bg: s.tone === l ? '#FFE9DF' : '#fff',
        on: () => {
          this.setState({ tone: l });
          if (l !== s.tone) this.sync('updateStore', { alertTone: l });
        },
      })),
      testSound: () => {
        this.beep();
        this.toast('Playing ' + s.tone + '…');
      },
      toggleWa: () => {
        this.setState({ wa: !s.wa });
        this.sync('updateStore', { channels: !s.wa ? ['push', 'whatsapp'] : ['push'] });
      },
      waBg: s.wa ? '#17803D' : '#D9CCC1',
      waX: s.wa ? '27px' : '3px',
      docs: docs.map((x) => ({
        n: x.name,
        sub: x.sub,
        s: x.status,
        bg: (K[x.tone] || K.grey)[0],
        fg: (K[x.tone] || K.grey)[1],
      })),
      waSupport: () => this.toast('Opening WhatsApp: Wheez support…'),
      openLegal: () => this.toast('Opens the document in your browser.'),
      logout: () => this.signOut(),
      hasDetail: !!dO,
      d,
      closeView: go({ view: null }),
      hasInbox: !!(V && V.k === 'inbox'),
      inbox: s.inbox.map((n) => ({ t: n.t, b: n.b, time: n.time, dot: (K[n.k] || K.amber)[1] })),
      hasSupport: s.supOpen,
      sup: s.sup.map((x) => ({
        text: x.text,
        align: x.me ? 'flex-end' : 'flex-start',
        bg: x.me ? '#F2622E' : '#fff',
        fg: x.me ? '#fff' : '#3A2419',
      })),
      supText: s.supText,
      onSupText: this.setV('supText'),
      sendSup: () => {
        const text = s.supText.trim();
        if (!text) return;
        this.setState((st) => ({ sup: [...st.sup, { me: true, text: st.supText }], supText: '' }));
        vendorApi
          .sendSupportMessage(text)
          .then((r) => r?.reply && this.setState((st) => ({ sup: [...st.sup, r.reply] })))
          .catch((e) => this.toast(e?.message || 'Message not sent. Try again.'));
      },
      hasAlert: !!aO,
      al,
      hasMiss: !!(mO && mO.issue),
      m,
      hasRx: !!rO,
      rx,
      closeRx: go({ view: null }),
      hasMissed: !!s.missed,
      missedId: s.missed || '',
      missLine: s.paused ? 'Your store is now paused.' : 'Missed in a row: ' + s.missRow + ' of 3.',
      closeMissed: go({ missed: null }),
      hasSheet: !!s.sheet,
      closeSheet: go({ sheet: null }),
      sheetAccept: s.sheet === 'accept',
      sheetDecline: s.sheet === 'decline',
      sheetRxReject: s.sheet === 'rxReject',
      prepPick: s.prepPick,
      prepOpts: [10, 15, 20, 30, 45].map((n) => {
        const on = s.prepPick === n;
        return {
          label: n,
          bd: on ? '#17803D' : '#EDE3DB',
          bg: on ? '#17803D' : '#fff',
          fg: on ? '#fff' : '#3A2419',
          on: go({ prepPick: n }),
        };
      }),
      confirmAccept: () => {
        const id = s.alert;
        this.setState((st) => ({
          orders: st.orders.map((o) => (o.id === id ? this.accepted(o, st.prepPick) : o)),
          alert: null,
          sheet: null,
          view: { k: 'order', id },
          otab: 'prep',
          missRow: 0,
        }));
        if (id) this.sync('acceptOrder', id, s.prepPick);
        this.toast('Accepted. Sent to riders nearby.');
      },
      declineOpts: ['Too busy', 'Closing soon', 'Items finished', 'Other'].map((l) => ({
        label: l,
        bd: s.declineWhy === l ? '#C62E22' : '#EDE3DB',
        bg: s.declineWhy === l ? '#FDE5E2' : '#fff',
        on: go({ declineWhy: l }),
      })),
      declineBg: (s.sheet === 'decline' ? s.declineWhy : s.rxWhy) ? '#C62E22' : '#CDBFB4',
      confirmDecline: () => {
        if (!s.declineWhy) {
          this.toast('Pick a reason.');
          return;
        }
        const id = s.alert;
        this.upd(id, () => ({ stage: 'declined', why: s.declineWhy }));
        this.setState({ alert: null, sheet: null, otab: 'done' });
        if (id) this.sync('declineOrder', id, DECLINE_REASON[s.declineWhy] || 'other', s.declineWhy);
        this.toast('Declined. The customer is refunded.');
      },
      rxRejectOpts: ['Expired', "Name doesn't match", 'Photo unclear', 'Not a valid prescription'].map(
        (l) => ({
          label: l,
          bd: s.rxWhy === l ? '#C62E22' : '#EDE3DB',
          bg: s.rxWhy === l ? '#FDE5E2' : '#fff',
          on: go({ rxWhy: l }),
        }),
      ),
      confirmRxReject: () => {
        if (!s.rxWhy) {
          this.toast('Pick a reason.');
          return;
        }
        const id = sheetFor;
        this.upd(id, () => ({ stage: 'declined', why: 'Rx rejected: ' + s.rxWhy }));
        this.setState({ alert: null, sheet: null, view: null, otab: 'done' });
        if (id) this.sync('declineOrder', id, 'other', 'Rx rejected: ' + s.rxWhy);
        this.toast('Rx rejected. The customer is told and refunded.');
      },
      hasToast: !!s.toast,
      toast: s.toast,
      devOpts: [
        ['phone', 'Phone · 360'],
        ['tablet', 'Tablet · 1024'],
      ].map(([k, l]) => ({ label: l, bg: s.device === k ? '#fff' : 'transparent', on: go({ device: k }) })),
      demoOpen: s.demoOpen,
      toggleDemo: go({ demoOpen: !s.demoOpen }),
      demoArrow: s.demoOpen ? '−' : '+',
      demoActs,
    };
  }
}
