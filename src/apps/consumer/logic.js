import { DCLogic } from '../../runtime/DCLogic';
import { config } from '../../lib/config';
import { customerSession } from '../../lib/auth/session';
import { consumerApi as api } from '../../lib/api/consumer';

// Shapes used before the API has returned anything for them.
const EMPTY_CART = {
  name: '',
  initials: '',
  platform: 'screenshot',
  cat: '',
  addr: '',
  items: [],
  delivery: 0,
  service: 0,
  theirs: 0,
  orderNo: null,
  ref: null,
  acct: null,
  unavailable: [],
};
const NO_ORDER = {
  key: null,
  ref: '',
  name: '',
  date: '',
  items: [],
  totalN: 0,
  saveN: 0,
  state: '',
  statusLabel: '',
  title: '',
  sub: '',
  step: 0,
  declined: false,
  cancelled: false,
  delivered: false,
  done: false,
  pending: false,
  stuck: false,
  rider: null,
  code: null,
  refundN: 0,
};
// Account data cleared on sign-out.
const SIGNED_OUT = {
  carts: { shot: EMPTY_CART },
  addresses: {},
  orders: [],
  savedCartIds: [],
  connected: {},
  banners: [],
  savingsTotal: null,
  defaultCartId: 'shot',
  defaultAddressId: '',
};

export default class ConsumerLogic extends DCLogic {
  // Data from the API (composed in src/lib/api/consumer.js, see docs/api/consumer.md).
  // Reloaded by applyData() after sign-in, linking an app or refreshing carts.
  DATA = this.props.data;
  CARTS = this.DATA.carts;
  PN = this.DATA.platformNames;
  DESC = this.DATA.platformDescriptions;
  COVER = this.DATA.coverageAreas;
  LOGO = {
    chowdeck: {
      logo: '/assets/chowdeck.png',
      bgImg: 'url(/assets/chowdeck.png)',
      ar: '738 / 366',
      clip: 'none',
      logoBg: '#0F5240',
      lw: '410%',
      ll: '-18%',
      lt: '-60%',
    },
    glovo: {
      logo: '/assets/glovo.png',
      bgImg: 'url(/assets/glovo.png)',
      ar: '738 / 366',
      clip: 'none',
      logoBg: '#FFC81F',
      lw: '229%',
      ll: '-65%',
      lt: '-7%',
    },
    heyfood: {
      logo: '/assets/heyfood.png',
      bgImg: 'url(/assets/heyfood.png)',
      ar: '723 / 276',
      clip: 'inset(0 70% 0 0)',
      logoBg: '#fff',
      lw: '167%',
      ll: '27%',
      lt: '19%',
    },
  };
  STEPS = [
    'Payment confirmed',
    'Store checking your items',
    'Store confirmed',
    'Preparing',
    'Rider on the way to store',
    'Picked up',
    'On the way to you',
    'Delivered',
  ];
  KINDS = ['Missing item', 'Wrong item', 'Damaged or spilled', 'Quality', 'Never arrived'];
  RTAGS = ['Fast', 'Hot', 'Well packed', 'Late', 'Missing item', 'Spilled'];
  init() {
    const ses = customerSession.get();
    return {
      addrs: { ...(this.DATA.addresses || {}) },
      addrForm: false,
      newKind: 'Work',
      newLabel: '',
      newLine: '',
      newNote: '',
      stack: ['splash'],
      dir: 'fade',
      slide: 0,
      drag: 0,
      dragging: false,
      phone: ses?.user?.phone || '',
      code: '',
      verifying: false,
      sending: false,
      connected: { ...(this.DATA.connected || {}) },
      shotAdded: false,
      used: {},
      sheet: null,
      connectTarget: 'chowdeck',
      connectPhase: 'idle',
      connectReturn: 'home',
      shot: false,
      shotImg: null,
      notOnStore: '',
      branch: null,
      cat: 'All',
      pull: 0,
      refreshing: false,
      cartId: this.DATA.defaultCartId || 'shot',
      address: this.DATA.defaultAddressId || '',
      payLeft: 1800,
      payPhase: 'waiting',
      orders: this.DATA.orders || [],
      orderKey: null,
      ordersTab: 'Active',
      notif: true,
      promos: false,
      banner: null,
      toast: null,
      demoOpen: false,
      // Returning customers see the carts saved on their account.
      uploaded: ses ? Object.fromEntries((this.DATA.savedCartIds || []).map((id) => [id, true])) : {},
      cc: null,
      shotTime: '',
      pref: 'contact',
      rain: false,
      issueLeft: 300,
      issueResponded: false,
      issueOpt: null,
      issueOpts: [],
      issueMode: null,
      chat: [],
      chatText: '',
      topLeft: 600,
      topPhase: 'waiting',
      top: null,
      rate: 0,
      rtags: {},
      rp: { step: 1, kind: null, items: {}, photos: 0, res: 'Refund' },
      notified: {},
      covChecking: false,
    };
  }
  state = this.init();
  timers = [];
  componentDidMount() {
    this._hadSession = this.signedIn();
    this.listen();
    // Signed out elsewhere (another tab, or the API rejected the token): back to the start.
    this.unsubSession = customerSession.subscribe((ses) => {
      if (!ses && this._hadSession) this.signedOut(['onboard']);
    });
  }
  componentWillUnmount() {
    this.clearTimers();
    this.stopListening();
    if (this.unsubSession) this.unsubSession();
  }
  signedOut(stack) {
    this._hadSession = false;
    this.stopListening();
    this.clearTimers();
    this.DATA = { ...this.DATA, ...SIGNED_OUT };
    this.CARTS = this.DATA.carts;
    this.setState({ ...this.init(), ...(stack ? { stack } : {}), demoOpen: this.state.demoOpen });
  }
  signedIn() {
    return !!customerSession.get();
  }
  user() {
    return customerSession.get()?.user || null;
  }
  // First screen after the splash: returning customers go straight home.
  afterSplash() {
    return this.signedIn() ? 'home' : 'onboard';
  }
  err(e) {
    this.toast((e && e.message) || 'Something went wrong. Try again.');
  }
  // Account data (carts, addresses, orders) is loaded again after sign-in,
  // linking an app or refreshing carts.
  reloadData() {
    return api.bootstrap().then((d) => this.applyData(d));
  }
  applyData(d) {
    this.DATA = d;
    this.CARTS = { ...d.carts, ...(this.state.shotAdded && this.CARTS.shot.id ? { shot: this.CARTS.shot } : {}) };
    this.PN = d.platformNames;
    this.DESC = d.platformDescriptions;
    this.COVER = d.coverageAreas;
    this.setState((s) => ({
      orders: d.orders.map((o) => ({ ...(s.orders.find((x) => x.key === o.key) || {}), ...o })),
      addrs: { ...d.addresses },
      address: d.addresses[s.address] ? s.address : d.defaultAddressId || s.address,
      cartId: d.carts[s.cartId] ? s.cartId : d.defaultCartId || 'shot',
      uploaded: Object.fromEntries((d.savedCartIds || []).map((id) => [id, true])),
      connected: { ...s.connected, ...(d.connected || {}) },
    }));
  }
  // One key per cart until its order is paid, so a retried "Pay" can't create two orders.
  idemKey(cartId) {
    this.idem = this.idem || {};
    if (!this.idem[cartId])
      this.idem[cartId] =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2);
    return this.idem[cartId];
  }
  later(fn, ms) {
    this.timers.push(setTimeout(fn, ms));
  }
  clearTimers() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
  }
  fmt(n) {
    return '₦' + n.toLocaleString('en-US');
  }
  stepSec() {
    return Math.max(2, Number(this.props.stepSeconds ?? 4));
  }
  top() {
    const s = this.state.stack;
    return s[s.length - 1];
  }
  nav(name, dir = 'fwd') {
    this.setState((s) => ({ stack: [...s.stack, name], dir, sheet: null }));
  }
  replaceTop(name) {
    this.setState((s) => ({ stack: [...s.stack.slice(0, -1), name], dir: 'fade' }));
  }
  setRoot(name, extra = {}) {
    this.setState({ stack: [name], dir: 'fade', sheet: null, ...extra });
  }
  toast(m) {
    clearTimeout(this.tt);
    this.setState({ toast: m });
    this.tt = setTimeout(() => this.setState({ toast: null }), 2000);
  }
  showBanner(b) {
    clearTimeout(this.bt);
    this.setState({ banner: b });
    this.bt = setTimeout(() => this.setState({ banner: null }), 4500);
  }
  nowLabel() {
    return 'Today, ' + new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  }
  chip(kind) {
    return kind === 'active'
      ? ['#F2622E', '#fff']
      : kind === 'delivered'
        ? ['#E6F3EB', '#2F7A50']
        : ['#F1EFEC', '#5C5955'];
  }

  cartView(id) {
    const c0 = this.CARTS[id],
      pn = this.PN[c0.platform],
      cc = id === 'shot' && this.state.cc;
    const c = cc
      ? {
          ...c0,
          items: c0.items
            .map((it, i) =>
              cc[i].on ? [cc[i].q + '×', it[1], it[2], (it[3] / parseInt(it[0])) * cc[i].q] : null,
            )
            .filter(Boolean),
        }
      : c0;
    const sub0 = c0.items.reduce((a, i) => a + i[3], 0),
      sub = c.items.reduce((a, i) => a + i[3], 0),
      ours = sub + c.delivery + c.service;
    if (cc) c.theirs = Math.round((c0.theirs * (sub / sub0 || 0)) / 50) * 50;
    return {
      id,
      name: c.name,
      initials: c.initials,
      img: c.img || '',
      hasImg: !!c.img,
      bgImg: c.img ? 'url(' + c.img + ')' : 'none',
      platformName: pn,
      addr: c.addr,
      cat: c.cat,
      items: c.items.map((i) => ({ qty: i[0], name: i[1], addon: i[2], price: this.fmt(i[3]) })),
      subtotal: this.fmt(sub),
      delivery: this.fmt(c.delivery),
      service: this.fmt(c.service),
      fees: this.fmt(c.delivery + c.service),
      theirs: this.fmt(c.theirs),
      ours: this.fmt(ours),
      oursN: ours,
      save: this.fmt(c.theirs - ours),
      saveN: c.theirs - ours,
      countText: c.items.length + ' items',
      preview:
        c.items
          .slice(0, 2)
          .map((i) => i[1])
          .join(', ') + (c.items.length > 2 ? ', +' + (c.items.length - 2) + ' more' : ''),
      note: 'Items read from your ' + pn + ' screenshot. If something looks off, upload a new one.',
      disc:
        'wheez is not affiliated with ' +
        pn +
        '.' +
        (this.state.shotTime ? ' Prices from your cart at ' + this.state.shotTime + '.' : ''),
      // Transfer account: set once the order is created (startPay).
      acct: c.acct ? c.acct.slice(0, 3) + ' ' + c.acct.slice(3, 6) + ' ' + c.acct.slice(6) : '',
      acctRaw: c.acct || '',
      orderNo: c.orderNo,
      ref: c.ref,
    };
  }
  // Platforms the API lists (screenshots aren't a linkable app).
  platformIds() {
    return (this.DATA.platforms || []).map((p) => p.id).filter((k) => k !== 'screenshot');
  }
  derive(o) {
    if (o.cancelledLocal) return { declined: true, done: true, step: 0, cancelled: true };
    return {
      declined: o.declined,
      cancelled: o.cancelled,
      done: o.done,
      step: o.declined ? 0 : o.step,
      pending: !!o.pending && !o.issueDone,
      stuck: !!o.stuck && !o.declined,
    };
  }
  // The item an issue is about: the first unavailable line while the customer
  // is choosing, or once they've chosen.
  issueIdx(o) {
    return o.pending || o.change ? o.items.findIndex((it) => it.unavailable) : -1;
  }
  orderView(o0) {
    const o = o0 || NO_ORDER,
      d = this.derive(o),
      name = o.name,
      st = d.step,
      rider = o.rider;
    const chIdx = this.issueIdx(o),
      ch = o.change;
    const unav = o.items.map((it, i) => (it.unavailable && i !== chIdx ? i : -1)).filter((i) => i >= 0);
    const partial = unav.length > 0 && !d.declined && st >= 2;
    const totalN = o.totalN + (ch && ch.paid > 0 ? ch.paid : 0);
    const refundN = d.declined ? totalN : o.refundN || unav.reduce((a, i) => a + o.items[i].priceN, 0);
    const G = '#5DAA7D',
      grey = '#E4E1DC';
    const eta = rider && rider.etaMinutes != null ? rider.etaMinutes : null;
    const titles = [
      'Waiting for ' + name,
      name + ' is checking your items',
      name + ' confirmed your order',
      'Preparing your order',
      'Rider is heading to ' + name,
      'Rider picked up your order',
      'On the way to you',
      'Delivered. Enjoy!',
    ];
    const subs = [
      'Stores usually respond in under a minute',
      'Making sure everything in your cart is available',
      'Everything you ordered is in stock',
      name + ' is preparing your order',
      rider ? rider.name + (eta != null ? ' is ' + eta + ' min from ' : ' is heading to ') + name : 'Finding your rider',
      'Your bag is sealed',
      eta != null ? 'Arriving in about ' + eta + ' min' : 'Your rider is on the way',
      'You saved ' + this.fmt(o.saveN) + ' on this order',
    ];
    const steps = this.STEPS.map((label, i) => {
      const done = i < st || st === 7,
        cur = i === st && st < 7,
        warn = cur && d.pending;
      return {
        label,
        dot: cur ? 18 : 12,
        dotTop: cur ? 1 : 4,
        dotBg: warn ? '#F0A43A' : done ? G : '#fff',
        dotBorder: warn ? '#F0A43A' : done || cur ? G : grey,
        line: i === 7 ? 'transparent' : i < st ? G : grey,
        weight: cur ? 600 : 400,
        color: warn ? '#B06A00' : cur ? '#1E1E1E' : done ? '#5C5955' : '#B0ACA7',
      };
    });
    const p = st <= 4 ? 0 : st === 5 ? 0.15 : st === 6 ? 0.6 : 1;
    const statusLabel = d.cancelled
      ? 'Cancelled'
      : d.declined
        ? 'Declined'
        : d.pending
          ? 'Needs your attention'
          : o.statusLabel ||
            (st === 7
              ? partial
                ? 'Delivered · partial refund'
                : 'Delivered'
              : [
                  'Waiting for store',
                  'Store checking',
                  'Store confirmed',
                  'Preparing',
                  'Rider to store',
                  'Picked up',
                  'On the way',
                ][st]);
    const chp = this.chip(d.declined ? 'declined' : st === 7 ? 'delivered' : 'active');
    const itemName = chIdx >= 0 ? o.items[chIdx].name : '';
    const items = o.items.map((it, i) => ({
      qty: it.qty,
      name: it.name,
      addon: it.addon,
      price: this.fmt(it.priceN),
      strike: unav.includes(i) || (ch && i === chIdx) ? 'line-through' : 'none',
      tag: unav.includes(i)
        ? 'Unavailable'
        : ch && i === chIdx
          ? ch.name
            ? 'Replaced with ' + ch.name
            : 'Removed · refunded'
          : '',
    }));
    if (ch && ch.name)
      items.splice(chIdx + 1, 0, {
        qty: '1×',
        name: ch.name,
        addon: '',
        price: this.fmt(ch.price),
        strike: 'none',
        tag: 'Replacement',
      });
    const rf = o.localRefund || (o.refundN > 0 && (d.declined || ch) ? { amt: o.refundN, status: o.refundStatus } : null),
      ph = rf ? { processing: 1, completed: 2, paid: 2 }[rf.status] || 0 : 0;
    const left = this.state.issueLeft,
      tm = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
    const useServer = !d.pending && !d.stuck && !d.cancelled;
    return {
      key: o.key,
      name,
      date: o.date,
      items,
      itemsCount: o.items.length + ' items',
      total: this.fmt(totalN),
      saveFmt: this.fmt(o.saveN),
      saveN: o.saveN,
      hasSave: !d.declined && o.saveN > 0,
      ref: o.ref,
      statusLabel,
      chipBg: d.pending ? '#FFE7B3' : chp[0],
      chipFg: d.pending ? '#7A4B00' : chp[1],
      active: !d.done,
      done: d.done,
      declined: d.declined,
      notDeclined: !d.declined,
      delivered: st === 7 && !d.declined,
      partial,
      pending: !!d.pending,
      stuck: !!d.stuck,
      hasRefund: refundN > 0 && !rf,
      refundFmt: this.fmt(refundN),
      unavailableText: unav.map((i) => o.items[i].name).join(' and ') + (unav.length === 1 ? ' was' : ' were') + ' unavailable.',
      title: d.pending
        ? "An item isn't available"
        : d.stuck
          ? 'Looking for a rider'
          : (useServer && o.title) || titles[st],
      sub: d.pending
        ? 'Respond in ' + tm + " or we'll use your checkout choice."
        : d.stuck
          ? 'Your food is ready at ' + name
          : (useServer && o.sub) || subs[st],
      cardBg: d.pending || d.stuck ? '#FFE7B3' : '#5DAA7D',
      cardFg: d.pending || d.stuck ? '#3D2A00' : '#fff',
      cardSh: d.pending || d.stuck ? '0 12px 30px rgba(200,140,20,.25)' : '0 12px 30px rgba(40,90,60,.25)',
      steps,
      riderVisible: st >= 4 && !d.declined && !!rider,
      riderName: rider ? rider.name : '',
      riderInitials: rider ? rider.initials : '',
      riderVehicle: rider ? rider.vehicle : '',
      riderPlate: rider ? rider.plate : '',
      showCode: st >= 5 && st < 7 && !d.declined && !!o.code,
      code: o.code || '',
      declTitle: d.cancelled
        ? o.cancelWhy || 'Your order was cancelled.'
        : name + " couldn't take this order.",
      declSub: d.cancelled
        ? 'No problem. Your full refund is on its way.'
        : 'Sorry about that. They may be busy or out of an item.',
      hasChange: !!ch,
      changeText: ch
        ? ch.name
          ? itemName +
            ' replaced with ' +
            ch.name +
            (ch.paid > 0
              ? ' · you paid ' + this.fmt(ch.paid) + ' more.'
              : ch.diff < 0
                ? ' · ' + this.fmt(-ch.diff) + ' refunded.'
                : ' · no change in price.')
          : itemName + ' removed · ' + this.fmt(-ch.diff) + ' refunded.'
        : '',
      hasRT: !!rf,
      rtAmt: rf ? this.fmt(rf.amt) : '',
      rtRef: o.ref,
      rtSteps: ['Initiated', 'Processing', 'Completed'].map((l, i) => ({
        label: l,
        bar: i <= ph ? G : grey,
        w: i === ph ? 600 : 400,
        fg: i <= ph ? '#1E1E1E' : '#B0ACA7',
      })),
      riderLeft: Math.round(70 + 240 * p - 16),
      riderTop: Math.round(230 - 90 * p - 16),
    };
  }
  // Banner for an order that changed (from the account event stream).
  eventBanner(prev, o) {
    if (prev && prev.state === o.state && !!prev.pending === !!o.pending) return null;
    const d = this.derive(o),
      k = o.key,
      name = o.name;
    if (d.declined)
      return {
        title: name + " couldn't take your order",
        body: 'Your refund is being sent back via Nova Pay.',
        orderKey: k,
      };
    if (d.pending)
      return {
        title: 'Your order needs your attention',
        body: "An item isn't available. Choose a replacement in 5 min.",
        orderKey: k,
        issue: true,
      };
    if (o.title) return { title: o.title, body: o.sub, orderKey: k };
    if (d.step === 2) return { title: 'Store confirmed your order', body: name + ' has everything in your cart.', orderKey: k };
    if (d.step === 3) return { title: 'Preparing', body: 'Your store is preparing your order.', orderKey: k };
    if (d.step === 4)
      return {
        title: 'Rider assigned',
        body: (o.rider ? o.rider.name : 'A rider') + ' is heading to ' + name + '.',
        orderKey: k,
      };
    if (d.step === 5)
      return {
        title: 'Picked up',
        body: 'Your rider has your sealed order.' + (o.code ? ' Code: ' + o.code + '.' : ''),
        orderKey: k,
      };
    if (d.step === 7) return { title: 'Delivered', body: 'Enjoy your order from ' + name + '!', orderKey: k };
    return null;
  }
  // Timers: the transfer windows and the item-issue response window. Order
  // progress comes from the API.
  tick() {
    const s = this.state,
      upd = {};
    if (this.top() === 'pay' && s.payPhase === 'waiting') {
      const l = s.payLeft - 1;
      upd.payLeft = Math.max(0, l);
      if (l <= 0) upd.payPhase = 'expired';
    }
    if (this.top() === 'topup' && s.topPhase === 'waiting') {
      const l = s.topLeft - 1;
      upd.topLeft = Math.max(0, l);
      if (l <= 0) upd.topPhase = 'expired';
    }
    const pend = s.orders.find((o) => this.derive(o).pending);
    if (pend && !s.issueResponded) {
      const l = s.issueLeft - 1;
      upd.issueLeft = Math.max(0, l);
      if (l <= 0) {
        this.setState(upd);
        this.autoIssue(pend.key);
        return;
      }
    }
    if (Object.keys(upd).length) this.setState(upd);
  }
  issueOrder() {
    return this.state.orders.find((o) => o.pending && !o.done) || null;
  }
  updOrder(key, f) {
    this.setState((s) => ({ orders: s.orders.map((o) => (o.key === key ? { ...o, ...f(o) } : o)) }));
  }
  // Orders come and go from the API; local fields (the customer's issue choice,
  // a refund they triggered) are kept on top until the API reflects them.
  upsertOrder(o) {
    this.setState((s) => {
      const prev = s.orders.find((x) => x.key === o.key);
      return {
        orders: prev ? s.orders.map((x) => (x.key === o.key ? { ...x, ...o } : x)) : [o, ...s.orders],
      };
    });
  }
  refreshOrder(key) {
    if (!key) return Promise.resolve();
    const prev = this.state.orders.find((x) => x.key === key);
    return api.order(key).then(
      (o) => {
        this.upsertOrder(o);
        if (o.pending && !(prev && prev.pending))
          this.setState({ issueLeft: 300, issueResponded: false, issueOpt: null, chat: [] });
        const b = prev ? this.eventBanner(prev, o) : null;
        if (b && this.state.notif) this.showBanner(b);
      },
      () => {},
    );
  }
  // Account events (GET /v1/me/stream): orders, carts and screenshot quotes.
  onAccountEvent = (event, d) => {
    const e = String(event || '');
    const orderId = d && (d.orderId || (d.order && d.order.id) || (e.startsWith('order') ? d.id : null));
    if (orderId) this.refreshOrder(orderId);
    else if (e.startsWith('screenshot') && d && d.status === 'quoted' && d.cartId) this.quoteReady(d.cartId);
    else if (e.startsWith('cart')) this.reloadData().catch(() => {});
  };
  listen() {
    if (this.unlisten || !this.signedIn()) return;
    this.unlisten = () => {};
    // A live call returns the close function; a mocked one resolves to it.
    Promise.resolve(api.streamMe(this.onAccountEvent)).then((close) => {
      if (this.unlisten) this.unlisten = close;
      else close();
    });
  }
  stopListening() {
    const u = this.unlisten;
    this.unlisten = null;
    if (u) u();
  }
  // A screenshot sent for review has been quoted.
  quoteReady(cartId) {
    api.cart(cartId).then(
      (cart) => {
        this.CARTS = { ...this.CARTS, shot: cart };
        this.setState({ shotAdded: true });
        const v = this.cartView('shot');
        if (this.state.notif)
          this.showBanner({
            title: 'Your quote is ready',
            body: v.name + ': pay ' + v.ours + ' instead of ' + v.theirs + '.',
            quote: true,
          });
        else this.toast('Your quote is ready');
      },
      () => {},
    );
  }
  resolveIssue(key, ch, refund, bn) {
    api
      .respondToIssue(key, { action: ch.name ? 'replace' : 'remove', replacement: ch.name || null, amount: ch.diff })
      .catch((e) => this.err(e));
    this.updOrder(key, (o) => ({
      issueDone: true,
      change: ch,
      localRefund: refund > 0 ? { amt: refund, status: 'initiated' } : o.localRefund,
    }));
    this.setState({
      issueResponded: false,
      stack: ['home', 'tracking'],
      orderKey: key,
      dir: 'fade',
      sheet: null,
    });
    if (bn) this.showBanner({ ...bn, orderKey: key });
    else this.toast('Order updated');
  }
  autoIssue(key) {
    const pref = this.state.pref,
      base = this.sumCalc().base;
    if (pref === 'cancel') {
      this.doCancel(key, 'Cancelled using your checkout choice.');
      this.showBanner({
        title: 'We used your choice',
        body: 'Order cancelled, full refund on the way.',
        orderKey: key,
      });
    } else
      this.resolveIssue(key, { name: null, diff: -base, paid: 0 }, base, {
        title: 'We used your choice',
        body: 'Item removed, ' + this.fmt(base) + ' refund on the way.',
      });
  }
  doCancel(key, why) {
    api.cancelPaidOrder(key, why || 'customer').catch((e) => this.err(e));
    this.updOrder(key, (o) => {
      const t = this.orderView(o);
      return {
        cancelledLocal: true,
        issueDone: true,
        cancelWhy: why || 'Your order was cancelled.',
        localRefund: { amt: Number(t.total.replace(/\D/g, '')), status: 'initiated' },
      };
    });
    this.setState({
      stack: ['home', 'tracking'],
      orderKey: key,
      dir: 'fade',
      sheet: null,
      issueResponded: false,
    });
  }
  // Price change for the customer's item-issue choice, against the unavailable line.
  sumCalc() {
    const s = this.state,
      o = this.issueOrder(),
      line = o ? o.items.find((it) => it.unavailable) : null,
      base = line ? line.priceN : 0,
      opt = s.issueMode === 'swap' && s.issueOpt != null ? s.issueOpts[s.issueOpt] : null;
    const diff = opt ? opt[1] - base : -base,
      eff = Math.abs(diff) < 100 ? 0 : diff;
    return {
      swap: !!opt,
      name: opt ? opt[0] : null,
      price: opt ? opt[1] : 0,
      diff,
      eff,
      old: o ? o.totalN : 0,
      waived: diff !== 0 && eff === 0,
      base,
      item: line ? line.name : '',
      itemQty: line ? line.qty : '',
    };
  }
  ccInit() {
    return this.CARTS.shot.items.map((it) => ({ on: true, q: parseInt(it[0]) }));
  }
  openConnect(k, ret) {
    this.setState({ sheet: 'connect', connectTarget: k, connectPhase: 'idle', connectReturn: ret });
  }
  cartsFor(k) {
    return Object.keys(this.CARTS).filter((id) => this.CARTS[id].platform === k && !this.state.used[id]);
  }
  // Demo panel (VITE_DEMO_TOOLS): jumps between screens using the signed-in account's data.
  jump(k) {
    this.clearTimers();
    const P = {
      splash: { ...this.init(), demoOpen: false },
      onboard: { stack: ['onboard'] },
      phone: { stack: ['onboard', 'phone'], phone: '' },
      otp: { stack: ['onboard', 'phone', 'otp'] },
      notify: { stack: ['notify'] },
      method: { stack: ['method'] },
      connect: { stack: ['method', 'connect'] },
      home: { stack: ['home'] },
      coverage: { stack: ['home', 'method', 'coverage'] },
      upload: { stack: ['home', 'method', 'upload'] },
      cart: { stack: ['home', 'cart'] },
      checkout: { stack: ['home', 'cart', 'checkout'] },
      rain: { stack: ['home', 'cart', 'checkout'], rain: true },
      orders: { stack: ['orders'] },
      profile: { stack: ['profile'] },
    };
    this.setState({ ...this.init(), demoOpen: true, notif: this.state.notif, ...P[k], dir: 'fade' });
  }
  copy(v) {
    try {
      navigator.clipboard && navigator.clipboard.writeText(v).catch(() => {});
    } catch (e) {}
    this.toast('Copied');
  }

  back = () =>
    this.setState((s) =>
      s.stack.length > 1 ? { stack: s.stack.slice(0, -1), dir: 'back', sheet: null } : null,
    );
  skipOnboard = () => this.nav('phone');
  nextSlide = () =>
    this.state.slide < 2 ? this.setState({ slide: this.state.slide + 1 }) : this.nav('phone');
  sDown = (e) => {
    this.sx = e.clientX;
    this.setState({ dragging: true });
  };
  sMove = (e) => {
    if (this.sx == null) return;
    const dx = e.clientX - this.sx;
    const sl = this.state.slide;
    this.setState({ drag: (sl === 0 && dx > 0) || (sl === 2 && dx < 0) ? dx * 0.3 : dx });
  };
  sUp = (e) => {
    if (this.sx == null) return;
    const dx = e.clientX - this.sx;
    this.sx = null;
    let sl = this.state.slide;
    if (dx < -50 && sl < 2) sl++;
    else if (dx > 50 && sl > 0) sl--;
    this.setState({ slide: sl, drag: 0, dragging: false });
  };
  onPhone = (e) => this.setState({ phone: e.target.value.replace(/\D/g, '').slice(0, 11) });
  sendCode = async () => {
    const phone = this.state.phone;
    if (phone.length < 10 || this.state.sending) return;
    this.setState({ sending: true });
    try {
      const res = await api.requestOtp(phone);
      this.setState({ sending: false, code: '', challengeId: res?.challengeId });
      this.nav('otp');
      this.toast('Code sent');
    } catch (e) {
      this.setState({ sending: false });
      this.err(e);
    }
  };
  onCode = async (e) => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 6);
    if (this.state.verifying) return;
    this.setState({ code: v });
    if (v.length !== 6) return;
    this.setState({ verifying: true });
    try {
      const res = await api.verifyOtp(this.state.challengeId, v);
      customerSession.set({
        token: res.token,
        refreshToken: res.refreshToken,
        user: res.user,
        expiresAt: res.expiresAt,
      });
      this._hadSession = true;
      this.setState({ verifying: false, code: '', stack: ['notify'], dir: 'fwd' });
      this.reloadData().catch((e) => this.err(e));
      this.listen();
    } catch (err) {
      this.setState({ verifying: false, code: '' });
      this.err(err);
    }
  };
  resend = async () => {
    try {
      const res = await api.requestOtp(this.state.phone);
      this.setState({ challengeId: res?.challengeId });
      this.toast('New code sent');
    } catch (e) {
      this.err(e);
    }
  };
  goConnect = () => this.setState({ sheet: 'soon' });
  goUpload = () => this.nav('coverage');
  soonUpload = () => {
    this.setState({ sheet: null });
    this.nav('coverage');
  };
  goMethod = () => this.nav('method');
  askNotif = () => this.setState({ notifAsk: true });
  notifAllow = () => {
    this.setState({ notifAsk: false, notifOn: true });
    this.toast('Notifications turned on');
    this.later(() => this.setState({ stack: ['method'], dir: 'fwd' }), 500);
  };
  notifDeny = () => this.setState({ notifAsk: false, stack: ['method'], dir: 'fwd' });
  goHome = () => this.setRoot('home');
  goProfile = () => this.setRoot('profile');
  cxStart = () =>
    this.setState((s) => ({ connectPhase: 'phone', cxPhone: s.cxPhone || s.phone || '', cxCode: '' }));
  onCxPhone = (e) => this.setState({ cxPhone: e.target.value.replace(/\D/g, '').slice(0, 11) });
  cxSend = () => {
    if ((this.state.cxPhone || '').length < 10) {
      this.toast('Enter your ' + this.PN[this.state.connectTarget] + ' number');
      return;
    }
    const k = this.state.connectTarget;
    api
      .requestPlatformOtp(k, this.state.cxPhone)
      .then((res) => {
        this.setState({ connectPhase: 'otp', cxCode: '', cxChallenge: res?.challengeId });
        this.toast(this.PN[k] + ' sent you a code');
      })
      .catch((e) => this.err(e));
  };
  cxBack = () => this.setState({ connectPhase: 'phone', cxCode: '' });
  cxResend = () =>
    api
      .requestPlatformOtp(this.state.connectTarget, this.state.cxPhone)
      .then((res) => {
        this.setState({ cxChallenge: res?.challengeId });
        this.toast('New code sent');
      })
      .catch((e) => this.err(e));
  onCxCode = (e) => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 6);
    this.setState({ cxCode: v });
    if (v.length === 6) setTimeout(() => this.doConnect(), 350);
  };
  doConnect = async () => {
    const k = this.state.connectTarget;
    if (this.state.connectPhase === 'loading') return;
    this.setState({ connectPhase: 'loading' });
    try {
      await api.connectPlatform(k, { challengeId: this.state.cxChallenge, code: this.state.cxCode || '' });
      await this.reloadData();
    } catch (e) {
      this.setState({ connectPhase: 'otp', cxCode: '' });
      this.err(e);
      return;
    }
    this.setState({ connectPhase: 'success' });
    this.later(() => {
      const ret = this.state.connectReturn,
        n = this.cartsFor(k).length;
      this.setState((s) => ({
        connected: { ...s.connected, [k]: true },
        sheet: null,
        ...(ret === 'home' ? { stack: ['home'], dir: 'fade', cat: 'All' } : {}),
      }));
      this.toast(
        ret === 'home'
          ? n + ' cart' + (n === 1 ? '' : 's') + ' found on ' + this.PN[k]
          : this.PN[k] + ' connected',
      );
    }, 1300);
  };
  skipSplash = () => {
    clearTimeout(this.splashT);
    this.splashT = null;
    this.setState({ stack: [this.afterSplash()], dir: 'fade' });
  };
  openAddrForm = () =>
    this.setState({ addrForm: true, newKind: 'Work', newLabel: '', newLine: '', newNote: '' });
  cancelAddr = () => this.setState({ addrForm: false });
  onNewLabel = (e) => this.setState({ newLabel: e.target.value });
  onNewLine = (e) => this.setState({ newLine: e.target.value });
  onNewNote = (e) => this.setState({ newNote: e.target.value });
  saveAddr = () => {
    const s = this.state;
    if (s.newLine.trim().length < 4) {
      this.toast('Enter a street address');
      return;
    }
    const label = s.newKind === 'Other' ? s.newLabel.trim() || 'Other' : s.newKind;
    const key = 'a' + Date.now();
    this.setState({
      addrs: {
        ...s.addrs,
        [key]: { label, line: s.newLine.trim() + (s.newNote.trim() ? ' · ' + s.newNote.trim() : '') },
      },
      address: key,
      addrForm: false,
      sheet: null,
    });
    this.toast('Delivering to ' + label);
    api.saveAddress({ kind: s.newKind, label, line: s.newLine.trim(), note: s.newNote.trim() }).then(
      (saved) => {
        // Swap the temporary key for the saved address id.
        if (!saved?.id || saved.id === key) return;
        this.setState((st) => {
          const { [key]: a, ...rest } = st.addrs;
          return a ? { addrs: { ...rest, [saved.id]: a }, address: st.address === key ? saved.id : st.address } : {};
        });
      },
      (e) => this.err(e),
    );
  };
  closeSheet = () => {
    if (['soon', 'fee', 'cancel'].includes(this.state.sheet)) {
      this.setState({ sheet: null });
      return;
    }
    if (
      this.state.sheet === 'connect' &&
      (this.state.connectPhase === 'loading' || this.state.connectPhase === 'success')
    )
      return;
    if (this.state.sheet === 'connect') this.setState({ cxCode: '' });
    this.setState({ sheet: null, addrForm: false });
  };
  pickShot = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/png,image/jpeg,image/webp';
    input.onchange = () => {
      const f = input.files && input.files[0];
      if (!f) return;
      if (!/^image\/(png|jpeg|webp)$/.test(f.type)) {
        this.toast('Use a PNG, JPG or WebP screenshot');
        return;
      }
      this.shotFile = f;
      if (this.state.shotImg) URL.revokeObjectURL(this.state.shotImg);
      this.setState({ shot: true, shotImg: URL.createObjectURL(f) });
    };
    input.click();
  };
  clearShot = () => this.setState({ shot: false });
  getDiscount = () => {
    this.setState({ shotTime: this.nowLabel().replace('Today, ', '') });
    this.nav('reading', 'fade');
    api.readScreenshot({ file: this.shotFile }).then(({ result, cart, branch, storeName }) => {
      if (this.top() !== 'reading') return;
      if (cart) this.CARTS = { ...this.CARTS, shot: cart };
      if (result === 'clear') {
        this.setState({ cc: this.ccInit() });
        this.replaceTop('checkcart');
      } else if (result === 'branch') {
        this.setState({ branch });
        this.replaceTop('branch');
      } else if (result === 'notonwiz') {
        this.setState({ notOnStore: storeName || '' });
        this.replaceTop('notonwiz');
      } else if (result === 'review') this.replaceTop('review');
      else this.replaceTop('unreadable');
    }, () => this.replaceTop('unreadable'));
  };
  retryShot = () => this.setState((s) => ({ shot: false, stack: s.stack.slice(0, -1), dir: 'back' }));
  quoteCheckout = () => {
    this.setState({ cartId: 'shot', shotAdded: true });
    this.nav('checkout');
  };
  quoteSave = () => {
    const id = this.CARTS.shot && this.CARTS.shot.id;
    if (id) api.saveCart(id).catch((e) => this.err(e));
    this.setState({ shotAdded: true });
    this.setRoot('home');
    this.toast('Saved to your carts');
  };
  pDown = (e) => {
    if (e.currentTarget.scrollTop > 0 || this.state.refreshing) return;
    this.py = e.clientY;
    this.pulled = false;
  };
  pMove = (e) => {
    if (this.py == null) return;
    const dy = e.clientY - this.py;
    if (dy > 6) {
      this.pulled = true;
      this.setState({ pull: Math.min(90, dy * 0.5) });
    }
  };
  pUp = () => {
    if (this.py == null) return;
    this.py = null;
    if (this.pulled) {
      this.suppress = true;
      setTimeout(() => (this.suppress = false), 80);
    }
    if (this.state.pull >= 50) this.refresh();
    else this.setState({ pull: 0 });
  };
  refresh = () => {
    this.setState({ refreshing: true, pull: 0 });
    api
      .refreshCarts()
      .then(() => this.reloadData())
      .then(
        () => {
          this.setState({ refreshing: false });
          this.toast('Your carts are up to date');
        },
        (e) => {
          this.setState({ refreshing: false });
          this.err(e);
        },
      );
  };
  checkCover = () => {
    const a = this.state.addrs[this.state.address];
    if (!a) {
      this.setState({ sheet: 'address' });
      return;
    }
    if (this.state.covChecking) return;
    this.setState({ covChecking: true });
    api.checkCoverage(a.line).then(
      ({ covered }) => {
        this.setState({ covChecking: false });
        this.nav(covered ? 'upload' : 'nocover');
      },
      (e) => {
        this.setState({ covChecking: false });
        this.err(e);
      },
    );
  };
  notifyArea = () => {
    const ar = this.areaOf();
    this.setState((s) => ({ notified: { ...s.notified, [ar]: true } }));
    this.toast("We'll tell you when we reach " + ar);
    api.joinWaitlist({ kind: 'area', value: ar }).catch(() => {});
  };
  otherAddr = () => this.setState((s) => ({ stack: s.stack.slice(0, -1), dir: 'back', sheet: 'address' }));
  areaOf() {
    const l = (this.state.addrs[this.state.address] || { line: '' }).line;
    return l.split(',').pop().split('·')[0].trim();
  }
  ccQuote = () => {
    if (!this.state.cc.some((x) => x.on)) {
      this.toast('Keep at least one item');
      return;
    }
    this.setState({ shotAdded: true });
    this.nav('quote');
  };
  branchOk = () => {
    this.setState({ cc: this.ccInit() });
    this.replaceTop('checkcart');
  };
  notifyStore = () => {
    const name = this.state.notOnStore || 'this store';
    this.setState((s) => ({ notified: { ...s.notified, ['store_' + name]: true } }));
    this.toast("We'll tell you when " + name + ' joins');
    api.joinWaitlist({ kind: 'store', value: name }).catch(() => {});
  };
  openFee = () => this.setState({ sheet: 'fee' });
  goIssue = () => {
    this.setState((s) => ({ stack: [...s.stack, 'issue'], dir: 'fwd', banner: null }));
    const o = this.issueOrder();
    if (o)
      api.issueOptions(o.key).then(
        (r) => this.setState({ issueOpts: (r && r.options) || [] }),
        (e) => this.err(e),
      );
  };
  chooseRepl = () => {
    if (this.state.issueOpt == null) {
      this.toast('Pick a replacement first');
      return;
    }
    this.setState({ issueMode: 'swap', issueResponded: true });
    this.nav('issueSum');
  };
  removeItem = () => {
    this.setState({ issueMode: 'remove', issueResponded: true });
    this.nav('issueSum');
  };
  askCancel = () => this.setState({ sheet: 'cancel' });
  confirmCancel = () => {
    const o = this.state.orders.find((x) => x.key === this.state.orderKey) || this.issueOrder();
    if (!o) return;
    this.doCancel(o.key);
    this.showBanner({
      title: 'Order cancelled',
      body: 'Your refund is being sent back via Nova Pay.',
      orderKey: o.key,
    });
  };
  onChat = (e) => this.setState({ chatText: e.target.value });
  chatKey = (e) => {
    if (e.key === 'Enter') this.sendChat();
  };
  sendChat = () => {
    const t = this.state.chatText.trim();
    if (!t) return;
    this.setState((s) => ({ chat: [...s.chat, { me: true, text: t }], chatText: '' }));
    const o = this.issueOrder();
    api.sendIssueMessage(o ? o.key : null, t).then(
      ({ reply }) => reply && this.setState((s) => ({ chat: [...s.chat, { me: false, text: reply }] })),
      (e) => this.err(e),
    );
  };
  shotForOrder = () => {
    this.setState({ shot: false, issueResponded: true });
    this.nav('upload');
    const o = this.issueOrder();
    this.toast(o ? 'New screenshot will be attached to ' + o.key : 'Upload a new screenshot');
  };
  sumConfirm = () => {
    const c = this.sumCalc(),
      o = this.issueOrder();
    if (!o) return;
    if (c.eff > 0) {
      api.requestTopup(o.key, c.eff).then(
        (top) => {
          this.setState({ top, topLeft: top.secondsLeft || 600, topPhase: 'waiting' });
          this.nav('topup');
          this.showBanner({
            title: 'Pay ' + this.fmt(c.eff) + ' to complete your order',
            body: 'Send it to your Nova Pay top-up account.',
            topup: true,
          });
        },
        (e) => this.err(e),
      );
    } else if (c.eff < 0)
      this.resolveIssue(o.key, { name: c.name, price: c.price, diff: c.eff, paid: 0 }, -c.eff, {
        title: 'Order updated',
        body: "We'll refund " + this.fmt(-c.eff) + ' to your bank via Nova Pay.',
      });
    else this.resolveIssue(o.key, { name: c.name, price: c.price, diff: 0, paid: 0 }, 0, null);
  };
  copyTopAcct = () => this.copy((this.state.top && this.state.top.acct) || '');
  topSent = () => {
    this.setState({ topPhase: 'confirming' });
    const o = this.issueOrder();
    api.confirmTopup(o ? o.key : null, Math.max(this.sumCalc().eff, 0)).then(
      () => this.top() === 'topup' && this.setState({ topPhase: 'received' }),
      (e) => {
        this.setState({ topPhase: 'waiting' });
        this.err(e);
      },
    );
  };
  topContinue = () => {
    const c = this.sumCalc(),
      o = this.issueOrder();
    if (o)
      this.resolveIssue(o.key, { name: c.name, price: c.price, diff: c.eff, paid: c.eff }, 0, {
        title: 'Top-up received',
        body: 'Your order is updated and back on track.',
      });
  };
  topRemove = () => {
    const o = this.issueOrder(),
      base = this.sumCalc().base;
    if (o)
      this.resolveIssue(o.key, { name: null, diff: -base, paid: 0 }, base, {
        title: 'Item removed',
        body: this.fmt(base) + ' refund on the way via Nova Pay.',
      });
  };
  refundNoRider = () => {
    const k = this.state.orderKey;
    this.doCancel(k, 'Order cancelled. No rider was available.');
    this.showBanner({
      title: 'Refund on the way',
      body: 'Your refund is being sent back via Nova Pay.',
      orderKey: k,
    });
  };
  reportRider = () => this.toast('Thanks. Our team will call you within 10 minutes.');
  openReport = () => {
    this.setState({ rp: { step: 1, kind: null, items: {}, photos: 0, res: 'Refund' } });
    this.nav('report');
  };
  setRp(f) {
    this.setState((s) => ({ rp: { ...s.rp, ...f(s.rp) } }));
  }
  rpBack = () => {
    const r = this.state.rp;
    if (r.step > 1 && r.step < 5)
      this.setRp((x) => ({ step: x.step === 4 && x.kind === 'Never arrived' ? 1 : x.step - 1 }));
    else this.back();
  };
  rpNeedPhoto() {
    const k = this.state.rp.kind;
    return k === 'Wrong item' || k === 'Damaged or spilled';
  }
  rpNext = () => {
    const r = this.state.rp;
    if (r.step === 2 && !Object.values(r.items).some(Boolean)) {
      this.toast('Select at least one item');
      return;
    }
    if (r.step === 3 && this.rpNeedPhoto() && r.photos < 1) {
      this.toast('Add a photo to continue');
      return;
    }
    if (r.step === 4) {
      const o = this.state.orders.find((x) => x.key === this.state.orderKey);
      api
        .reportProblem(o ? o.key : null, {
          kind: r.kind,
          items: Object.keys(r.items).filter((i) => r.items[i]).map(Number),
          photos: r.photos,
          resolution: r.res,
        })
        .catch((e) => this.err(e));
    }
    this.setRp((x) => ({ step: x.step + 1 }));
  };
  addPhoto = () => this.setRp((x) => ({ photos: Math.min(4, x.photos + 1) }));
  openCart(id) {
    if (this.suppress) return;
    this.setState({ cartId: id });
    this.nav('cart');
  }
  goCheckout = () => this.nav('checkout');
  openAddress = () => this.setState({ sheet: 'address' });
  openNova = () => this.setState({ sheet: 'nova' });
  // Creates the order (re-quoted for the delivery address) and opens the
  // transfer screen with its account details.
  startPay = async () => {
    if (this.state.starting) return;
    const id = this.state.cartId,
      c = this.CARTS[id];
    this.setState({ starting: true });
    try {
      const pay = await api.startOrder({ cartId: c.id || id, addressId: this.state.address }, this.idemKey(id));
      this.CARTS = { ...this.CARTS, [id]: { ...this.CARTS[id], orderNo: pay.orderNo, ref: pay.ref, acct: pay.acct } };
      this.setState({ starting: false, payLeft: pay.secondsLeft || 1800, payPhase: 'waiting' });
      this.nav('pay');
    } catch (e) {
      this.setState({ starting: false });
      this.err(e);
    }
  };
  copyAcct = () => this.copy(this.CARTS[this.state.cartId].acct);
  copyAmount = () => this.copy(String(this.cartView(this.state.cartId).oursN));
  iSent = () => {
    this.setState({ payPhase: 'confirming' });
    const cart = this.cartView(this.state.cartId),
      raw = this.CARTS[this.state.cartId];
    api
      .confirmPayment({ cartId: cart.id, orderNo: raw.orderNo, ref: raw.ref, amount: cart.oursN })
      .then(() => api.order(raw.orderNo))
      .then(
        (o) => {
          if (this.top() !== 'pay') return;
          const id = this.state.cartId;
          if (this.idem) delete this.idem[id];
          this.setState((s) => ({
            orders: [o, ...s.orders.filter((x) => x.key !== o.key)],
            used: { ...s.used, [id]: true },
            orderKey: o.key,
            payPhase: 'waiting',
            stack: ['home', 'paid'],
            dir: 'fade',
          }));
        },
        (e) => {
          this.setState({ payPhase: 'waiting' });
          this.err(e);
        },
      );
  };
  cancelOrder = () => {
    const c = this.CARTS[this.state.cartId];
    if (c && c.orderNo) api.cancelOrder(c.orderNo).catch((e) => this.err(e));
    if (this.idem) delete this.idem[this.state.cartId];
    this.setRoot('home');
    this.toast('Order cancelled');
  };
  retryPay = () => {
    const id = this.state.cartId,
      c = this.CARTS[id];
    api.retryPayment(c.orderNo).then(
      (pay) => {
        this.CARTS = { ...this.CARTS, [id]: { ...this.CARTS[id], ref: pay.ref || c.ref, acct: pay.acct || c.acct } };
        this.setState({ payLeft: pay.secondsLeft || 1800, payPhase: 'waiting' });
      },
      (e) => this.err(e),
    );
  };
  trackOrder(key) {
    this.setState({ orderKey: key, stack: ['home', 'tracking'], dir: 'fwd', banner: null });
    this.refreshOrder(key);
  }
  trackCurrent = () => this.trackOrder(this.state.orderKey);
  trackDetail = () => this.nav('tracking');
  openDetail = () => this.nav('orderDetail');
  callRider = () =>
    api.callRider(this.state.orderKey).then(
      (res) => {
        if (res && res.phone) window.location.href = 'tel:' + res.phone;
        else this.toast("Couldn't reach your rider. Try again.");
      },
      (e) => this.err(e),
    );
  getHelp = () => this.toast('Opening WhatsApp support…');
  bannerTap = () => {
    const b = this.state.banner;
    if (!b) return;
    if (b.issue) {
      this.setState({ banner: null, orderKey: b.orderKey, stack: ['home', 'tracking'] });
      this.goIssue();
      return;
    }
    if (b.topup) {
      this.setState({ banner: null });
      return;
    }
    if (b.quote) this.setState({ banner: null, stack: ['home', 'quote'], dir: 'fwd' });
    else if (b.orderKey) this.trackOrder(b.orderKey);
  };
  toggleNotif = () => {
    this.setState((s) => ({ notif: !s.notif }));
    api.updatePreferences({ orderUpdates: this.state.notif }).catch((e) => this.err(e));
  };
  togglePromo = () => {
    this.setState((s) => ({ promos: !s.promos }));
    api.updatePreferences({ promotions: this.state.promos }).catch((e) => this.err(e));
  };
  logout = () => {
    const ses = customerSession.get();
    api.logout(ses?.refreshToken, ses?.token).catch(() => {});
    this._hadSession = false;
    customerSession.clear();
    this.signedOut();
    this.reloadData().catch(() => {});
  };
  toggleDemo = () => this.setState((s) => ({ demoOpen: !s.demoOpen }));
  resetDemo = () => {
    this.clearTimers();
    this.setState({ ...this.init(), demoOpen: true });
  };
  expireTimer = () => this.setState({ payLeft: 5 });

  renderVals() {
    if (!window.__wzTick)
      window.__wzTick = setInterval(() => window.__wzSelf && window.__wzSelf.tick(), 1000);
    window.__wzSelf = this;
    const s = this.state,
      top = this.top(),
      C = this.CARTS,
      O = '#F2622E';
    const on = {};
    [
      'splash',
      'onboard',
      'phone',
      'otp',
      'notify',
      'method',
      'connect',
      'upload',
      'reading',
      'quote',
      'review',
      'unreadable',
      'home',
      'cart',
      'checkout',
      'pay',
      'paid',
      'tracking',
      'orders',
      'orderDetail',
      'profile',
      'coverage',
      'nocover',
      'checkcart',
      'notonwiz',
      'branch',
      'issue',
      'issueSum',
      'topup',
      'report',
    ].forEach((k) => (on[k] = top === k));
    const anim =
      s.dir === 'back'
        ? 'wzBack .34s cubic-bezier(.2,.7,.2,1) both'
        : s.dir === 'fwd'
          ? 'wzFwd .34s cubic-bezier(.2,.7,.2,1) both'
          : 'wzFade .28s ease both';
    const seg = (sel) => ({
      bg: sel ? '#fff' : 'transparent',
      fg: sel ? '#1E1E1E' : '#8A8784',
      sh: sel ? '0 1px 3px rgba(0,0,0,.1)' : 'none',
    });
    const phoneFmt = s.phone ? s.phone.replace(/^0/, '').replace(/(\d{3})(\d{3})(\d+)/, '$1 $2 $3') : '';

    const platforms = this.platformIds().map((k) => {
        const con = !!s.connected[k];
        return {
          key: k,
          name: this.PN[k],
          initials: this.PN[k][0],
          ...(this.LOGO[k] || {}),
          desc: this.DESC[k],
          pill: con ? 'Connected' : 'Connect',
          pillBg: con ? '#E6F3EB' : '#1E1E1E',
          pillFg: con ? '#2F7A50' : '#fff',
          open: () => (con ? this.toast(this.PN[k] + ' is already connected') : this.openConnect(k, 'home')),
        };
      });
    const profApps = this.platformIds().map((k) => {
        const con = !!s.connected[k],
          n = this.cartsFor(k).length;
        return {
          name: this.PN[k],
          initials: this.PN[k][0],
          ...(this.LOGO[k] || {}),
          statusText: 'Linking coming soon · use screenshots',
          statusColor: '#8A8784',
          btnLabel: s.notified['app_' + k] ? 'Notified' : 'Notify me',
          btnBg: '#fff',
          btnFg: '#1E1E1E',
          btnBorder: '1.5px solid #E6E3DF',
          toggle: () => {
            this.setState((st) => ({ notified: { ...st.notified, ['app_' + k]: true } }));
            this.toast("We'll tell you when " + this.PN[k] + ' linking is ready');
            api.joinWaitlist({ kind: 'platform', value: k }).catch(() => {});
          },
        };
      });
    const ct = s.connectTarget,
      cn = this.cartsFor(ct).length;
    const cxOk = (s.cxPhone || '').length >= 10;
    const cs = {
      phone: s.connectPhase === 'phone',
      otp: s.connectPhase === 'otp',
      phoneBd: cxOk ? '#5DAA7D' : '#F2622E',
      sendBg: cxOk ? '#F2622E' : '#F5B8A0',
      phoneFmt: (s.cxPhone || '').replace(/^0/, '').replace(/(\d{3})(\d{3})(\d+)/, '$1 $2 $3'),
      boxes: [0, 1, 2, 3, 4, 5].map((i) => ({
        ch: (s.cxCode || '')[i] || '',
        bd: (s.cxCode || '').length === 6 ? '#5DAA7D' : i === (s.cxCode || '').length ? O : 'transparent',
      })),
      name: this.PN[ct] || '',
      initials: (this.PN[ct] || ' ')[0],
      ...(this.LOGO[ct] || {}),
      idle: s.connectPhase === 'idle',
      loading: s.connectPhase === 'loading',
      success: s.connectPhase === 'success',
      foundText: cn + ' cart' + (cn === 1 ? '' : 's') + ' found',
    };

    // The picked screenshot, shown in the phone frame.
    const shotV = {
      img: s.shotImg ? 'url(' + s.shotImg + ')' : 'none',
      hasImg: !!s.shotImg,
      store: '',
      blur: 'none',
      lines: [],
      showTotal: false,
      cropped: false,
    };
    const shotSegs = [];
    const outcomeSegs = [];

    const avail = Object.keys(C).filter(
      (id) => !s.used[id] && (id === 'shot' ? s.shotAdded : !!s.uploaded[id]),
    );
    const chips = ['All', 'Korean', 'Nigerian', 'Fast food', 'Grills'].map((c) => {
      const sel = s.cat === c;
      return {
        label: c,
        count: c === 'All' ? avail.length : avail.filter((id) => C[id].cat === c).length,
        bg: sel ? '#FFC83D' : '#F7F6F3',
        weight: sel ? 600 : 400,
        sh: sel ? '0 6px 16px rgba(255,180,0,.35)' : 'none',
        onClick: () => this.setState({ cat: c }),
      };
    });
    const visible = avail
      .filter((id) => s.cat === 'All' || C[id].cat === s.cat)
      .map((id) => ({ ...this.cartView(id), open: () => this.openCart(id) }));
    const connectedApps = [...new Set(avail.map((id) => this.PN[C[id].platform]))].map((label) => ({
      label,
    }));
    const live = s.orders
      .filter((o) => !this.derive(o).done)
      .map((o) => {
        const v = this.orderView(o);
        return { name: v.name, status: v.statusLabel, open: () => this.trackOrder(o.key) };
      });

    const cv = this.cartView(s.cartId);
    const mm = Math.floor(s.payLeft / 60),
      ss = s.payLeft % 60;
    const cur = s.orders.find((o) => o.key === s.orderKey);
    const trk = this.orderView(cur || null);
    const det = trk;

    const createdViews = s.orders.map((o) => this.orderView(o));
    const listSrc = s.ordersTab === 'Active' ? createdViews.filter((v) => v.active) : createdViews.filter((v) => v.done);
    const orderList = listSrc.map((v) => ({
      name: v.name,
      date: v.date,
      total: v.total,
      ref: v.ref,
      statusLabel: v.statusLabel,
      chipBg: v.chipBg,
      chipFg: v.chipFg,
      open: () => {
        this.setState({ orderKey: v.key });
        this.nav('orderDetail');
      },
    }));
    const orderTabs = ['Active', 'Past'].map((t) => ({
      label: t,
      weight: s.ordersTab === t ? 600 : 400,
      ...seg(s.ordersTab === t),
      onClick: () => this.setState({ ordersTab: t }),
    }));

    const savingsN =
      this.DATA.savingsTotal != null
        ? this.DATA.savingsTotal
        : createdViews.filter((v) => v.delivered).reduce((a, v) => a + v.saveN, 0);
    const navDefs = [
      ['home', 'Home', 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z'],
      ['orders', 'Orders', 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6'],
      ['profile', 'Profile', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6'],
    ];
    const navItems = navDefs.map(([k, l, d]) => ({
      label: l,
      d,
      color: top === k ? '#1E1E1E' : '#B5B2AE',
      weight: top === k ? 600 : 400,
      onClick: () => this.setRoot(k),
    }));
    const addresses = Object.keys(s.addrs).map((k) => ({
      ...s.addrs[k],
      line: s.addrs[k].line,
      ring: s.address === k ? O : '#E6E3DF',
      dot: s.address === k ? O : 'transparent',
      onClick: () => {
        this.setState({ address: k, sheet: null });
        this.toast('Delivering to ' + s.addrs[k].label);
      },
    }));
    const addrLabels = ['Work', 'Family', 'Other'].map((k) => ({
      label: k,
      bg: s.newKind === k ? '#FFF1C7' : '#fff',
      bd: s.newKind === k ? '#FFC83D' : '#E6E3DF',
      onClick: () => this.setState({ newKind: k }),
    }));
    if (top === 'splash' && !this.splashT)
      this.splashT = setTimeout(() => {
        this.splashT = null;
        if (this.top() === 'splash') this.setState({ stack: [this.afterSplash()], dir: 'fade' });
      }, 3300);
    const J = (label, k) => ({ label, go: () => this.jump(k) });
    const demoGroups = [
      {
        title: 'Onboarding',
        items: [
          J('Splash', 'splash'),
          J('Welcome', 'onboard'),
          J('Phone', 'phone'),
          J('Code', 'otp'),
          J('Notifications', 'notify'),
          J('Cart method', 'method'),
        ],
      },
      {
        title: 'Screenshot',
        items: [J('Coverage check', 'coverage'), J('Upload', 'upload')],
      },
      {
        title: 'Shop and pay',
        items: [J('Home', 'home'), J('Cart', 'cart'), J('Checkout', 'checkout'), J('Rainy day', 'rain')],
      },
      { title: 'Account', items: [J('Orders', 'orders'), J('Profile', 'profile')] },
    ];
    const iss = this.issueOrder(),
      il = s.issueLeft,
      itm = Math.floor(il / 60) + ':' + String(il % 60).padStart(2, '0');
    const sc = this.sumCalc();
    const iv = {
      store: iss ? iss.name : '',
      key: iss ? iss.key : '',
      timerText: s.issueResponded ? 'Responded' : 'Respond in ' + itm,
      timerBg: s.issueResponded ? '#E6F3EB' : il < 60 ? '#FDE3D8' : '#FFE7B3',
      timerFg: s.issueResponded ? '#2F7A50' : il < 60 ? '#B5321C' : '#7A4B00',
      sysText: iss ? sc.item + ' (' + parseInt(sc.itemQty || '1') + ") isn't available at " + iss.name + '.' : '',
      placeholder: 'Message ' + (iss ? iss.name : 'the store'),
      opts: s.issueOpts.map(([n, pr], i) => {
        const d = pr - sc.base,
          sel = s.issueOpt === i;
        return {
          name: n,
          price: this.fmt(pr),
          diffText:
            Math.abs(d) < 100
              ? this.fmt(d) + " more · we'll cover it"
              : d < 0
                ? this.fmt(-d) + ' less than ' + sc.item.toLowerCase()
                : this.fmt(d) + ' more',
          diffColor: d < 0 || Math.abs(d) < 100 ? '#2F7A50' : '#B06A00',
          bd: sel ? O : '#EEEBE7',
          bd2: sel ? O : '#D6D2CD',
          dot: sel ? O : 'transparent',
          pick: () => this.setState({ issueOpt: i }),
        };
      }),
      chat: s.chat.map((m) => ({
        text: m.text,
        justify: m.me ? 'flex-end' : 'flex-start',
        bg: m.me ? '#1E1E1E' : '#fff',
        fg: m.me ? '#fff' : '#1E1E1E',
        bd: m.me ? '#1E1E1E' : '#EEEBE7',
        radius: m.me ? '18px 18px 6px 18px' : '18px 18px 18px 6px',
      })),
      chooseBg: s.issueOpt == null ? '#F5B8A0' : O,
      chooseLabel:
        s.issueOpt == null || !s.issueOpts[s.issueOpt] ? 'Choose replacement' : 'Choose ' + s.issueOpts[s.issueOpt][0],
    };
    const is = {
      oldLine: sc.itemQty + ' ' + sc.item,
      oldPrice: this.fmt(sc.base),
      hasNew: sc.swap,
      newName: sc.name || '',
      newPrice: this.fmt(sc.price),
      diff:
        sc.eff === 0
          ? sc.waived
            ? this.fmt(sc.diff) + ' covered'
            : '₦0'
          : (sc.eff > 0 ? '+' : '−') + this.fmt(Math.abs(sc.eff)),
      diffColor: sc.eff > 0 ? '#B06A00' : '#2F7A50',
      oldTotal: this.fmt(sc.old),
      newTotal: this.fmt(sc.old + sc.eff),
      waived: sc.waived,
      less: sc.eff < 0,
      headline:
        sc.eff > 0
          ? 'Pay ' + this.fmt(sc.eff) + ' more to continue'
          : sc.eff < 0
            ? "We'll refund " + this.fmt(-sc.eff)
            : 'No change in price',
      sub:
        sc.eff > 0
          ? 'Your new total is ' + this.fmt(sc.old + sc.eff) + '.'
          : sc.eff < 0
            ? 'Your new total is ' +
              this.fmt(sc.old + sc.eff) +
              ". We'll refund " +
              this.fmt(-sc.eff) +
              ' to your bank via Nova Pay.'
            : 'Your order is updated.',
      cta: sc.eff > 0 ? 'Pay ' + this.fmt(sc.eff) : sc.eff < 0 ? 'Confirm change' : 'Continue',
    };
    const tl = s.topLeft;
    const tpd = s.top || {};
    const tp = {
      amount: this.fmt(Math.max(sc.eff, 0)),
      acct: String(tpd.acct || '').replace(/(\d{3})(\d{3})(\d+)/, '$1 $2 $3'),
      key: iss ? iss.key : '',
      ref: tpd.ref || '',
      timer: String(Math.floor(tl / 60)).padStart(2, '0') + ':' + String(tl % 60).padStart(2, '0'),
      timerColor: tl < 60 ? '#D9452B' : '#1E1E1E',
      waiting: s.topPhase === 'waiting',
      confirming: s.topPhase === 'confirming',
      received: s.topPhase === 'received',
      expired: s.topPhase === 'expired',
    };
    const rpS = s.rp,
      rpOrder = this.orderView(cur || null),
      needPh = this.rpNeedPhoto();
    const rpItemsOk = Object.values(rpS.items).some(Boolean),
      rpOk = rpS.step === 2 ? rpItemsOk : rpS.step === 3 ? !needPh || rpS.photos > 0 : true;
    const rp = {
      s1: rpS.step === 1,
      s2: rpS.step === 2,
      s3: rpS.step === 3,
      s4: rpS.step === 4,
      s5: rpS.step === 5,
      stepText: rpS.step < 5 ? 'Step ' + rpS.step + ' of 4' : '',
      kind: rpS.kind || '',
      kinds: this.KINDS.map((k) => ({
        label: k,
        pick: () => this.setRp(() => ({ kind: k, step: k === 'Never arrived' ? 4 : 2 })),
      })),
      items: rpOrder.items.map((it, i) => {
        const on2 = !!rpS.items[i];
        return {
          qty: it.qty,
          name: it.name,
          price: it.price,
          bd: on2 ? O : '#E6E3DF',
          boxBd: on2 ? O : '#D6D2CD',
          boxBg: on2 ? O : '#fff',
          toggle: () => this.setRp((x) => ({ items: { ...x.items, [i]: !x.items[i] } })),
        };
      }),
      photos: Array.from({ length: rpS.photos }, (_, i) => ({
        bg: ['#FFC83D', '#5DAA7D', '#F2622E', '#1E1E1E'][i],
      })),
      photoNote: needPh
        ? 'Required for damaged or wrong items. Show the item and the packaging.'
        : 'Optional, but it helps us sort it out faster.',
      res: [
        ['Refund', 'Money back via Nova Pay'],
        ['Replace', 'We send the item again'],
      ].map(([l, n]) => {
        const sel = rpS.res === l;
        return {
          label: l,
          note: n,
          bd: sel ? O : '#EEEBE7',
          bd2: sel ? O : '#D6D2CD',
          dot: sel ? O : 'transparent',
          pick: () => this.setRp(() => ({ res: l })),
        };
      }),
      confirm:
        rpS.res === 'Refund'
          ? "We'll review it within 30 minutes. If approved, your refund is sent back via Nova Pay."
          : "We'll arrange a replacement from " + rpOrder.name + ' within 60 minutes.',
      caseId: '#' + rpOrder.key + '-C1',
      showNext: rpS.step >= 2 && rpS.step <= 4,
      nextLabel: rpS.step === 4 ? 'Submit report' : 'Next',
      nextBg: rpOk ? O : '#F5B8A0',
    };
    const ccItems = (s.cc || this.ccInit()).map((x, i) => {
      const it = C.shot.items[i],
        u = it[3] / parseInt(it[0]);
      const upd2 = (f) =>
        this.setState((st) => ({
          cc: (st.cc || this.ccInit()).map((y, j) => (j === i ? { ...y, ...f(y) } : y)),
        }));
      return {
        name: it[1],
        unit: this.fmt(u),
        q: x.q,
        op: x.on ? 1 : 0.4,
        bd: x.on ? '#E6E3DF' : '#F1EFEC',
        boxBd: x.on ? O : '#D6D2CD',
        boxBg: x.on ? O : '#fff',
        toggle: () => upd2((y) => ({ on: !y.on })),
        inc: () => upd2((y) => ({ q: Math.min(9, y.q + 1), on: true })),
        dec: () => upd2((y) => ({ q: Math.max(1, y.q - 1) })),
      };
    });
    const ccTotal = this.fmt(
      (s.cc || this.ccInit()).reduce(
        (a, x, i) => a + (x.on ? (C.shot.items[i][3] / parseInt(C.shot.items[i][0])) * x.q : 0),
        0,
      ),
    );
    const area = this.areaOf();
    const extra = {
      iv,
      is,
      tp,
      rp,
      ccItems,
      ccTotal,
      ccBranch: C.shot.addr,
      branchV: {
        store: C.shot.name,
        to: C.shot.addr,
        from: s.branch ? s.branch.from + (s.branch.fromKm != null ? ' · ' + s.branch.fromKm + ' km' : '') : '',
        text:
          'Available from ' +
          C.shot.name +
          (C.shot.addr ? ', ' + C.shot.addr : '') +
          '.' +
          (s.branch && s.branch.from ? ' Your cart was from ' + s.branch.from + '.' : ''),
      },
      ccQuote: this.ccQuote,
      coverCta: s.covChecking ? 'Checking your area…' : 'Continue',
      checkCover: this.checkCover,
      coverArea: area,
      coverList: this.COVER.map((n) => ({ name: n })),
      notifyLabel: s.notified[area] ? "You're on the list" : 'Notify me when you arrive',
      notifyBg: s.notified[area] ? '#5DAA7D' : O,
      notifyArea: this.notifyArea,
      otherAddr: this.otherAddr,
      // The API doesn't suggest nearby stores yet.
      similar: [],
      notOnSub: "We can't price this cart yet.",
      notOnTitle: (s.notOnStore || 'This store') + " isn't on wheez yet",
      notifyStore: this.notifyStore,
      notifyStoreLabel: s.notified['store_' + (s.notOnStore || 'this store')]
        ? "You're on the list"
        : 'Notify me when ' + (s.notOnStore || 'this store') + ' joins',
      notifyStoreBg: s.notified['store_' + (s.notOnStore || 'this store')] ? '#5DAA7D' : O,
      branchOk: this.branchOk,
      rain: s.rain,
      eta: s.rain ? '60–80 min' : '45–60 min',
      openFee: this.openFee,
      prefs: [
        ['contact', 'Contact me to replace it'],
        ['remove', 'Remove it and refund me'],
        ['cancel', 'Cancel the whole order'],
      ].map(([k, l]) => ({
        label: l,
        ring: s.pref === k ? O : '#E6E3DF',
        dot: s.pref === k ? O : 'transparent',
        pick: () => this.setState({ pref: k }),
      })),
      issueTimer: itm,
      goIssue: this.goIssue,
      chooseRepl: this.chooseRepl,
      removeItem: this.removeItem,
      askCancel: this.askCancel,
      confirmCancel: this.confirmCancel,
      chatText: s.chatText,
      onChat: this.onChat,
      chatKey: this.chatKey,
      sendChat: this.sendChat,
      shotForOrder: this.shotForOrder,
      sumConfirm: this.sumConfirm,
      copyTopAcct: this.copyTopAcct,
      topSent: this.topSent,
      topContinue: this.topContinue,
      topRemove: this.topRemove,
      refundNoRider: this.refundNoRider,
      reportRider: this.reportRider,
      stars: [1, 2, 3, 4, 5].map((n) => ({
        label: n + ' stars',
        color: n <= s.rate ? '#FFC83D' : '#E4E1DC',
        pick: () => {
          this.setState({ rate: n });
        },
      })),
      rateDone: s.rate > 0,
      rtagList: this.RTAGS.map((t) => ({
        label: t,
        bd: s.rtags[t] ? O : '#E6E3DF',
        bg: s.rtags[t] ? '#FFF1EB' : '#fff',
        toggle: () => this.setState((st) => ({ rtags: { ...st.rtags, [t]: !st.rtags[t] } })),
      })),
      openReport: this.openReport,
      rpBack: this.rpBack,
      rpNext: this.rpNext,
      addPhoto: this.addPhoto,
      soonUpload: this.soonUpload,
      sheetSoon: s.sheet === 'soon',
      sheetFee: s.sheet === 'fee',
      sheetCancel: s.sheet === 'cancel',
      cancelAmt: (() => {
        const o = s.orders.find((x) => x.key === s.orderKey) || iss;
        return o ? this.orderView(o).total : '';
      })(),
    };
    return {
      ...extra,
      on,
      anim,
      back: this.back,
      segs: [0, 1, 2].map((i) => ({ bg: i <= s.slide ? '#1E1E1E' : 'rgba(30,30,30,.18)' })),
      slideX: 'translateX(calc(' + -s.slide * 33.3333 + '% + ' + s.drag / 3 + 'px))',
      slideTrans: s.dragging ? 'none' : 'transform .42s cubic-bezier(.2,.7,.2,1)',
      obBg: ['#FFC83D', '#5DAA7D', '#FFE9D2'][s.slide],
      slideCta: s.slide < 2 ? 'Next' : 'Start with phone number',
      skipOnboard: this.skipOnboard,
      nextSlide: this.nextSlide,
      sDown: this.sDown,
      sMove: this.sMove,
      sUp: this.sUp,
      phone: s.phone,
      onPhone: this.onPhone,
      phoneOk: s.phone.length >= 10,
      phoneBd: s.phone.length >= 10 ? '#5DAA7D' : '#F2622E',
      phoneNotOk: s.phone.length < 10,
      sendCode: this.sendCode,
      phoneFmt,
      code: s.code,
      onCode: this.onCode,
      verifying: s.verifying,
      resend: this.resend,
      codeBoxes: [0, 1, 2, 3, 4, 5].map((i) => ({
        ch: s.code[i] || '',
        bd: s.code.length === 6 ? '#5DAA7D' : i === s.code.length ? O : s.code[i] ? '#E4C77A' : 'transparent',
      })),
      canBack: s.stack.length > 1,
      goConnect: this.goConnect,
      goUpload: this.goUpload,
      goHome: this.goHome,
      goMethod: this.goMethod,
      askNotif: this.askNotif,
      notifAllow: this.notifAllow,
      notifDeny: this.notifDeny,
      notifAsk: !!s.notifAsk,
      goProfile: this.goProfile,
      ...(() => {
        const bs = (this.DATA.banners || []).filter((b) => b.img);
        return {
          hasPromos: bs.length > 0,
          promos: bs.map((b) => ({
            name: b.name || '',
            bgImg: 'url(' + b.img + ')',
            w: bs.length > 1 ? '300px' : '350px',
            open: () => {
              const l = b.link || '';
              if (/^https?:\/\//.test(l)) {
                window.open(l, '_blank');
                this.toast('Opening ' + l.replace(/^https?:\/\//, ''));
              } else if (['orders', 'profile', 'home'].includes(l)) this.setRoot(l);
              else if (l) this.nav(l);
            },
          })),
        };
      })(),
      platforms,
      profApps,
      cs,
      doConnect: this.doConnect,
      cxStart: this.cxStart,
      cxSend: this.cxSend,
      cxBack: this.cxBack,
      cxResend: this.cxResend,
      cxPhone: s.cxPhone || '',
      cxCode: s.cxCode || '',
      onCxPhone: this.onCxPhone,
      onCxCode: this.onCxCode,
      noShot: !s.shot,
      shot: s.shot,
      pickShot: this.pickShot,
      clearShot: this.clearShot,
      shotV,
      shotSegs,
      outcomeSegs,
      getDiscount: this.getDiscount,
      retryShot: this.retryShot,
      qv: this.cartView('shot'),
      quoteCheckout: this.quoteCheckout,
      quoteSave: this.quoteSave,
      refresh: this.refresh,
      pDown: this.pDown,
      pMove: this.pMove,
      pUp: this.pUp,
      pullH: s.refreshing ? 52 : s.pull,
      pullSpin: s.refreshing ? 'wzspin .8s linear infinite' : 'none',
      pullRot: s.pull * 4,
      pullText: s.refreshing
        ? 'Refreshing your carts…'
        : s.pull >= 50
          ? 'Release to refresh'
          : 'Pull to refresh',
      live,
      connectedApps,
      chips,
      visible,
      cat: s.cat,
      anyCarts: avail.length > 0,
      noCarts: avail.length === 0,
      filteredEmpty: avail.length > 0 && visible.length === 0,
      cv,
      goCheckout: this.goCheckout,
      addr: s.addrs[s.address] || { label: 'Add an address', line: '' },
      openAddress: this.openAddress,
      openNova: this.openNova,
      startPay: this.startPay,
      payActive: s.payPhase !== 'expired',
      payWaiting: s.payPhase === 'waiting',
      payConfirming: s.payPhase === 'confirming',
      payExpired: s.payPhase === 'expired',
      timer: String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0'),
      timerColor: s.payLeft < 60 ? '#D9452B' : '#1E1E1E',
      copyAcct: this.copyAcct,
      copyAmount: this.copyAmount,
      iSent: this.iSent,
      cancelOrder: this.cancelOrder,
      retryPay: this.retryPay,
      trk,
      det,
      trackCurrent: this.trackCurrent,
      trackDetail: this.trackDetail,
      openDetail: this.openDetail,
      callRider: this.callRider,
      getHelp: this.getHelp,
      orderTabs,
      orderList,
      orderListEmpty: orderList.length === 0,
      savings: this.fmt(savingsN),
      notifTrack: s.notif ? '#5DAA7D' : '#E1DED9',
      notifKnob: s.notif ? 23 : 3,
      promoTrack: s.promos ? '#5DAA7D' : '#E1DED9',
      promoKnob: s.promos ? 23 : 3,
      toggleNotif: this.toggleNotif,
      togglePromo: this.togglePromo,
      logout: this.logout,
      showNav: ['home', 'orders', 'profile'].includes(top),
      navItems,
      hasBanner: !!s.banner,
      bannerTitle: s.banner ? s.banner.title : '',
      bannerBody: s.banner ? s.banner.body : '',
      bannerTap: this.bannerTap,
      hasToast: !!s.toast,
      toastText: s.toast || '',
      sheetOpen: !!s.sheet,
      sheetConnect: s.sheet === 'connect',
      sheetAddress: s.sheet === 'address',
      sheetNova: s.sheet === 'nova',
      closeSheet: this.closeSheet,
      addresses,
      addrForm: s.addrForm,
      addrList: !s.addrForm,
      addrTitle: s.addrForm ? 'New address' : 'Deliver to',
      addrLabels,
      addrOther: s.newKind === 'Other',
      newLabel: s.newLabel,
      newLine: s.newLine,
      newNote: s.newNote,
      onNewLabel: this.onNewLabel,
      onNewLine: this.onNewLine,
      onNewNote: this.onNewNote,
      saveAddr: this.saveAddr,
      cancelAddr: this.cancelAddr,
      openAddrForm: this.openAddrForm,
      saveAddrBg: s.newLine.trim().length >= 4 ? '#F2622E' : '#F5B8A0',
      skipSplash: this.skipSplash,
      demoTools: config.demoTools,
      demoOpen: config.demoTools && s.demoOpen,
      demoClosed: config.demoTools && !s.demoOpen,
      ...(() => {
        const u = this.user(),
          first = (u && u.firstName) || 'there',
          full = u ? [u.firstName, u.lastName].filter(Boolean).join(' ') || 'Your account' : 'Your account';
        return { firstName: first, userName: full, userInitial: (u && u.firstName ? u.firstName[0] : 'W').toUpperCase() };
      })(),
      toggleDemo: this.toggleDemo,
      resetDemo: this.resetDemo,
      expireTimer: this.expireTimer,
      demoGroups,
    };
  }
}
