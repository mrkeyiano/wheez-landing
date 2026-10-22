import { DCLogic } from '../../runtime/DCLogic';
import { config } from '../../lib/config';
import { vendorApi } from '../../lib/api/vendor';
import { vendorSession } from '../../lib/auth/session';

// Shape of the store workspace (see docs/api/vendor.md). Used while signed
// out against the live API, and to fill keys a server response leaves out.
const RIDER0 = { name: '', plate: '', vehicle: '' };
const EMPTY_WS = {
  store: {
    id: '',
    name: '',
    initials: '',
    address: '',
    branch: '',
    branches: [],
    pricingRule: 0,
    commissionRate: 0,
    status: 'open',
    defaultPrep: 20,
    autoAccept: false,
    notifications: { sound: true, whatsapp: true, email: false },
    tone: 'Loud bell',
    fallbackPhone: '',
    pickup: '',
    hoursOpen: {},
    rating: '',
    ratingCount: 0,
    ownerPhone: '',
  },
  pharmacy: { name: '', branch: '' },
  staff: [],
  menu: [],
  orders: [],
  nextOrderNo: 1,
  history: [],
  today: { ordersBase: 0, earnedBase: 0, avgPrep: '' },
  earnings: {
    balance: 0,
    bank: '',
    schedule: 'Daily',
    breakdown: { Today: [0, 0, 0, 0], Week: [0, 0, 0, 0], Month: [0, 0, 0, 0] },
    payouts: [],
  },
  performance: { revenue7: [0, 0, 0, 0, 0, 0, 0], revenue30: Array(30).fill(0), kpis: [] },
  promotions: [],
  reviews: [],
  inbox: [],
  unread: 0,
  support: [],
  demo: {
    riders: { default: RIDER0, replacement: RIDER0 },
    foodOrder: { customers: ['Customer'], items: [] },
    rxOrder: { customer: 'Customer', items: [] },
    pendingApplication: null,
  },
};
const withDefaults = (ws) => ({
  ...EMPTY_WS,
  ...(ws || {}),
  store: { ...EMPTY_WS.store, ...(ws?.store || {}) },
  demo: { ...EMPTY_WS.demo, ...(ws?.demo || {}) },
});
const copy = (v) => JSON.parse(JSON.stringify(v));

export default class VendorLogic extends DCLogic {
  ws = withDefaults(this.props.data?.workspace);
  get RULE() {
    return this.ws.store.pricingRule;
  }
  get SAVED() {
    return this.ws.menu;
  }
  get HIST() {
    return this.ws.history;
  }
  // Fire-and-forget server sync for actions the UI applies optimistically.
  sync(name, ...args) {
    vendorApi[name](...args).catch((e) => this.toast(e?.message || 'Could not save. Check your connection.'));
  }
  I(n, q, p, add = '', note = '', rx = false) {
    return { n, q, p, add, note, rx };
  }
  mk(id, name, items, x = {}) {
    return {
      id,
      name,
      items,
      t: 0,
      status: 'new',
      acceptLeft: 165,
      prep: 20,
      prepLeft: 1200,
      packed: {},
      checks: {},
      photo: false,
      rider: null,
      issue: null,
      ...x,
    };
  }
  rider(x = {}) {
    return { phase: 'coming', eta: 150, ...this.ws.demo.riders.default, ...x };
  }
  // State that comes from the store workspace (server data).
  wsState() {
    const w = this.ws,
      st = w.store,
      e = w.earnings;
    return {
      staff: w.staff[0]?.name || '',
      status: st.status,
      orders: copy(w.orders),
      next: w.nextOrderNo,
      prepPick: st.defaultPrep,
      schedule: e.schedule,
      promos: Object.fromEntries(w.promotions.map((p) => [p.key, !!p.joined])),
      replies: Object.fromEntries(w.reviews.map((r, i) => [i, r.reply]).filter(([, r]) => r)),
      autoAccept: st.autoAccept,
      defPrep: st.defaultPrep,
      notifs: { ...st.notifications },
      tone: st.tone,
      fallback: st.fallbackPhone,
      pickup: st.pickup,
      staffL: w.staff.map((s) => [s.name, s.role, s.phone]),
      hoursOpen: { ...st.hoursOpen },
      branch: st.branch,
      bank: e.bank,
      payouts: copy(e.payouts),
      balance: e.balance,
      inbox: copy(w.inbox),
      unread: w.unread,
      sup: copy(w.support),
    };
  }
  init() {
    return {
      auth: 'login',
      phone: '',
      code: '',
      tab: 'orders',
      view: null,
      otab: 'new',
      reopen: '',
      sel: null,
      alert: null,
      missedAlert: null,
      sheet: null,
      sheetData: null,
      declineFor: null,
      missRow: 0,
      missedToday: 0,
      paused: false,
      rainBanner: true,
      offline: false,
      docExpired: false,
      payoutFailed: false,
      pharm: false,
      avail: {},
      search: '',
      addName: '',
      addCat: 'Proteins',
      addPrice: '',
      custom: [],
      offName: '',
      offPrice: '',
      chatText: '',
      period: 'Week',
      perfRange: 7,
      replyFor: null,
      replyText: '',
      newStaff: '',
      newRole: 'Staff',
      histRange: 'Week',
      histStatus: 'All',
      histOpen: null,
      disputed: {},
      dPhotos: 0,
      bankStep: 1,
      bankAcct: '',
      bankCode: '',
      bankName: '',
      supText: '',
      rxChecks: {},
      rxZoom: false,
      toast: null,
      demoOpen: false,
      // auth flow
      sending: false,
      verifying: false,
      picking: false,
      staffOptions: null,
      application: null,
      ...this.wsState(),
    };
  }
  // Resume a saved session: pending application, staff picker, or straight into the app.
  restore(s) {
    const ses = this.props.data?.session;
    if (!ses) return s;
    if (ses.application?.status === 'pending') return { ...s, auth: 'pending', application: ses.application };
    if (ses.user) return { ...s, auth: 'app', staff: ses.user.name };
    return { ...s, auth: 'staff' };
  }
  state = this.restore(this.init());
  timers = [];
  componentWillUnmount() {
    this.timers.forEach(clearTimeout);
    if (this.unsub) this.unsub();
  }
  componentDidMount() {
    this.ensureClock();
    if (this.state.auth === 'app') this.scheduleDemoOrder();
    // Signed out elsewhere (another tab, or the API rejected the token).
    this.unsub = vendorSession.subscribe((ses) => {
      if (!ses && ['app', 'staff', 'pending'].includes(this.state.auth) && !this.demoSession) {
        this.timers.forEach(clearTimeout);
        this.setState({ ...this.init() });
      }
    });
  }
  // The design rings a demo order 5s after sign-in when nothing is waiting (mock data only).
  scheduleDemoOrder() {
    if (!config.useMocks) return;
    this.later(() => {
      if (!this.state.orders.some((o) => o.status === 'new')) this.newOrder();
    }, 5000);
  }
  loadWorkspace(ws) {
    this.ws = withDefaults(ws);
    this.setState(this.wsState());
  }
  signOut(extra = {}) {
    vendorApi.logout().catch(() => {});
    vendorSession.clear();
    this.demoSession = false;
    this.timers.forEach(clearTimeout);
    this.setState({ ...this.init(), ...extra });
  }
  ensureClock() {
    window.__wvSelf = this;
    if (!window.__wvBeat || Date.now() - window.__wvBeat > 2500) {
      clearInterval(window.__wvTick);
      window.__wvBeat = Date.now();
      window.__wvTick = setInterval(() => {
        window.__wvBeat = Date.now();
        try {
          window.__wvSelf && window.__wvSelf.tick();
        } catch (e) {
          console.error(e);
        }
      }, 1000);
    }
    if (!window.__wvWatch)
      window.__wvWatch = setTimeout(function w() {
        if (window.__wvSelf && Date.now() - window.__wvBeat > 2500) window.__wvSelf.ensureClock();
        window.__wvWatch = setTimeout(w, 3000);
      }, 3000);
  }
  later(f, ms) {
    this.timers.push(setTimeout(f, ms));
  }
  fmt(n) {
    return '₦' + Math.round(n).toLocaleString('en-US');
  }
  mmss(s) {
    const a = Math.abs(s);
    return (s < 0 ? '-' : '') + Math.floor(a / 60) + ':' + String(a % 60).padStart(2, '0');
  }
  wp(p) {
    return Math.round((p * (1 - this.RULE / 100)) / 50) * 50;
  }
  toast(m) {
    clearTimeout(this.tt);
    this.setState({ toast: m });
    this.tt = setTimeout(() => this.setState({ toast: null }), 2400);
  }
  notify(t, b) {
    this.setState((s) => ({ inbox: [{ t, b, time: 'Just now' }, ...s.inbox], unread: s.unread + 1 }));
  }
  O(id) {
    return this.state.orders.find((o) => o.id === id);
  }
  updO(id, f) {
    this.setState((s) => ({ orders: s.orders.map((o) => (o.id === id ? { ...o, ...f(o) } : o)) }));
  }
  effItems(o) {
    const iss = o.issue,
      done = iss && iss.phase === 'done' && iss.outcome !== 'cancel',
      rows = [];
    o.items.forEach((it, i) => {
      const m = done ? iss.miss[i] || 0 : 0;
      if (it.q - m > 0) rows.push({ ...it, q: it.q - m });
      if (m > 0) rows.push({ ...it, q: m, removed: true });
    });
    if (done && iss.chosen)
      rows.push({
        n: iss.chosen.n,
        q: iss.chosenQ,
        p: iss.chosen.p,
        add: 'Replacement',
        note: '',
        added: true,
      });
    return rows;
  }
  gross(o) {
    return this.effItems(o)
      .filter((r) => !r.removed)
      .reduce((a, r) => a + r.p * r.q, 0);
  }
  comm(g) {
    return Math.round((g * this.ws.store.commissionRate) / 50) * 50;
  }
  recv(o) {
    const g = this.gross(o);
    return g - this.comm(g);
  }
  canTake() {
    const s = this.state;
    if (s.status === 'closed' || s.paused || s.docExpired) {
      this.toast('Store is not taking orders right now');
      return false;
    }
    return true;
  }
  newOrder(kind) {
    if (!this.canTake()) return;
    const s = this.state,
      id = 'WZ-' + s.next;
    const { foodOrder: fo, rxOrder: rxo } = this.ws.demo;
    const o =
      kind === 'rx'
        ? this.mk(id, rxo.customer, copy(rxo.items), { rx: true })
        : this.mk(id, fo.customers[(s.next - this.ws.nextOrderNo) % fo.customers.length], copy(fo.items));
    this.setState((st) => ({
      orders: [o, ...st.orders],
      next: st.next + 1,
      alert: id,
      otab: 'new',
      pharm: kind === 'rx' ? true : st.pharm,
      rxChecks: {},
    }));
    if (s.autoAccept && kind !== 'rx')
      this.later(() => {
        if (this.state.alert === id) {
          this.acceptAll();
          this.toast('Auto-accepted: all items are in your saved items');
        }
      }, 1500);
  }
  tick() {
    const s = this.state;
    if (s.auth !== 'app') return;
    let missed = null,
      row = s.missRow,
      mt = s.missedToday,
      msg = null;
    const orders = s.orders.map((o) => {
      const n = { ...o, t: o.t + 1 };
      if (o.status === 'new') {
        n.acceptLeft = o.acceptLeft - 1;
        if (n.acceptLeft <= 0) {
          n.status = 'declined';
          n.why = 'Missed · auto-declined, customer refunded';
          missed = o.id;
          row++;
          mt++;
        }
      }
      if (o.status === 'prep') n.prepLeft = o.prepLeft - 1;
      if (o.status === 'issue' && o.issue.phase === 'wait') {
        n.issue = { ...o.issue, left: o.issue.left - 1 };
        if (n.issue.left <= 0) {
          Object.assign(n, this.applyOutcome(n, 'noresp'));
          msg = ["Customer's choice applied", o.id + ': item removed. Prepare the rest.'];
        }
      }
      if (o.status === 'ready' && o.rider && o.rider.phase === 'coming') {
        const e = o.rider.eta - 1;
        n.rider = { ...o.rider, eta: Math.max(0, e), phase: e <= 0 ? 'arrived' : 'coming' };
        if (e === 0) msg = ['Rider has arrived', n.rider.name + ' is at the store for #' + o.id];
      }
      if (o.status === 'out') {
        n.outLeft = o.outLeft - 1;
        if (n.outLeft <= 0) {
          n.status = 'done';
          msg = ['Order delivered', '#' + o.id + ' was delivered to ' + o.name + '.'];
        }
      }
      return n;
    });
    const upd = { orders };
    if (missed) {
      upd.missedAlert = missed;
      upd.missRow = row;
      upd.missedToday = mt;
      if (s.alert === missed) upd.alert = null;
      if (row >= 3) upd.paused = true;
    }
    this.setState(upd);
    if (msg) {
      this.notify(msg[0], msg[1]);
      this.toast(msg[0]);
    }
  }
  applyOutcome(o, kind) {
    const iss = { ...o.issue, phase: 'done', outcome: kind },
      mq = Object.values(iss.miss).reduce((a, b) => a + b, 0),
      offs = iss.offers;
    const chat = [...(iss.chat || [])];
    if ((kind === 'replace' || kind === 'topup') && offs.length) {
      const ch =
        kind === 'topup'
          ? offs.reduce((a, b) => (b.p > a.p ? b : a), offs[0])
          : offs.reduce((a, b) => (b.p < a.p ? b : a), offs[0]);
      iss.chosen = ch;
      iss.chosenQ = mq;
      chat.push({
        me: false,
        text: kind === 'topup' ? ch.n + ' please. I have paid the difference.' : ch.n + ' is fine, thanks.',
      });
    } else if (kind === 'replace' || kind === 'topup') iss.outcome = 'remove';
    if (kind === 'remove') chat.push({ me: false, text: 'Please just remove it.' });
    if (kind === 'cancel') chat.push({ me: false, text: 'Please cancel the order.' });
    iss.chat = chat;
    return kind === 'cancel'
      ? { issue: iss, status: 'cancelled', why: 'Customer cancelled during item issue' }
      : { issue: iss };
  }
  outcome(id, kind) {
    const o = this.O(id);
    if (!o || o.status !== 'issue' || o.issue.phase !== 'wait') {
      this.toast('No item issue is waiting for a reply');
      return;
    }
    this.updO(id, (x) => this.applyOutcome(x, kind));
    const t = {
      replace: 'Customer picked a replacement',
      topup: 'Customer top-up paid',
      remove: 'Customer removed the item',
      noresp: "Customer's choice applied",
      cancel: 'Customer cancelled',
    }[kind];
    this.notify(t, '#' + id);
    this.toast(t);
  }
  waitingIssue() {
    return this.state.orders.find((o) => o.status === 'issue' && o.issue.phase === 'wait');
  }
  acceptAll = () => {
    const id = this.state.alert,
      o = this.O(id);
    if (!o) return;
    if (o.rx && !this.rxOk()) {
      this.toast('Verify the prescription first');
      this.openRx();
      return;
    }
    const m = this.state.prepPick + (this.state.status === 'busy' ? 15 : 0);
    this.updO(id, () => ({ status: 'prep', prep: m, prepLeft: m * 60 }));
    this.sync('acceptOrder', id, m);
    this.setState({ alert: null, missRow: 0, sel: id, view: 'detail', otab: 'prep' });
    this.toast('Accepted · customer told ' + m + ' min');
  };
  rxOk() {
    const c = this.state.rxChecks;
    return c.valid && c.name && c.date;
  }
  goMissing = () => {
    const id = this.state.alert;
    this.updO(id, () => ({
      status: 'issue',
      issue: {
        phase: 'pick',
        miss: {},
        offers: [],
        msg: 'Sorry, chicken finished. We have beef or goat meat.',
        left: 300,
        chat: [],
      },
    }));
    this.setState({ alert: null, sel: id, view: 'issue', otab: 'new' });
  };
  decline(why) {
    const id = this.state.declineFor;
    this.updO(id, () => ({ status: 'declined', why }));
    this.sync('declineOrder', id, why);
    this.setState({ alert: null, sheet: null, view: null });
    this.toast('Order declined · customer refunded');
  }
  openRx = () => this.setState({ view: 'rx', sel: this.state.alert || this.state.sel });
  closeView = () => this.setState({ view: null });
  jump(k) {
    const s = this.state;
    if (['new', 'rx', 'reset', 'pending'].includes(k)) this.demoSession = true;
    if (k === 'new') {
      this.setState({ auth: 'app', view: null });
      this.later(() => this.newOrder(), 50);
      return;
    }
    if (k === 'rx') {
      this.setState({ auth: 'app', view: null });
      this.later(() => this.newOrder('rx'), 50);
      return;
    }
    if (k === 'reset') {
      this.timers.forEach(clearTimeout);
      this.setState({ ...this.init(), auth: 'app', demoOpen: true });
      return;
    }
    if (k === 'login') {
      this.signOut({ demoOpen: true });
      return;
    }
    if (k === 'pending') {
      this.setState({ auth: 'pending', demoOpen: true, application: this.ws.demo.pendingApplication });
      return;
    }
    const w = this.waitingIssue();
    if (['replace', 'topup', 'noresp', 'cancel'].includes(k)) {
      if (w) this.outcome(w.id, k);
      else this.toast('Start an item issue first: New order → Something’s missing → Send');
      return;
    }
    const ready = s.orders.find((o) => o.status === 'ready'),
      prep = s.orders.find((o) => o.status === 'prep');
    if (k === 'arrived') {
      if (!ready) {
        this.toast('No order is waiting for a rider');
        return;
      }
      this.updO(ready.id, (o) => ({ rider: { ...o.rider, eta: 0, phase: 'arrived' } }));
      this.notify('Rider has arrived', ready.rider.name + ' is at the store for #' + ready.id);
      this.toast('Rider has arrived');
      return;
    }
    if (k === 'late') {
      if (!ready) {
        this.toast('No order is waiting for a rider');
        return;
      }
      this.riderLate(ready.id);
      return;
    }
    if (k === 'cancelled') {
      if (!prep) {
        this.toast('No order is being prepared');
        return;
      }
      this.updO(prep.id, () => ({ status: 'cancelled', why: 'Cancelled by wheez' }));
      this.setState({ sheet: 'cancelled', sheetData: prep.id });
      this.notify('Order cancelled by wheez', '#' + prep.id + ': stop preparing.');
      return;
    }
    if (k === 'payout') {
      const amt = s.balance;
      this.setState((st) => ({
        payouts: [
          { id: 'NP-PO-' + (3400 + st.payouts.length), date: 'Just now', amt, status: 'Sent' },
          ...st.payouts,
        ],
        balance: 0,
        payoutFailed: false,
      }));
      this.notify('Payout sent', this.fmt(amt) + ' sent via Nova Pay');
      this.toast('Payout sent · ' + this.fmt(amt));
      return;
    }
    if (k === 'paused') {
      this.setState({ paused: true, missRow: 3 });
      this.notify('Store auto-paused', 'You missed 3 orders in a row. Reopen when you are ready.');
      return;
    }
    if (k === 'offline') {
      this.setState((st) => ({ offline: !st.offline }));
      return;
    }
    if (k === 'doc') {
      this.setState({ docExpired: true });
      this.notify('Store paused', 'Your food handler permit has expired. Upload the renewal to reopen.');
      return;
    }
    if (k === 'payfail') {
      this.setState((st) => ({
        payoutFailed: true,
        payouts: [
          { id: 'NP-PO-' + (3400 + st.payouts.length), date: 'Just now', amt: st.balance, status: 'Failed' },
          ...st.payouts,
        ],
      }));
      this.notify('Payout failed', 'Fix your bank details to receive ' + this.fmt(s.balance));
      return;
    }
    if (k === 'rain') {
      this.setState({ rainBanner: true });
      return;
    }
    if (k === 'lowrate') {
      this.setState({ missedToday: 2, view: 'perf' });
      return;
    }
  }
  riderLate(id) {
    const rep = this.ws.demo.riders.replacement;
    this.updO(id, (o) => ({ rider: this.rider({ ...rep, eta: 200 }) }));
    this.notify('Rider replaced', 'The first rider was late. ' + rep.name + ' is on the way for #' + id);
    this.toast('wheez found another rider');
  }
  renderVals() {
    this.ensureClock();
    return this.vals();
  }
  grp(o) {
    return o.status === 'issue'
      ? 'new'
      : ['done', 'declined', 'cancelled'].includes(o.status)
        ? 'done'
        : o.status;
  }
  chipOf(o) {
    return {
      new: ['Needs action', '#FFE7B3', '#7A4B00'],
      issue: ['Item issue', '#FFE7B3', '#7A4B00'],
      prep: ['Preparing', '#FFF1EB', '#B5461C'],
      ready: ['Ready', '#E6F3EB', '#1F7A45'],
      out: ['With rider', '#E3EEFA', '#24589A'],
      done: ['Completed', '#E6F3EB', '#1F7A45'],
      declined: ['Declined', '#FDE3D8', '#B5321C'],
      cancelled: ['Cancelled', '#FDE3D8', '#B5321C'],
    }[o.status];
  }
  openOrder(o) {
    if (o.status === 'new') this.setState({ alert: o.id });
    else this.setState({ sel: o.id, view: o.status === 'issue' ? 'issue' : 'detail' });
  }
  reopenStore = () => {
    this.setState({ paused: false, missRow: 0, missedAlert: null, status: 'open' });
    this.sync('setStoreStatus', 'open');
    this.toast('Store is open again');
  };
  onPhone = (e) => this.setState({ phone: e.target.value.replace(/\D/g, '').slice(0, 11) });
  sendCode = async () => {
    const { phone, sending } = this.state;
    if (phone.length < 10) {
      this.toast('Enter your phone number');
      return;
    }
    if (sending) return;
    this.setState({ sending: true });
    try {
      await vendorApi.requestOtp(phone);
      this.setState({ auth: 'otp', code: '', sending: false });
      this.toast('Code sent');
    } catch (e) {
      this.setState({ sending: false });
      this.toast(e?.message || 'Could not send the code. Try again.');
    }
  };
  resendCode = async () => {
    try {
      await vendorApi.requestOtp(this.state.phone);
      this.toast('New code sent');
    } catch (e) {
      this.toast(e?.message || 'Could not send the code. Try again.');
    }
  };
  onCode = (e) => {
    if (this.state.verifying) return;
    const v = e.target.value.replace(/\D/g, '').slice(0, 6);
    this.setState({ code: v });
    if (v.length === 6) this.verifyCode(v);
  };
  async verifyCode(code) {
    const phone = this.state.phone;
    this.setState({ verifying: true });
    let r;
    try {
      r = await vendorApi.verifyOtp(phone, code);
    } catch (e) {
      this.setState({ verifying: false, code: '' });
      this.toast(e?.message || 'That code is not correct. Try again.');
      return;
    }
    if (this.state.auth !== 'otp') return; // changed number while verifying
    const base = { token: r.token, expiresAt: r.expiresAt, phone, application: r.application };
    if (r.application?.status === 'pending') {
      vendorSession.set(base);
      this.setState({ verifying: false, auth: 'pending', application: r.application });
      return;
    }
    // Store-level token: lets us pick who is working. Staff is chosen next.
    vendorSession.set({ ...base, store: r.store });
    if (r.workspace) this.loadWorkspace(r.workspace);
    this.setState({ verifying: false, auth: 'staff', staffOptions: r.staff || null });
  }
  async pickStaff(sf) {
    if (this.state.picking) return;
    if (!vendorSession.get()) {
      // Demo jump into the picker without signing in.
      this.setState({ staff: sf.name, auth: 'app' });
      this.scheduleDemoOrder();
      return;
    }
    this.setState({ picking: true });
    try {
      const r = await vendorApi.selectStaff(sf.id);
      vendorSession.set({ ...vendorSession.get(), token: r.token, expiresAt: r.expiresAt, user: r.user });
    } catch (e) {
      this.setState({ picking: false });
      this.toast(e?.message || 'Could not sign in. Try again.');
      return;
    }
    this.setState({ staff: sf.name, auth: 'app', picking: false });
    this.scheduleDemoOrder();
  }
  v1() {
    const s = this.state,
      O = '#F2622E',
      st = s.status;
    const rate = Math.round(Math.max(60, 97 - s.missedToday * 7.5));
    const app = s.application || this.ws.demo.pendingApplication,
      pendSteps = app?.steps || [],
      cur = app?.currentStep ?? 1;
    const banners = [];
    if (s.offline)
      banners.push({
        text: "You're offline. New orders will still come by WhatsApp.",
        bg: '#1E1E1E',
        fg: '#fff',
      });
    if (s.paused)
      banners.push({
        text: 'Store auto-paused after 3 missed orders in a row.',
        bg: '#FDE3D8',
        fg: '#8E2A17',
        cta: 'Reopen',
        act: this.reopenStore,
      });
    if (s.docExpired)
      banners.push({
        text: 'Store paused: your food handler permit has expired.',
        bg: '#FDE3D8',
        fg: '#8E2A17',
        cta: 'Upload',
        act: () => {
          this.setState({ docExpired: false });
          this.sync('uploadDocument', 'Food handler permit');
          this.toast('Renewal uploaded · store reopened');
        },
      });
    if (s.payoutFailed)
      banners.push({
        text: 'Your last payout failed. Fix your bank details.',
        bg: '#FFE7B3',
        fg: '#5C3A00',
        cta: 'Fix',
        act: () => this.setState({ sheet: 'bank', bankStep: 1, bankAcct: '', bankCode: '' }),
      });
    if (s.rainBanner)
      banners.push({
        text: 'wheez is seeing rider delays in Lekki due to rain. Prep times extended.',
        bg: '#E3EEFA',
        fg: '#1F4A7A',
        close: () => this.setState({ rainBanner: false }),
      });
    const sysBanners = banners.map((b) => ({ ...b, hasCta: !!b.cta, hasClose: !!b.close }));
    const doneRecv = s.orders.filter((o) => o.status === 'done').reduce((a, o) => a + this.recv(o), 0);
    const tabs = [
      ['new', 'New'],
      ['prep', 'Preparing'],
      ['ready', 'Ready'],
      ['out', 'Out for delivery'],
      ['done', 'Completed'],
    ];
    const otabs = tabs.map(([k, l]) => {
      const n = s.orders.filter((o) => this.grp(o) === k).length,
        sel = s.otab === k,
        warn = k === 'new' && n > 0;
      return {
        label: l,
        count: n,
        bg: sel ? '#1E1E1E' : '#F3F1EE',
        fg: sel ? '#fff' : '#1E1E1E',
        cbg: warn ? '#F0A43A' : sel ? 'rgba(255,255,255,.2)' : '#E6E3DF',
        cfg: warn ? '#fff' : sel ? '#fff' : '#5C5955',
        pick: () => this.setState({ otab: k }),
      };
    });
    const orderCards = s.orders
      .filter((o) => this.grp(o) === s.otab)
      .map((o) => {
        const c = this.chipOf(o),
          mins = Math.floor(o.t / 60);
        let timer = '',
          tc = '#1E1E1E';
        if (o.status === 'new') {
          timer = 'Accept · ' + this.mmss(o.acceptLeft);
          tc = o.acceptLeft < 60 ? '#D9452B' : '#B06A00';
        } else if (o.status === 'issue') {
          timer =
            o.issue.phase === 'wait'
              ? 'Customer · ' + this.mmss(o.issue.left)
              : o.issue.phase === 'done'
                ? 'Reply in'
                : 'Fix items';
          tc = '#B06A00';
        } else if (o.status === 'prep') {
          timer = o.prepLeft < 0 ? 'Late ' + this.mmss(-o.prepLeft) : 'Ready in ' + this.mmss(o.prepLeft);
          tc = o.prepLeft < 0 ? '#D9452B' : o.prepLeft < 180 ? '#B06A00' : '#1E1E1E';
        } else if (o.status === 'ready') {
          timer = o.rider.phase === 'coming' ? 'Rider in ' + this.mmss(o.rider.eta) : 'Rider is here';
          tc = o.rider.phase === 'coming' ? '#24589A' : '#1F7A45';
        } else if (o.status === 'out') {
          timer = 'With ' + o.rider.name;
          tc = '#24589A';
        } else timer = o.why ? o.why.split(' · ')[0] : 'Done';
        return {
          short: o.id.replace('WZ-', ''),
          id: o.id,
          chip: c[0],
          chipBg: c[1],
          chipFg: c[2],
          bd: o.status === 'new' || o.status === 'issue' ? '#F0A43A' : '#EEEBE7',
          ago: mins < 1 ? 'Just now' : mins + ' min ago',
          count: o.items.reduce((a, i) => a + i.q, 0) + ' items',
          name: o.name,
          recv: this.fmt(this.recv(o)),
          timer,
          timerColor: tc,
          rx: !!o.rx,
          open: () => this.openOrder(o),
        };
      });
    const a = this.O(s.alert),
      al = a
        ? {
            id: a.id,
            name: a.name,
            count: a.items.reduce((x, i) => x + i.q, 0) + ' items',
            timer: this.mmss(a.acceptLeft),
            offset: (339.3 * (1 - a.acceptLeft / 165)).toFixed(1),
            ringColor: a.acceptLeft < 60 ? '#D9452B' : '#2F9E5B',
            recv: this.fmt(this.recv(a)),
            rx: !!a.rx,
            items: a.items.map((i) => ({
              q: i.q,
              n: i.n,
              add: i.add,
              note: i.note,
              hasAdd: !!i.add,
              hasNote: !!i.note,
              rx: i.rx,
            })),
          }
        : null;
    const m = this.O(s.missedAlert);
    return {
      authLogin: s.auth === 'login',
      authOtp: s.auth === 'otp',
      authStaff: s.auth === 'staff',
      authPending: s.auth === 'pending',
      inApp: s.auth === 'app',
      phone: s.phone,
      onPhone: this.onPhone,
      sendCode: this.sendCode,
      phoneBd: s.phone.length >= 10 ? '#2F9E5B' : '#E6E3DF',
      sendBg: s.phone.length >= 10 ? O : '#F5B8A0',
      phoneFmt: s.phone.replace(/^0/, ''),
      code: s.code,
      onCode: this.onCode,
      codeBoxes: [0, 1, 2, 3, 4, 5].map((i) => ({
        ch: s.code[i] || '',
        bd: s.code.length === 6 ? '#2F9E5B' : i === s.code.length ? O : 'transparent',
      })),
      resend: this.resendCode,
      changePhone: () => this.setState({ auth: 'login', verifying: false }),
      staffPick: (s.staffOptions || this.ws.staff).map((sf) => ({
        name: sf.name,
        role: sf.role + ' · ' + sf.scope,
        initials: sf.name
          .split(' ')
          .map((x) => x[0])
          .join(''),
        pick: () => this.pickStaff(sf),
      })),
      pendSteps: pendSteps.map((p, i) => ({
        label: p.label,
        sub: p.sub,
        dotBg: i < cur ? '#2F9E5B' : i === cur ? '#F0A43A' : '#fff',
        dotBd: i <= cur ? 'transparent' : '#D6D2CD',
        fg: i <= cur ? '#1E1E1E' : '#A8A4A0',
        w: i === cur ? 700 : 500,
        line: i < cur ? '#2F9E5B' : '#E6E3DF',
        hasLine: i < pendSteps.length - 1,
      })),
      pendCall: () => this.toast('Calling wheez onboarding…'),
      pendLogout: () => this.signOut(),
      homeStore: {
        name: this.ws.store.name,
        initials: this.ws.store.initials,
        address: this.ws.store.address,
        branch: s.branch,
      },
      storeName: s.pharm ? this.ws.pharmacy.name : this.ws.store.name,
      branch: s.pharm ? this.ws.pharmacy.branch : s.branch,
      staffName: s.staff,
      openBranch: () => this.setState({ sheet: 'branch' }),
      openInbox: () => this.setState({ view: 'inbox', unread: 0 }),
      hasUnread: s.unread > 0,
      unread: s.unread,
      statusSegs: [
        ['open', 'Open', '#2F9E5B'],
        ['busy', 'Busy', '#F0A43A'],
        ['closed', 'Closed', '#D9452B'],
      ].map(([k, l, d]) => {
        const sel = st === k;
        return {
          label: l,
          dot: d,
          bg: sel ? '#fff' : 'transparent',
          fg: sel ? '#1E1E1E' : '#8A8784',
          sh: sel ? '0 2px 8px rgba(0,0,0,.08)' : 'none',
          pick: () =>
            k === 'closed'
              ? this.setState({ sheet: 'closed' })
              : (this.setState({ status: k }),
                this.sync('setStoreStatus', k),
                this.toast(k === 'busy' ? 'Busy: +15 min prep, customers see High demand' : 'Store is open')),
        };
      }),
      statusNote:
        st === 'busy'
          ? '+15 min on prep times · customers see "High demand"'
          : st === 'closed'
            ? 'Closed · reopens ' + s.reopen
            : '',
      hasStatusNote: st !== 'open',
      sysBanners,
      today: [
        { v: String(this.ws.today.ordersBase + s.next - this.ws.nextOrderNo), l: 'Orders today' },
        { v: this.fmt(this.ws.today.earnedBase + doneRecv), l: 'Earned today' },
        { v: rate + '%', l: 'Acceptance' },
        { v: this.ws.today.avgPrep, l: 'Avg prep' },
      ],
      otabs,
      orderCards,
      listEmpty: orderCards.length === 0,
      emptyText: {
        new: 'No new orders. Keep the app open, we will ring when one arrives.',
        prep: 'Nothing being prepared.',
        ready: 'No orders waiting for a rider.',
        out: 'No orders on the road.',
        done: 'No completed orders yet today.',
      }[s.otab],
      hasAlert: !!al,
      al: al || { items: [] },
      prepChips: [10, 15, 20, 30, 45].map((n) => ({
        label: n + ' min',
        bg: s.prepPick === n ? '#1E1E1E' : '#fff',
        fg: s.prepPick === n ? '#fff' : '#1E1E1E',
        bd: s.prepPick === n ? '#1E1E1E' : '#E6E3DF',
        pick: () => this.setState({ prepPick: n }),
      })),
      busy: st === 'busy',
      openBreakdown: () => this.setState({ sheet: 'breakdown', sheetData: s.alert || s.sel }),
      acceptAll: this.acceptAll,
      goMissing: this.goMissing,
      askDecline: () => this.setState({ sheet: 'decline', declineFor: s.alert }),
      openRx: this.openRx,
      laterAlert: () => this.setState({ alert: null }),
      hasMissed: !!m,
      mi: m ? { id: m.id } : {},
      missedToday: s.missedToday,
      missedPlural: s.missedToday === 1 ? 'order' : 'orders',
      paused: s.paused,
      reopenStore: this.reopenStore,
      closeMissed: () => this.setState({ missedAlert: null }),
      showNav: s.auth === 'app' && !s.view,
      navItems: [
        ['orders', 'Orders', 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6'],
        ['items', 'Items', 'M4 6h16M4 12h16M4 18h10'],
        ['earnings', 'Earnings', 'M3 7h18v12H3zM3 11h18M7 15h3'],
        ['more', 'More', 'M5 12h.01M12 12h.01M19 12h.01'],
      ].map(([k, l, d]) => ({
        label: l,
        d,
        color: s.tab === k ? '#1E1E1E' : '#B5B2AE',
        w: s.tab === k ? 700 : 500,
        badge: k === 'orders' && s.orders.some((o) => o.status === 'new'),
        pick: () => this.setState({ tab: k, view: null }),
      })),
      tabOrders: s.auth === 'app' && !s.view && s.tab === 'orders',
      tabItems: s.auth === 'app' && !s.view && s.tab === 'items',
      tabEarn: s.auth === 'app' && !s.view && s.tab === 'earnings',
      tabMore: s.auth === 'app' && !s.view && s.tab === 'more',
      hasToast: !!s.toast,
      toastText: s.toast || '',
      closeView: this.closeView,
      demoTools: config.demoTools,
      demoOpen: s.demoOpen,
      toggleDemo: () => this.setState((x) => ({ demoOpen: !x.demoOpen })),
    };
  }
  setIss(id, f) {
    this.updO(id, (o) => ({ issue: { ...o.issue, ...f(o.issue, o) } }));
  }
  v2() {
    const s = this.state,
      O = '#F2622E',
      o = this.O(s.sel),
      G = '#2F9E5B';
    let is = {},
      d = {},
      rx = {};
    if (o && o.issue) {
      const iss = o.issue,
        id = o.id,
        ph = iss.phase,
        anyMiss = Object.values(iss.miss).some(Boolean);
      const pool = [...(this.SAVED[1]?.[1] || []), ...(this.SAVED[3]?.[1] || []), ...s.custom];
      const outc =
        {
          replace: [
            'Updated order confirmed. Start preparing.',
            'The customer picked a replacement.',
            '#E6F3EB',
            '#1F5E38',
          ],
          topup: [
            'Updated order confirmed. Start preparing.',
            'The customer picked a replacement and paid the top-up.',
            '#E6F3EB',
            '#1F5E38',
          ],
          remove: [
            'Item removed. Prepare the rest.',
            'The customer removed the missing item.',
            '#E6F3EB',
            '#1F5E38',
          ],
          noresp: [
            "Customer's choice applied: item removed.",
            'No reply in 5 minutes. Prepare the rest.',
            '#FFE7B3',
            '#5C3A00',
          ],
          cancel: [
            "Customer cancelled this order. Don't prepare.",
            'Nothing to do. The customer has been refunded.',
            '#FDE3D8',
            '#8E2A17',
          ],
        }[iss.outcome] || [];
      is = {
        id,
        pick: ph === 'pick',
        offer: ph === 'offer',
        wait: ph === 'wait',
        done: ph === 'done',
        stepText: { pick: 'Step 1 of 3', offer: 'Step 2 of 3', wait: 'Step 3 of 3', done: '' }[ph],
        rows: o.items.map((it, i) => {
          const m = iss.miss[i] || 0;
          return {
            n: it.n,
            q: it.q,
            add: it.add,
            multi: it.q > 1 && m > 0,
            missText: m + ' of ' + it.q + ' missing',
            on: m > 0,
            bd: m > 0 ? '#F0A43A' : '#EEEBE7',
            boxBg: m > 0 ? '#F0A43A' : '#fff',
            boxBd: m > 0 ? '#F0A43A' : '#D6D2CD',
            toggle: () => this.setIss(id, (x) => ({ miss: { ...x.miss, [i]: x.miss[i] ? 0 : it.q } })),
            inc: () =>
              this.setIss(id, (x) => ({ miss: { ...x.miss, [i]: Math.min(it.q, (x.miss[i] || 0) + 1) } })),
            dec: () =>
              this.setIss(id, (x) => ({ miss: { ...x.miss, [i]: Math.max(1, (x.miss[i] || 0) - 1) } })),
          };
        }),
        nextBg: anyMiss ? O : '#F5B8A0',
        next: () =>
          anyMiss ? this.setIss(id, () => ({ phase: 'offer' })) : this.toast('Tick what is unavailable'),
        quick: pool.map(([n, p]) => {
          const on = iss.offers.some((f) => f.n === n);
          return {
            label: n,
            wp: this.fmt(this.wp(p)),
            bg: on ? '#FFF1EB' : '#fff',
            bd: on ? O : '#E6E3DF',
            toggle: () =>
              this.setIss(id, (x) => ({
                offers: on ? x.offers.filter((f) => f.n !== n) : [...x.offers, { n, p: this.wp(p), base: p }],
              })),
          };
        }),
        offers: iss.offers.map((f) => ({
          n: f.n,
          wp: this.fmt(f.p),
          remove: () => this.setIss(id, (x) => ({ offers: x.offers.filter((y) => y.n !== f.n) })),
        })),
        hasOffers: iss.offers.length > 0,
        offName: s.offName,
        offPrice: s.offPrice,
        onOffName: (e) => this.setState({ offName: e.target.value }),
        onOffPrice: (e) => this.setState({ offPrice: e.target.value.replace(/\D/g, '').slice(0, 6) }),
        hasPreview: Number(s.offPrice) > 0,
        preview: 'wheez price ' + this.fmt(this.wp(Number(s.offPrice) || 0)) + ' (−' + this.RULE + '%)',
        addOffer: () => {
          const n = s.offName.trim(),
            p = Number(s.offPrice);
          if (!n || !p) {
            this.toast('Add a name and price');
            return;
          }
          this.setIss(id, (x) => ({ offers: [...x.offers, { n, p: this.wp(p), base: p }] }));
          this.setState((st) => ({ offName: '', offPrice: '', custom: [...st.custom, [n, p]] }));
        },
        msg: iss.msg,
        onMsg: (e) => this.setIss(id, () => ({ msg: e.target.value })),
        sendBg: iss.offers.length ? O : '#F5B8A0',
        send: () => {
          if (!iss.offers.length) {
            this.toast('Offer at least one replacement, or the customer can remove the item');
          }
          this.setIss(id, (x) => ({
            phase: 'wait',
            left: 300,
            chat: [
              { me: true, text: x.msg },
              {
                sys: true,
                text:
                  'Offered: ' + (x.offers.map((f) => f.n + ' ' + this.fmt(f.p)).join(' · ') || 'remove item'),
              },
            ],
          }));
          this.sync('reportItemIssue', id, { missing: iss.miss, offers: iss.offers, message: iss.msg });
          this.toast('Sent to customer');
          if (config.useMocks)
            this.later(() => {
              const w = this.O(id);
              if (w && w.status === 'issue' && w.issue.phase === 'wait' && w.issue.left > 0)
                this.outcome(id, 'replace');
            }, 14000);
        },
        timer: this.mmss(iss.left || 0),
        timerBg: (iss.left || 0) < 60 ? '#FDE3D8' : '#FFE7B3',
        chat: (iss.chat || []).map((m) => ({
          text: m.text,
          justify: m.sys ? 'center' : m.me ? 'flex-end' : 'flex-start',
          bg: m.sys ? '#F3F1EE' : m.me ? '#1E1E1E' : '#fff',
          fg: m.sys ? '#5C5955' : m.me ? '#fff' : '#1E1E1E',
          bd: m.me ? '#1E1E1E' : '#EEEBE7',
          radius: m.sys ? '10px' : m.me ? '18px 18px 6px 18px' : '18px 18px 18px 6px',
          size: m.sys ? '12.5px' : '15px',
        })),
        chatText: s.chatText,
        onChat: (e) => this.setState({ chatText: e.target.value }),
        sendChat: () => {
          const t = s.chatText.trim();
          if (!t) return;
          this.setIss(id, (x) => ({ chat: [...x.chat, { me: true, text: t }] }));
          this.setState({ chatText: '' });
        },
        oTitle: outc[0],
        oSub: outc[1],
        oBg: outc[2],
        oFg: outc[3],
        cancelled: iss.outcome === 'cancel',
        notCancelled: iss.outcome !== 'cancel',
        doneRows: this.effItems(o).map((r) => ({
          q: r.q,
          n: r.n,
          price: this.fmt(r.p * r.q),
          strike: r.removed ? 'line-through' : 'none',
          bg: r.added ? '#E6F3EB' : r.removed ? '#FDE3D8' : 'transparent',
          tag: r.added ? 'New' : r.removed ? 'Removed' : '',
          hasTag: !!(r.added || r.removed),
          tagFg: r.added ? '#1F7A45' : '#B5321C',
        })),
        doneRecv: this.fmt(this.recv(o)),
        startPrep: () => {
          const m = s.defPrep + (s.status === 'busy' ? 15 : 0);
          this.updO(id, () => ({ status: 'prep', prep: m, prepLeft: m * 60 }));
          this.sync('startPreparing', id, m);
          this.setState({ view: 'detail', otab: 'prep' });
          this.toast('Start preparing · ' + m + ' min');
        },
        backOrders: () => this.setState({ view: null, otab: 'done' }),
      };
    }
    if (o) {
      const id = o.id,
        rows = this.effItems(o),
        live = rows.filter((r) => !r.removed),
        allPacked = live.every((r, i) => o.packed[r.n + r.q]);
      const ck = [
        ['packed', 'All items packed'],
        ['seal', 'Sealed with wheez seal sticker'],
        ['drinks', 'Drinks upright and secure'],
      ];
      const okReady = allPacked && ck.every(([k]) => o.checks[k]),
        r = o.rider,
        eta = r ? r.eta : 0,
        chp = this.chipOf(o),
        g = this.gross(o);
      d = {
        id,
        chip: chp[0],
        chipBg: chp[1],
        chipFg: chp[2],
        name: o.name,
        isNew: o.status === 'new',
        isIssue: o.status === 'issue',
        isPrep: o.status === 'prep',
        isReady: o.status === 'ready',
        isOut: o.status === 'out',
        isClosed: ['done', 'declined', 'cancelled'].includes(o.status),
        rows: rows.map((rw) => {
          const k = rw.n + rw.q,
            pk = !!o.packed[k];
          return {
            q: rw.q,
            n: rw.n,
            add: rw.add,
            note: rw.note,
            hasAdd: !!rw.add,
            hasNote: !!rw.note,
            strike: rw.removed ? 'line-through' : 'none',
            op: rw.removed ? 0.45 : 1,
            boxBg: pk ? G : '#fff',
            boxBd: pk ? G : '#D6D2CD',
            bg: rw.added ? '#E6F3EB' : '#fff',
            toggle: () =>
              rw.removed ? null : this.updO(id, (x) => ({ packed: { ...x.packed, [k]: !x.packed[k] } })),
          };
        }),
        timerLabel: o.prepLeft < 0 ? 'Late by' : 'Ready in',
        timer: this.mmss(Math.abs(o.prepLeft)),
        timerBg: o.prepLeft < 0 ? '#FDE3D8' : o.prepLeft < 180 ? '#FFE7B3' : '#F7F6F3',
        timerFg: o.prepLeft < 0 ? '#B5321C' : o.prepLeft < 180 ? '#7A4B00' : '#1E1E1E',
        add5: () => {
          this.updO(id, (x) => ({ prepLeft: x.prepLeft + 300 }));
          this.sync('extendPrep', id, 5);
          this.toast('+5 min · customer informed');
        },
        add10: () => {
          this.updO(id, (x) => ({ prepLeft: x.prepLeft + 600 }));
          this.sync('extendPrep', id, 10);
          this.toast('+10 min · customer informed');
        },
        hasAllergy: !!o.allergy,
        allergy: o.allergy || '',
        checks: ck.map(([k, l]) => ({
          label: l,
          boxBg: o.checks[k] ? G : '#fff',
          boxBd: o.checks[k] ? G : '#D6D2CD',
          toggle: () => this.updO(id, (x) => ({ checks: { ...x.checks, [k]: !x.checks[k] } })),
        })),
        photo: o.photo,
        noPhoto: !o.photo,
        addPhoto: () => {
          this.updO(id, () => ({ photo: true }));
          this.sync('saveOrderPhoto', id);
          this.toast('Photo saved for this order');
        },
        readyBg: okReady ? G : '#A9D6BB',
        readyHint: okReady ? '' : 'Tick every item and the packing checklist first.',
        hasReadyHint: !okReady,
        ready: () => {
          if (!okReady) {
            this.toast('Finish the checklist first');
            return;
          }
          this.updO(id, () => ({ status: 'ready', rider: this.rider() }));
          this.sync('markReady', id, o.checks);
          this.setState({ otab: 'ready' });
          this.toast('Ready · rider booked');
        },
        rName: r ? r.name : '',
        rInit: r
          ? r.name
              .split(' ')
              .map((x) => x[0])
              .join('')
          : '',
        rPlate: r ? r.plate : '',
        rVehicle: r ? r.vehicle : '',
        eta: this.mmss(eta),
        coming: !!r && r.phase === 'coming',
        arrived: !!r && r.phase === 'arrived',
        verified: !!r && r.phase === 'verified',
        dotLeft: Math.round(8 + 76 * Math.max(0, Math.min(1, 1 - eta / 150))) + '%',
        verify: () => {
          this.updO(id, (x) => ({ rider: { ...x.rider, phase: 'verified' } }));
          this.sync('verifyRider', id);
          this.toast('Order #' + id + ' verified');
        },
        handover: () => {
          this.updO(id, () => ({ status: 'out', outLeft: 60 }));
          this.sync('handOver', id);
          this.setState({ otab: 'out' });
          this.toast('Handed over to ' + r.name);
        },
        late: () => {
          this.sync('reportRider', id, 'late');
          this.riderLate(id);
        },
        wrong: () => {
          this.sync('reportRider', id, 'wrong_rider');
          this.toast('Reported. wheez support will call you now.');
        },
        why: o.why || (o.status === 'done' ? 'Delivered to ' + o.name : ''),
        gross: this.fmt(g),
        comm: '−' + this.fmt(this.comm(g)),
        recv: this.fmt(g - this.comm(g)),
        openAlert: () => this.setState({ alert: id, view: null }),
        openIssue: () => this.setState({ view: 'issue' }),
        breakdown: () => this.setState({ sheet: 'breakdown', sheetData: id }),
      };
    }
    if (o && o.rx) {
      const c = s.rxChecks,
        ok = c.valid && c.name && c.date;
      rx = {
        id: o.id,
        zoom: s.rxZoom ? 'scale(1.7)' : 'scale(1)',
        zoomLabel: s.rxZoom ? 'Zoom out' : 'Zoom in',
        toggleZoom: () => this.setState((x) => ({ rxZoom: !x.rxZoom })),
        checks: [
          ['valid', 'Prescription is valid and signed'],
          ['name', 'Matches patient name (Adaeze Okafor)'],
          ['date', 'Within date (issued 15 Oct 2026)'],
        ].map(([k, l]) => ({
          label: l,
          boxBg: c[k] ? G : '#fff',
          boxBd: c[k] ? G : '#D6D2CD',
          toggle: () => this.setState((x) => ({ rxChecks: { ...x.rxChecks, [k]: !x.rxChecks[k] } })),
        })),
        okBg: ok ? G : '#A9D6BB',
        accept: () => {
          if (!ok) {
            this.toast('Tick all three checks');
            return;
          }
          this.sync('acceptPrescription', o.id, c);
          this.setState({ alert: o.id, view: null }, () => this.acceptAll());
        },
        reject: () => this.setState({ sheet: 'rejectRx', declineFor: o.id }),
      };
    }
    const hr = s.histRange,
      hs = s.histStatus;
    const live = s.orders
      .filter((x) => ['done', 'declined', 'cancelled'].includes(x.status))
      .map((x) => ({
        id: x.id,
        name: x.name,
        date: 'Today',
        items: x.items.map((i) => i.n + ' ×' + i.q).join(', '),
        gross: this.gross(x),
        status: { done: 'Completed', declined: 'Declined', cancelled: 'Cancelled' }[x.status],
        why: x.why,
        rating: x.rating,
        age: 0,
      }));
    const hist = [...live, ...this.HIST]
      .filter(
        (h) =>
          (hr === 'Today' ? h.age === 0 : hr === 'Week' ? h.age < 7 : true) &&
          (hs === 'All' || h.status === hs),
      )
      .map((h) => {
        const paid = h.status === 'Completed' || h.status === 'Refunded',
          cm = paid ? this.comm(h.gross) : 0,
          open = s.histOpen === h.id,
          c = {
            Completed: ['#E6F3EB', '#1F7A45'],
            Refunded: ['#FFE7B3', '#7A4B00'],
            Declined: ['#FDE3D8', '#B5321C'],
            Cancelled: ['#FDE3D8', '#B5321C'],
          }[h.status];
        return {
          id: h.id,
          name: h.name,
          date: h.date,
          items: h.items,
          status: h.status,
          chipBg: c[0],
          chipFg: c[1],
          total: this.fmt(h.gross),
          comm: '−' + this.fmt(cm),
          earn: this.fmt(paid ? h.gross - cm - (h.refund || 0) : 0),
          open,
          toggle: () => this.setState({ histOpen: open ? null : h.id }),
          hasRefund: !!h.refund,
          refund: '−' + this.fmt(h.refund || 0),
          refundWhy: 'This refund was charged to you because: ' + (h.why || ''),
          hasWhy: !!h.why && !h.refund,
          why: h.why || '',
          hasRating: !!h.rating,
          rating: '★'.repeat(h.rating || 0),
          disputed: !!s.disputed[h.id],
          canDispute: !!h.refund && !s.disputed[h.id],
          dispute: () => this.setState({ sheet: 'dispute', sheetData: h.id, dPhotos: 0 }),
        };
      });
    return {
      is,
      d,
      rx,
      vIssue: s.auth === 'app' && s.view === 'issue',
      vDetail: s.auth === 'app' && s.view === 'detail',
      vRx: s.auth === 'app' && s.view === 'rx',
      vHist: s.auth === 'app' && s.view === 'history',
      histRanges: ['Today', 'Week', 'Month'].map((k) => ({
        label: k,
        bg: hr === k ? '#fff' : 'transparent',
        fg: hr === k ? '#1E1E1E' : '#8A8784',
        sh: hr === k ? '0 2px 6px rgba(0,0,0,.08)' : 'none',
        pick: () => this.setState({ histRange: k }),
      })),
      histStatuses: ['All', 'Completed', 'Declined', 'Cancelled', 'Refunded'].map((k) => ({
        label: k,
        bg: hs === k ? '#1E1E1E' : '#F3F1EE',
        fg: hs === k ? '#fff' : '#1E1E1E',
        pick: () => this.setState({ histStatus: k }),
      })),
      hist,
      histEmpty: hist.length === 0,
    };
  }
  tg(on) {
    return { trackBg: on ? '#2F9E5B' : '#E1DED9', knob: on ? '23px' : '3px' };
  }
  seg(sel) {
    return {
      bg: sel ? '#fff' : 'transparent',
      fg: sel ? '#1E1E1E' : '#8A8784',
      sh: sel ? '0 2px 6px rgba(0,0,0,.08)' : 'none',
    };
  }
  v3() {
    const s = this.state,
      O = '#F2622E',
      q = s.search.trim().toLowerCase(),
      V = (k) => s.auth === 'app' && s.view === k;
    const cc = s.customCats || [],
      base = this.SAVED.map(([g, l]) => [g, [...l, ...s.custom.filter((c) => c[2] === g)]]);
    const extraG = cc.map((g) => [g, s.custom.filter((c) => c[2] === g)]),
      loose = s.custom.filter((c) => !c[2] || (!this.SAVED.some(([g]) => g === c[2]) && !cc.includes(c[2])));
    const groups = [
      ...base,
      ...extraG.filter(([, l]) => l.length || !q),
      ...(loose.length ? [['Added by you', loose]] : []),
    ]
      .map(([g, list]) => ({
        name: g,
        items: list
          .filter(([n]) => !q || n.toLowerCase().includes(q))
          .map(([n, p]) => {
            const on = s.avail[n] !== false;
            return {
              n,
              price: this.fmt(p),
              wp: this.fmt(this.wp(p)),
              status: on ? 'Available' : 'Sold out today',
              sfg: on ? '#1F7A45' : '#B5321C',
              ...this.tg(on),
              toggle: () => {
                this.setState((st) => ({ avail: { ...st.avail, [n]: !on } }));
                this.sync('setItemAvailability', n, !on);
                this.toast(n + (on ? ' marked sold out today' : ' is available again'));
              },
            };
          }),
      }))
      .map((g) => ({
        ...g,
        empty: g.items.length === 0,
        count: g.items.length + (g.items.length === 1 ? ' item' : ' items'),
        addHere: () =>
          this.setState({ sheet: 'addItem', addName: '', addPrice: '', addCat: g.name, newCat: '' }),
      }))
      .filter((g) => g.items.length || (!q && cc.includes(g.name)));
    const cats = [...this.SAVED.map(([g]) => g), ...cc];
    const saveCat = () => {
      const n = (s.newCat || '').trim();
      if (!n) {
        this.toast('Type a category name');
        return;
      }
      if (cats.some((c) => c.toLowerCase() === n.toLowerCase())) {
        this.toast(n + ' already exists');
        return;
      }
      this.setState((st) => ({
        customCats: [...(st.customCats || []), n],
        addCat: n,
        newCat: '',
        sheet: st.sheet === 'addCat' ? null : st.sheet,
      }));
      this.sync('addMenuCategory', n);
      this.toast('Category "' + n + '" added');
    };
    const BD = this.ws.earnings.breakdown[s.period];
    const rate = Math.round(Math.max(60, 97 - s.missedToday * 7.5)),
      r7 = this.ws.performance.revenue7,
      r30 = this.ws.performance.revenue30;
    const data = s.perfRange === 7 ? r7 : r30,
      mx = Math.max(1, ...data);
    const heat = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, di) => ({
      d,
      cells: [0, 1, 2, 3, 4, 5].map((ci) => {
        const v = [1, 2, 4, 2, 4, 1][ci] + (di >= 4 ? 1 : 0) + (di === 5 && ci === 4 ? 1 : 0);
        return { bg: ['#FBEDE7', '#F8D3C3', '#F4A989', '#F2622E', '#C9461A', '#9C330F'][Math.min(5, v)] };
      }),
    }));
    const kpi = (l, v, t, ok) => ({
      label: l,
      value: v,
      target: t,
      bd: ok ? '#EEEBE7' : '#F0A43A',
      chip: ok ? 'On target' : 'Below target',
      chipBg: ok ? '#E6F3EB' : '#FFE7B3',
      chipFg: ok ? '#1F7A45' : '#7A4B00',
    });
    const PROMOS = this.ws.promotions.map((p) => [p.key, p.title, p.desc, p.fund, p.impact]);
    const REV = this.ws.reviews.map((r) => [r.name, r.stars, r.text, r.date]);
    const sh = s.sheet,
      sd = this.O(s.sheetData),
      g = sd ? this.gross(sd) : 0;
    return {
      itemSearch: s.search,
      onSearch: (e) => this.setState({ search: e.target.value }),
      groups,
      groupsEmpty: groups.length === 0,
      rule: this.RULE,
      openAddItem: () => this.setState({ sheet: 'addItem', addName: '', addPrice: '', addCat: 'Proteins' }),
      talkRule: () => this.toast('Your account manager will call you'),
      addName: s.addName,
      addPrice: s.addPrice,
      onAddName: (e) => this.setState({ addName: e.target.value }),
      onAddPrice: (e) => this.setState({ addPrice: e.target.value.replace(/\D/g, '').slice(0, 6) }),
      addPreview: 'wheez price ' + this.fmt(this.wp(Number(s.addPrice) || 0)),
      hasAddPreview: Number(s.addPrice) > 0,
      addCats: cats.map((c) => ({
        label: c,
        bg: s.addCat === c ? '#1E1E1E' : '#F3F1EE',
        fg: s.addCat === c ? '#fff' : '#1E1E1E',
        pick: () => this.setState({ addCat: c }),
      })),
      saveItem: () => {
        const n = s.addName.trim(),
          p = Number(s.addPrice);
        if (!n || !p) {
          this.toast('Add a name and price');
          return;
        }
        this.setState((st) => ({ custom: [...st.custom, [n, p, st.addCat]], sheet: null }));
        this.sync('addMenuItem', { name: n, price: p, category: s.addCat });
        this.toast(n + ' added to ' + s.addCat);
      },
      newCat: s.newCat || '',
      onNewCat: (e) => this.setState({ newCat: e.target.value.slice(0, 28) }),
      saveCat,
      openAddCat: () => this.setState({ sheet: 'addCat', newCat: '' }),
      shCat: sh === 'addCat',
      catCount: cats.length + ' categories',
      balance: this.fmt(s.balance),
      nextPayout: s.schedule === 'Daily' ? 'Tomorrow, 8:00 AM' : 'Monday, 8:00 AM',
      schedSegs: ['Daily', 'Weekly'].map((k) => ({
        label: k,
        ...this.seg(s.schedule === k),
        pick: () => {
          this.setState({ schedule: k });
          this.sync('setPayoutSchedule', k);
          this.toast('Payouts set to ' + k.toLowerCase());
        },
      })),
      periodSegs: ['Today', 'Week', 'Month'].map((k) => ({
        label: k,
        ...this.seg(s.period === k),
        pick: () => this.setState({ period: k }),
      })),
      bdRows: [
        ['Gross orders', this.fmt(BD[0])],
        ['wheez commission', '−' + this.fmt(BD[1])],
        ['Refunds charged', '−' + this.fmt(BD[2])],
        ['Adjustments', '−' + this.fmt(BD[3])],
      ].map(([l, v]) => ({ l, v })),
      net: this.fmt(BD[0] - BD[1] - BD[2] - BD[3]),
      payouts: s.payouts.map((p) => {
        const c = {
          Sent: ['#E6F3EB', '#1F7A45'],
          Processing: ['#E3EEFA', '#24589A'],
          Failed: ['#FDE3D8', '#B5321C'],
        }[p.status];
        return { id: p.id, date: p.date, amt: this.fmt(p.amt), status: p.status, bg: c[0], fg: c[1] };
      }),
      noPayouts: s.payouts.length === 0,
      bank: s.bank,
      changeBank: () => this.setState({ sheet: 'bank', bankStep: 1, bankAcct: '', bankCode: '' }),
      dlPdf: () => this.toast('Statement (PDF) downloading…'),
      dlCsv: () => this.toast('Statement (CSV) downloading…'),
      payoutFailed: s.payoutFailed,
      bank1: s.bankStep === 1,
      bank2: s.bankStep === 2,
      bankAcct: s.bankAcct,
      bankCode: s.bankCode,
      onBankAcct: (e) => this.onBankAcct(e.target.value.replace(/\D/g, '').slice(0, 10)),
      onBankCode: (e) => this.setState({ bankCode: e.target.value.replace(/\D/g, '').slice(0, 6) }),
      bankNext: () =>
        s.bankAcct.length === 10 ? this.bankNext() : this.toast('Enter a 10-digit account number'),
      bankVerify: () => {
        if (s.bankCode.length < 6) {
          this.toast('Enter the 6-digit code');
          return;
        }
        this.bankVerify();
      },
      bankHint: s.bankAcct.length === 10 ? s.bankName : '',
      hasBankHint: s.bankAcct.length === 10 && !!s.bankName,
      moreRows: [
        ['history', 'Order history', 'Filters, refunds and disputes'],
        ['perf', 'Performance', 'Acceptance, prep time, ratings'],
        ['promos', 'Promotions', 'Join wheez campaigns'],
        ['reviews', 'Reviews', this.ws.store.rating + ' · ' + this.ws.store.ratingCount + ' ratings'],
        ['settings', 'Store settings', 'Hours, staff, documents'],
        ['support', 'Help & support', 'Chat, WhatsApp, call'],
        ['inbox', 'Notifications', s.unread ? s.unread + ' unread' : 'All caught up'],
      ].map(([k, l, sub]) => ({
        label: l,
        sub,
        go: () => this.setState({ view: k, unread: k === 'inbox' ? 0 : s.unread }),
      })),
      logout: () => this.signOut(),
      vPerf: V('perf'),
      vPromos: V('promos'),
      vReviews: V('reviews'),
      vSettings: V('settings'),
      vSupport: V('support'),
      vInbox: V('inbox'),
      vChat: V('chat'),
      rangeSegs: [7, 30].map((k) => ({
        label: k + ' days',
        ...this.seg(s.perfRange === k),
        pick: () => this.setState({ perfRange: k }),
      })),
      bars: data.map((v, i) => ({
        h: Math.round((v / mx) * 100) + '%',
        bg: i === data.length - 1 ? O : '#F8D3C3',
        delay: (i * 0.03).toFixed(2) + 's',
      })),
      chartTotal: this.fmt(data.reduce((a, b) => a + b, 0) * 1000),
      chartOrders: Math.round(data.reduce((a, b) => a + b, 0) / 7) + ' orders',
      lowRate: rate < 90,
      rate,
      heat,
      heatCols: ['8a', '11a', '1p', '4p', '7p', '10p'].map((l) => ({ l })),
      kpis: [
        kpi('Acceptance rate', rate + '%', 'Target 95%', rate >= 95),
        ...this.ws.performance.kpis.map(([l, v, t, ok]) => kpi(l, v, t, ok)),
      ],
      promoList: PROMOS.map(([k, t, d, f, imp]) => {
        const on = !!s.promos[k];
        return {
          title: t,
          desc: d,
          fund: f,
          impact: imp,
          ...this.tg(on),
          state: on ? 'Joined' : 'Not joined',
          toggle: () => {
            this.setState((st) => ({ promos: { ...st.promos, [k]: !on } }));
            this.sync('setPromotion', k, !on);
            this.toast(on ? 'You left ' + t : 'You joined ' + t);
          },
        };
      }),
      revBars: [5, 4, 3, 2, 1].map((n, i) => ({ n, w: [70, 19, 6, 3, 2][i] + '%' })),
      reviews: REV.map(([n, r, t, d], i) => ({
        name: n,
        stars: '★'.repeat(r) + '☆'.repeat(5 - r),
        text: t,
        date: d,
        hasReply: !!s.replies[i],
        reply: s.replies[i] || '',
        replying: s.replyFor === i,
        canReply: !s.replies[i] && s.replyFor !== i,
        startReply: () => this.setState({ replyFor: i, replyText: '' }),
        replyText: s.replyText,
        onReply: (e) => this.setState({ replyText: e.target.value }),
        post: () => {
          if (!s.replyText.trim()) return;
          this.sync('replyToReview', this.ws.reviews[i].id, s.replyText.trim());
          this.setState((st) => ({ replies: { ...st.replies, [i]: st.replyText.trim() }, replyFor: null }));
          this.toast('Reply sent for review');
        },
        cancel: () => this.setState({ replyFor: null }),
      })),
      pickup: s.pickup,
      onPickup: (e) => this.setState({ pickup: e.target.value }),
      savePickup: () => {
        this.sync('updateSettings', { pickup: s.pickup });
        this.toast('Pickup instructions saved');
      },
      editProfile: () => this.toast('Profile editing opens here'),
      hours: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => {
        const on = s.hoursOpen[d];
        return {
          d,
          time: on ? (d === 'Sat' ? '10:00 – 23:00' : '09:00 – 22:00') : 'Closed',
          ...this.tg(on),
          toggle: () => {
            this.setState((st) => ({ hoursOpen: { ...st.hoursOpen, [d]: !on } }));
            this.sync('updateSettings', { hoursOpen: this.state.hoursOpen });
          },
        };
      }),
      addHoliday: () => this.toast('Holiday closure added: 25–26 Dec'),
      defPrepChips: [10, 15, 20, 30].map((n) => ({
        label: n + ' min',
        bg: s.defPrep === n ? '#1E1E1E' : '#fff',
        fg: s.defPrep === n ? '#fff' : '#1E1E1E',
        bd: s.defPrep === n ? '#1E1E1E' : '#E6E3DF',
        pick: () => {
          this.setState({ defPrep: n, prepPick: n });
          this.sync('updateSettings', { defaultPrep: n });
        },
      })),
      autoT: this.tg(s.autoAccept),
      toggleAuto: () => {
        this.setState((st) => ({ autoAccept: !st.autoAccept }));
        this.sync('updateSettings', { autoAccept: this.state.autoAccept });
        this.toast(s.autoAccept ? 'Auto-accept off' : 'Auto-accept on for saved, available items');
      },
      notifRows: [
        ['sound', 'App sound'],
        ['whatsapp', 'WhatsApp alerts'],
        ['email', 'Email summaries'],
      ].map(([k, l]) => ({
        label: l,
        ...this.tg(s.notifs[k]),
        toggle: () => {
          this.setState((st) => ({ notifs: { ...st.notifs, [k]: !st.notifs[k] } }));
          this.sync('updateSettings', { notifications: this.state.notifs });
        },
      })),
      tones: ['Loud bell', 'Siren', 'Chime'].map((t) => ({
        label: t,
        bg: s.tone === t ? '#1E1E1E' : '#F3F1EE',
        fg: s.tone === t ? '#fff' : '#1E1E1E',
        pick: () => {
          this.setState({ tone: t });
          this.sync('updateSettings', { tone: t });
          this.toast('Playing ' + t.toLowerCase() + '…');
        },
      })),
      fallback: s.fallback,
      onFallback: (e) => this.setState({ fallback: e.target.value }),
      staffRows: s.staffL.map(([n, r, p], i) => ({
        name: n,
        role: r,
        phone: p,
        canRemove: r !== 'Owner',
        remove: () => {
          this.setState((st) => ({ staffL: st.staffL.filter((_, j) => j !== i) }));
          this.sync('removeStaff', p);
          this.toast(n + ' removed');
        },
      })),
      newStaff: s.newStaff,
      onNewStaff: (e) => this.setState({ newStaff: e.target.value.replace(/[^\d ]/g, '').slice(0, 13) }),
      roles: ['Staff', 'Manager'].map((r) => ({
        label: r,
        bg: s.newRole === r ? '#1E1E1E' : '#F3F1EE',
        fg: s.newRole === r ? '#fff' : '#1E1E1E',
        pick: () => this.setState({ newRole: r }),
      })),
      addStaff: () => {
        if (s.newStaff.replace(/\D/g, '').length < 10) {
          this.toast('Enter a phone number');
          return;
        }
        this.sync('addStaff', { phone: s.newStaff, role: s.newRole });
        this.setState((st) => ({
          staffL: [...st.staffL, ['New staff', st.newRole, st.newStaff]],
          newStaff: '',
        }));
        this.toast('Invite sent by SMS');
      },
      docs: [
        ['CAC certificate', 'Valid', '#E6F3EB', '#1F7A45'],
        ['Owner ID (NIN)', 'Valid', '#E6F3EB', '#1F7A45'],
        [
          'Food handler permit',
          s.docExpired ? 'Expired · store paused' : 'Expires in 30 days',
          s.docExpired ? '#FDE3D8' : '#FFE7B3',
          s.docExpired ? '#B5321C' : '#7A4B00',
        ],
      ].map(([n, st, bg, fg], i) => ({
        name: n,
        status: st,
        bg,
        fg,
        upload: () => {
          if (i === 2) this.setState({ docExpired: false });
          this.sync('uploadDocument', n);
          this.toast(n + ' uploaded for review');
        },
      })),
      openBranch: () => this.setState({ sheet: 'branch' }),
      legal: () => this.toast('Opening document…'),
      supChat: () => this.setState({ view: 'chat' }),
      supWa: () => this.toast('Opening WhatsApp support…'),
      supCall: () => this.toast('Calling wheez support…'),
      helpTopics: [
        'How payouts work',
        'Handling missing items',
        'Changing your pricing rule',
        'Rider problems',
      ].map((t) => ({ t, go: () => this.toast('Opening: ' + t) })),
      sup: s.sup.map((m) => ({
        text: m.text,
        justify: m.me ? 'flex-end' : 'flex-start',
        bg: m.me ? '#1E1E1E' : '#F3F1EE',
        fg: m.me ? '#fff' : '#1E1E1E',
      })),
      supText: s.supText,
      onSup: (e) => this.setState({ supText: e.target.value }),
      sendSup: () => {
        const t = s.supText.trim();
        if (!t) return;
        this.setState((st) => ({ sup: [...st.sup, { me: true, text: t }], supText: '' }));
        vendorApi
          .sendSupportMessage(t)
          .then((r) => r?.reply && this.setState((st) => ({ sup: [...st.sup, r.reply] })))
          .catch((e) => this.toast(e?.message || 'Message not sent. Try again.'));
      },
      inbox: s.inbox,
      inboxEmpty: s.inbox.length === 0,
      backSupport: () => this.setState({ view: 'support' }),
      sheetOpen: !!sh,
      closeSheet: () => this.setState({ sheet: null }),
      shDecline: sh === 'decline' || sh === 'rejectRx',
      shDeclineTitle:
        sh === 'rejectRx' ? 'Why are you rejecting this prescription?' : 'Why are you declining?',
      reasons: (sh === 'rejectRx'
        ? ['Prescription not valid', 'Name does not match', 'Out of date', 'Item out of stock']
        : ['Too busy', 'Closing soon', 'Items unavailable', 'Other']
      ).map((r) => ({ r, pick: () => this.decline(r) })),
      shBreak: sh === 'breakdown',
      bk: { gross: this.fmt(g), comm: '−' + this.fmt(this.comm(g)), recv: this.fmt(g - this.comm(g)) },
      shClosed: sh === 'closed',
      reopenOpts: ['In 30 min', 'In 1 hour', 'Tomorrow, 9:00 AM'].map((o) => ({
        o,
        pick: () => {
          this.setState({ status: 'closed', reopen: o.toLowerCase(), sheet: null });
          this.sync('setStoreStatus', 'closed', o);
          this.toast('Store closed · reopens ' + o.toLowerCase());
        },
      })),
      shBranch: sh === 'branch',
      branches: this.ws.store.branches.map((b) => ({
        b,
        ring: s.branch === b ? O : '#E6E3DF',
        pick: () => {
          this.setState({ branch: b, sheet: null, pharm: false });
          this.sync('switchBranch', b);
          this.toast('Switched to ' + b);
        },
      })),
      shAdd: sh === 'addItem',
      shBank: sh === 'bank',
      shDispute: sh === 'dispute',
      dPhotos: Array.from({ length: s.dPhotos }, () => ({})),
      dAdd: () => this.setState((st) => ({ dPhotos: Math.min(3, st.dPhotos + 1) })),
      dSubmit: () => {
        if (!s.dPhotos) {
          this.toast('Add at least one photo');
          return;
        }
        this.sync('disputeRefund', s.sheetData, s.dPhotos);
        this.setState((st) => ({ disputed: { ...st.disputed, [st.sheetData]: true }, sheet: null }));
        this.toast('Dispute submitted');
      },
      shCancelled: sh === 'cancelled',
      cancelledId: s.sheetData || '',
    };
  }
  onBankAcct(acct) {
    this.setState({ bankAcct: acct, bankName: '' });
    if (acct.length !== 10) return;
    vendorApi
      .resolveBankAccount(acct)
      .then((r) => this.state.bankAcct === acct && this.setState({ bankName: r.accountName }))
      .catch((e) => this.toast(e?.message || 'Could not find that account'));
  }
  async bankNext() {
    try {
      const r = await vendorApi.requestBankOtp(this.state.bankAcct);
      this.setState({ bankStep: 2 });
      this.toast('Code sent to ' + (r?.sentTo || this.ws.store.ownerPhone));
    } catch (e) {
      this.toast(e?.message || 'Could not send the code');
    }
  }
  async bankVerify() {
    const { bankAcct, bankCode } = this.state;
    let r;
    try {
      r = await vendorApi.verifyBankAccount({ accountNumber: bankAcct, code: bankCode });
    } catch (e) {
      this.toast(e?.message || 'Could not verify the account');
      return;
    }
    this.setState((st) => ({
      bank: r.bank,
      sheet: null,
      payoutFailed: false,
      payouts: st.payouts.map((p) => (p.status === 'Failed' ? { ...p, status: 'Processing' } : p)),
    }));
    this.toast('Bank account verified');
  }
  demoItems() {
    return [
      ['New order', 'new'],
      ['Rx order (pharmacy)', 'rx'],
      ['Customer picks replacement', 'replace'],
      ['Customer top-up paid', 'topup'],
      ['Customer no response', 'noresp'],
      ['Customer cancels', 'cancel'],
      ['Rider arrived', 'arrived'],
      ['Rider late', 'late'],
      ['Cancelled by wheez', 'cancelled'],
      ['Payout sent', 'payout'],
      ['Payout failed', 'payfail'],
      ['Store auto-paused', 'paused'],
      ['Document expired', 'doc'],
      ['Toggle offline', 'offline'],
      ['Rain banner', 'rain'],
      ['Low acceptance', 'lowrate'],
      ['Login screen', 'login'],
      ['Application pending', 'pending'],
      ['Reset', 'reset'],
    ].map(([l, k]) => ({ label: l, go: () => this.jump(k) }));
  }
  vals() {
    return { ...this.v1(), ...this.v2(), ...this.v3(), demo: this.demoItems() };
  }
}
