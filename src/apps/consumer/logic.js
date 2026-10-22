import { DCLogic } from '../../runtime/DCLogic';
import { config } from '../../lib/config';
import { customerSession } from '../../lib/auth/session';
import { consumerApi as api } from '../../lib/api/consumer';

export default class ConsumerLogic extends DCLogic {
  // Business data comes from the API (bootstrap payload, see docs/api/consumer.md).
  CARTS = this.props.data.carts;
  PN = this.props.data.platformNames;
  DESC = this.props.data.platformDescriptions;
  ADDR = this.props.data.addresses;
  PAST = this.props.data.pastOrders;
  COVER = this.props.data.coverageAreas;
  OPTS = this.props.data.replacementOptions;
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
      addrs: { ...this.ADDR },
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
      connected: { chowdeck: false, glovo: false, heyfood: false },
      shotAdded: false,
      used: {},
      sheet: null,
      connectTarget: 'chowdeck',
      connectPhase: 'idle',
      connectReturn: 'home',
      shot: false,
      shotSample: 'clear',
      cat: 'All',
      pull: 0,
      refreshing: false,
      cartId: 'place',
      address: 'home',
      payLeft: 1800,
      payPhase: 'waiting',
      orders: [],
      orderKey: null,
      ordersTab: 'Active',
      notif: true,
      promos: false,
      banner: null,
      toast: null,
      demoOpen: false,
      // Returning customers see the carts saved on their account.
      uploaded: ses ? Object.fromEntries((this.props.data.savedCartIds || []).map((id) => [id, true])) : {},
      cc: null,
      shotTime: '',
      pref: 'contact',
      rain: false,
      issueLeft: 300,
      issueResponded: false,
      issueOpt: null,
      issueMode: null,
      chat: [],
      chatText: '',
      topLeft: 600,
      topPhase: 'waiting',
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
    // Signed out elsewhere (another tab, or the API rejected the token): back to the start.
    this.unsubSession = customerSession.subscribe((ses) => {
      if (!ses && this._hadSession) {
        this._hadSession = false;
        this.clearTimers();
        this.setState({ ...this.init(), stack: ['onboard'], demoOpen: this.state.demoOpen });
      }
    });
  }
  componentWillUnmount() {
    this.clearTimers();
    if (this.unsubSession) this.unsubSession();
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
        '. Prices from your cart at ' +
        (this.state.shotTime || '10:42 AM') +
        '.',
      acct: c.acct.slice(0, 3) + ' ' + c.acct.slice(3, 6) + ' ' + c.acct.slice(6),
      acctRaw: c.acct,
      orderNo: c.orderNo,
      ref: c.ref,
    };
  }
  admRead() {
    try {
      const raw = localStorage.getItem('wheez:admin');
      if (raw !== this._admRaw) {
        this._admRaw = raw;
        this._adm = raw ? JSON.parse(raw) : null;
      }
    } catch (e) {}
    return this._adm;
  }
  admPlat(k) {
    const a = this.admRead();
    return (
      !a || !a.platforms[k] || (a.platforms[k].visible && (a.platforms[k].connect || a.platforms[k].shots))
    );
  }
  derive(o) {
    const raw = this.CARTS[o.cartId],
      ao = (this.admRead() || { orders: {} }).orders[o.key];
    if (o.cancelled) return { declined: true, done: true, step: 0, event: 'cancel', cancelled: true };
    if ((raw.scenario === 'declined' && o.elapsed >= 5) || (ao && ao.stage === 10))
      return { declined: true, done: true, step: 0, event: 'declined' };
    let step = Math.min(7, Math.floor(o.elapsed / this.stepSec()));
    const pending = raw.scenario === 'issue' && !o.issueDone && step >= 1;
    if (pending) step = 1;
    const stuck = !!o.noRider && step >= 3;
    if (stuck) step = 3;
    return {
      declined: false,
      done: step === 7,
      step,
      event: 's' + step + (pending ? 'i' : ''),
      pending,
      stuck,
    };
  }
  orderView(o) {
    const raw = this.CARTS[o.cartId],
      c = this.cartView(o.cartId),
      d = this.derive(o),
      name = c.name,
      st = d.step,
      ss = this.stepSec();
    const partial = raw.scenario === 'partial' && !d.declined && st >= 2;
    const unav = partial ? raw.unavailable : [];
    const ch = o.change,
      chIdx = ch ? raw.items.findIndex((i) => i[1] === 'Chicken') : -1;
    const totalN = c.oursN + (ch && ch.paid > 0 ? ch.paid : 0);
    const refundN = d.declined ? totalN : unav.reduce((a, i) => a + raw.items[i][3], 0);
    const G = '#5DAA7D',
      grey = '#E4E1DC';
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
      'Emeka O. is 3 min from ' + name,
      'Your bag is sealed',
      'Arriving in about 12 min',
      'You saved ' + c.save + ' on this order',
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
          : st === 7
            ? raw.scenario === 'partial'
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
              ][st];
    const chp = this.chip(d.declined ? 'declined' : st === 7 ? 'delivered' : 'active');
    const items = c.items.map((it, i) => ({
      ...it,
      strike: unav.includes(i) || i === chIdx ? 'line-through' : 'none',
      tag: unav.includes(i)
        ? 'Unavailable'
        : i === chIdx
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
    const rf = o.refund,
      ph = rf ? (rf.t < ss ? 0 : rf.t < ss * 2 ? 1 : 2) : 0;
    const left = this.state.issueLeft,
      tm = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
    return {
      key: o.key,
      name,
      date: o.date,
      items,
      itemsCount: c.countText,
      total: this.fmt(totalN),
      saveFmt: c.save,
      saveN: c.saveN,
      hasSave: !d.declined,
      ref: c.ref,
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
      unavailableText: unav.map((i) => raw.items[i][1]).join(' and ') + ' were unavailable.',
      title: d.pending ? "An item isn't available" : d.stuck ? 'Looking for a rider' : titles[st],
      sub: d.pending
        ? 'Respond in ' + tm + " or we'll use your checkout choice."
        : d.stuck
          ? 'Your food is ready at ' + name
          : subs[st],
      cardBg: d.pending || d.stuck ? '#FFE7B3' : '#5DAA7D',
      cardFg: d.pending || d.stuck ? '#3D2A00' : '#fff',
      cardSh: d.pending || d.stuck ? '0 12px 30px rgba(200,140,20,.25)' : '0 12px 30px rgba(40,90,60,.25)',
      steps,
      riderVisible: st >= 4 && !d.declined,
      showCode: st >= 5 && st < 7 && !d.declined,
      declTitle: d.cancelled
        ? o.cancelWhy || 'Your order was cancelled.'
        : name + " couldn't take this order.",
      declSub: d.cancelled
        ? 'No problem. Your full refund is on its way.'
        : 'Sorry about that. They may be busy or out of an item.',
      hasChange: !!ch,
      changeText: ch
        ? ch.name
          ? 'Chicken replaced with ' +
            ch.name +
            (ch.paid > 0
              ? ' · you paid ' + this.fmt(ch.paid) + ' more.'
              : ch.diff < 0
                ? ' · ' + this.fmt(-ch.diff) + ' refunded.'
                : ' · no change in price.')
          : 'Chicken removed · ' + this.fmt(2000) + ' refunded.'
        : '',
      hasRT: !!rf,
      rtAmt: rf ? this.fmt(rf.amt) : '',
      rtRef: c.ref + '-R1',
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
  pastView(p) {
    const declined = p.status === 'Declined',
      ch = this.chip(declined ? 'declined' : 'delivered');
    return {
      key: p.key,
      name: p.name,
      date: p.date,
      items: p.items.map((i) => ({
        qty: i[0],
        name: i[1],
        addon: '',
        price: this.fmt(i[2]),
        strike: 'none',
        tag: '',
      })),
      itemsCount: p.items.length + ' items',
      total: this.fmt(p.total),
      saveFmt: this.fmt(p.save),
      hasSave: p.save > 0,
      ref: p.ref,
      statusLabel: p.status,
      chipBg: ch[0],
      chipFg: ch[1],
      active: false,
      declined,
      hasRefund: !!p.refund,
      refundFmt: this.fmt(p.refund || 0),
    };
  }
  eventBanner(o, d) {
    const c = this.CARTS[o.cartId],
      k = o.key;
    if (d.declined)
      return {
        title: c.name + " couldn't take your order",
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
    if (d.step === 2)
      return c.scenario === 'partial'
        ? {
            title: '2 items unavailable',
            body: c.name + ' confirmed the rest. Your partial refund is being sent back via Nova Pay.',
            orderKey: k,
          }
        : {
            title: 'Store confirmed your order',
            body: c.name + ' has everything in your cart.',
            orderKey: k,
          };
    if (d.step === 3) return { title: 'Preparing', body: 'Your store is preparing your order.', orderKey: k };
    if (d.step === 4)
      return { title: 'Rider assigned', body: 'Emeka O. is heading to ' + c.name + '.', orderKey: k };
    if (d.step === 5)
      return { title: 'Picked up', body: 'Your rider has your sealed order. Code: 4821.', orderKey: k };
    if (d.step === 7)
      return { title: 'Delivered', body: 'Enjoy your order from ' + c.name + '!', orderKey: k };
    return null;
  }
  tick() {
    const s = this.state,
      upd = {},
      ss = this.stepSec();
    let fire = null;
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
    const moving = (o) => {
      const d = this.derive(o);
      return !d.done && !d.pending && !d.stuck;
    };
    if (s.orders.some((o) => moving(o) || (o.refund && o.refund.t < ss * 2))) {
      upd.orders = s.orders.map((o) => {
        let n = o;
        if (moving(o)) {
          const a = this.derive(o);
          n = { ...n, elapsed: n.elapsed + 1 };
          const b = this.derive(n);
          if (b.event !== a.event) {
            const bn = this.eventBanner(n, b);
            if (bn) fire = bn;
            if (b.pending) {
              upd.issueLeft = 300;
              upd.issueResponded = false;
              upd.issueOpt = null;
              upd.chat = [];
            }
          }
        }
        if (n.refund && n.refund.t < ss * 2) {
          n = { ...n, refund: { ...n.refund, t: n.refund.t + 1 } };
          if (n.refund.t >= ss * 2)
            fire = {
              title: this.fmt(n.refund.amt) + ' refund sent via Nova Pay',
              body: 'It should reach your bank shortly.',
              orderKey: n.key,
            };
        }
        return n;
      });
    }
    if (Object.keys(upd).length) this.setState(upd);
    if (fire && s.notif) this.showBanner(fire);
  }
  issueOrder() {
    const s = this.state;
    return (
      s.orders.find((o) => this.derive(o).pending) ||
      s.orders.find((o) => this.CARTS[o.cartId].scenario === 'issue') ||
      null
    );
  }
  updOrder(key, f) {
    this.setState((s) => ({ orders: s.orders.map((o) => (o.key === key ? { ...o, ...f(o) } : o)) }));
  }
  resolveIssue(key, ch, refund, bn) {
    this.updOrder(key, (o) => ({
      issueDone: true,
      change: ch,
      refund: refund > 0 ? { amt: refund, t: 0 } : o.refund,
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
    const pref = this.state.pref;
    if (pref === 'cancel') {
      this.doCancel(key, 'Cancelled using your checkout choice.');
      this.showBanner({
        title: 'We used your choice',
        body: 'Order cancelled, full refund on the way.',
        orderKey: key,
      });
    } else
      this.resolveIssue(key, { name: null, diff: -2000, paid: 0 }, 2000, {
        title: 'We used your choice',
        body: 'Item removed, ₦2,000 refund on the way.',
      });
  }
  doCancel(key, why) {
    this.updOrder(key, (o) => {
      const t = this.orderView(o);
      return {
        cancelled: true,
        issueDone: true,
        cancelWhy: why || 'Your order was cancelled.',
        refund: { amt: Number(t.total.replace(/\D/g, '')), t: 0 },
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
  sumCalc() {
    const s = this.state,
      swap = s.issueMode === 'swap' && s.issueOpt != null,
      o = swap ? this.OPTS[s.issueOpt] : null;
    const diff = swap ? o[1] - 2000 : -2000,
      eff = Math.abs(diff) < 100 ? 0 : diff,
      old = this.cartView('mama').oursN;
    return {
      swap,
      name: swap ? o[0] : null,
      price: swap ? o[1] : 0,
      diff,
      eff,
      old,
      waived: diff !== 0 && eff === 0,
    };
  }
  ccInit() {
    return this.CARTS.shot.items.map((it) => ({ on: true, q: parseInt(it[0]) }));
  }
  tick() {
    const s = this.state,
      upd = {};
    let fire = null;
    if (this.top() === 'pay' && s.payPhase === 'waiting') {
      const l = s.payLeft - 1;
      upd.payLeft = Math.max(0, l);
      if (l <= 0) upd.payPhase = 'expired';
    }
    if (s.orders.some((o) => !this.derive(o).done)) {
      upd.orders = s.orders.map((o) => {
        const d0 = this.derive(o);
        if (d0.done) return o;
        const n = { ...o, elapsed: o.elapsed + 1 },
          d1 = this.derive(n);
        if (d1.event !== d0.event) {
          const b = this.eventBanner(n, d1);
          if (b) fire = b;
        }
        return n;
      });
    }
    if (Object.keys(upd).length) this.setState(upd);
    if (fire && s.notif) this.showBanner(fire);
  }
  openConnect(k, ret) {
    this.setState({ sheet: 'connect', connectTarget: k, connectPhase: 'idle', connectReturn: ret });
  }
  cartsFor(k) {
    return Object.keys(this.CARTS).filter((id) => this.CARTS[id].platform === k && !this.state.used[id]);
  }
  mk(cartId, elapsed) {
    return { key: this.CARTS[cartId].orderNo, cartId, elapsed, date: this.nowLabel() };
  }
  jump(k) {
    this.clearTimers();
    const none = { chowdeck: false, glovo: false, heyfood: false };
    const base = {
      ...this.init(),
      phone: '8034127765',
      connected: none,
      uploaded: { place: true, chilli: true, cr: true, suya: true, mama: true },
      demoOpen: true,
      notif: this.state.notif,
    };
    const ss = this.stepSec();
    const ord = (id, el, extra = {}) => ({
      orders: [this.mk(id, el)],
      used: { [id]: true },
      orderKey: this.CARTS[id].orderNo,
      ...extra,
    });
    const P = {
      splash: { ...this.init(), demoOpen: false },
      onboard: { ...this.init(), stack: ['onboard'], demoOpen: true },
      phone: { stack: ['onboard', 'phone'], phone: '', connected: none },
      otp: { stack: ['onboard', 'phone', 'otp'], connected: none },
      notify: { stack: ['notify'], connected: none },
      method: { stack: ['method'], connected: none },
      connect: { stack: ['method', 'connect'], connected: none },
      home: { stack: ['home'] },
      homeEmpty: { stack: ['home'], uploaded: {} },
      upload: { stack: ['home', 'method', 'upload'], shot: true },
      quote: { stack: ['home', 'quote'], shotAdded: true },
      review: { stack: ['home', 'review'], shotSample: 'review' },
      unreadable: { stack: ['home', 'method', 'upload', 'unreadable'], shot: true, shotSample: 'blurry' },
      cart: { stack: ['home', 'cart'] },
      checkout: { stack: ['home', 'cart', 'checkout'] },
      pay: { stack: ['home', 'cart', 'checkout', 'pay'] },
      paid: { stack: ['home', 'paid'], ...ord('place', 0) },
      track: { stack: ['home', 'tracking'], ...ord('place', 0) },
      trackRider: { stack: ['home', 'tracking'], ...ord('place', this.stepSec() * 4 + 1) },
      trackPartial: { stack: ['home', 'tracking'], cartId: 'chilli', ...ord('chilli', 0) },
      trackDeclined: {
        stack: ['home', 'tracking'],
        cartId: 'cr',
        connected: { chowdeck: true, glovo: true, heyfood: false },
        ...ord('cr', 0),
      },
      orders: { stack: ['orders'], ...ord('place', this.stepSec() * 2) },
      profile: { stack: ['profile'] },
      coverage: { stack: ['home', 'method', 'coverage'] },
      nocover: { stack: ['home', 'method', 'coverage', 'nocover'], address: 'far' },
      checkcart: {
        stack: ['home', 'method', 'upload', 'checkcart'],
        shot: true,
        cc: this.ccInit(),
        shotTime: this.nowLabel().replace('Today, ', ''),
      },
      notonwiz: { stack: ['home', 'method', 'upload', 'notonwiz'], shot: true, shotSample: 'notonwiz' },
      branch: { stack: ['home', 'method', 'upload', 'branch'], shot: true, shotSample: 'branch' },
      issueAlert: { stack: ['home', 'tracking'], cartId: 'mama', ...ord('mama', ss) },
      issueMore: {
        stack: ['home', 'tracking', 'issue', 'issueSum'],
        cartId: 'mama',
        ...ord('mama', ss),
        issueOpt: 1,
        issueMode: 'swap',
        issueResponded: true,
      },
      issueLess: {
        stack: ['home', 'tracking', 'issue', 'issueSum'],
        cartId: 'mama',
        ...ord('mama', ss),
        issueOpt: 0,
        issueMode: 'swap',
        issueResponded: true,
      },
      issueNoResp: { stack: ['home', 'tracking'], cartId: 'mama', ...ord('mama', ss), issueLeft: 6 },
      topup: {
        stack: ['home', 'tracking', 'issue', 'issueSum', 'topup'],
        cartId: 'mama',
        ...ord('mama', ss),
        issueOpt: 1,
        issueMode: 'swap',
        issueResponded: true,
      },
      topupExpired: {
        stack: ['home', 'tracking', 'issue', 'issueSum', 'topup'],
        cartId: 'mama',
        ...ord('mama', ss),
        issueOpt: 1,
        issueMode: 'swap',
        issueResponded: true,
        topLeft: 4,
      },
      refundDone: {
        stack: ['home', 'orderDetail'],
        cartId: 'mama',
        orders: [
          {
            ...this.mk('mama', ss * 7),
            issueDone: true,
            change: { name: 'Beef', price: 1500, diff: -500, paid: 0 },
            refund: { amt: 500, t: ss * 2 },
          },
        ],
        used: { mama: true },
        orderKey: 'WZ-48218',
      },
      rain: { stack: ['home', 'cart', 'checkout'], rain: true },
      noRider: {
        stack: ['home', 'tracking'],
        orders: [{ ...this.mk('place', ss * 3), noRider: true }],
        used: { place: true },
        orderKey: 'WZ-48213',
      },
      delivered: { stack: ['home', 'tracking'], ...ord('place', ss * 7) },
      report: {
        stack: ['home', 'tracking', 'report'],
        ...ord('place', ss * 7),
        rp: { step: 1, kind: null, items: {}, photos: 0, res: 'Refund' },
      },
    };
    this.setState({ ...base, ...P[k], dir: 'fade' });
    if (k === 'review') this.scheduleReview();
    if (k === 'issueAlert')
      this.showBanner({
        title: 'Your order needs your attention',
        body: "An item isn't available. Choose a replacement in 5 min.",
        orderKey: 'WZ-48218',
        issue: true,
      });
    if (k === 'topup' || k === 'topupExpired')
      this.setState({ topPhase: 'waiting', topLeft: k === 'topup' ? 600 : 4 });
  }
  scheduleReview() {
    this.later(() => {
      this.setState({ shotAdded: true });
      if (this.state.notif)
        this.showBanner({
          title: 'Your quote is ready',
          body: 'Kilimanjaro: pay ₦8,400 instead of ₦9,800.',
          quote: true,
        });
      else this.toast('Your quote is ready');
    }, 6000);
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
      await api.requestOtp(phone);
      this.setState({ sending: false, code: '' });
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
      const res = await api.verifyOtp(this.state.phone, v);
      customerSession.set({ token: res.token, user: res.user, expiresAt: res.expiresAt });
      this._hadSession = true;
      this.setState({ verifying: false, code: '', stack: ['notify'], dir: 'fwd' });
    } catch (err) {
      this.setState({ verifying: false, code: '' });
      this.err(err);
    }
  };
  resend = async () => {
    try {
      await api.requestOtp(this.state.phone);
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
      .then(() => {
        this.setState({ connectPhase: 'otp', cxCode: '' });
        this.toast(this.PN[k] + ' sent you a code');
      })
      .catch((e) => this.err(e));
  };
  cxBack = () => this.setState({ connectPhase: 'phone', cxCode: '' });
  cxResend = () =>
    api
      .requestPlatformOtp(this.state.connectTarget, this.state.cxPhone)
      .then(() => this.toast('New code sent'))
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
      await api.connectPlatform(k, { phone: this.state.cxPhone || '', code: this.state.cxCode || '' });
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
    api.saveAddress({ id: key, label, line: s.newLine.trim(), note: s.newNote.trim() }).catch((e) => this.err(e));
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
  pickShot = () => this.setState({ shot: true });
  clearShot = () => this.setState({ shot: false });
  getDiscount = () => {
    const smp = this.state.shotSample;
    this.setState({ shotTime: this.nowLabel().replace('Today, ', '') });
    this.nav('reading', 'fade');
    api.readScreenshot({ sample: smp }).then(({ result }) => {
      if (this.top() !== 'reading') return;
      if (result === 'clear') {
        this.setState({ cc: this.ccInit() });
        this.replaceTop('checkcart');
      } else if (result === 'branch' || result === 'notonwiz') this.replaceTop(result);
      else if (result === 'review') {
        this.replaceTop('review');
        this.scheduleReview();
      } else this.replaceTop('unreadable');
    }, () => this.replaceTop('unreadable'));
  };
  retryShot = () => this.setState((s) => ({ shot: false, stack: s.stack.slice(0, -1), dir: 'back' }));
  quoteCheckout = () => {
    this.setState({ cartId: 'shot', shotAdded: true });
    this.nav('checkout');
  };
  quoteSave = () => {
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
    api.refreshCarts().then(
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
    const l = this.state.addrs[this.state.address].line;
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
    this.setState((s) => ({ notified: { ...s.notified, mpx: true } }));
    this.toast("We'll tell you when Mama Put Express joins");
    api.joinWaitlist({ kind: 'store', value: 'Mama Put Express' }).catch(() => {});
  };
  openFee = () => this.setState({ sheet: 'fee' });
  goIssue = () => this.setState((s) => ({ stack: [...s.stack, 'issue'], dir: 'fwd', banner: null }));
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
    this.toast('New screenshot will be attached to WZ-48218');
  };
  sumConfirm = () => {
    const c = this.sumCalc(),
      o = this.issueOrder();
    if (!o) return;
    if (c.eff > 0) {
      this.setState({ topLeft: 600, topPhase: 'waiting' });
      this.nav('topup');
      this.showBanner({
        title: 'Pay ' + this.fmt(c.eff) + ' to complete your order',
        body: 'Send it to your Nova Pay top-up account.',
        topup: true,
      });
    } else if (c.eff < 0)
      this.resolveIssue(o.key, { name: c.name, price: c.price, diff: c.eff, paid: 0 }, -c.eff, {
        title: 'Order updated',
        body: "We'll refund " + this.fmt(-c.eff) + ' to your bank via Nova Pay.',
      });
    else this.resolveIssue(o.key, { name: c.name, price: c.price, diff: 0, paid: 0 }, 0, null);
  };
  copyTopAcct = () => this.copy('9012482184');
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
    const o = this.issueOrder();
    if (o)
      this.resolveIssue(o.key, { name: null, diff: -2000, paid: 0 }, 2000, {
        title: 'Item removed',
        body: '₦2,000 refund on the way via Nova Pay.',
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
  startPay = () => {
    this.setState({ payLeft: 1800, payPhase: 'waiting' });
    this.nav('pay');
  };
  copyAcct = () => this.copy(this.CARTS[this.state.cartId].acct);
  copyAmount = () => this.copy(String(this.cartView(this.state.cartId).oursN));
  iSent = () => {
    this.setState({ payPhase: 'confirming' });
    const cart = this.cartView(this.state.cartId);
    api.confirmPayment({ cartId: cart.id, orderNo: cart.orderNo, ref: cart.ref, amount: cart.oursN }).then(() => {
      if (this.top() !== 'pay') return;
      const id = this.state.cartId,
        o = this.mk(id, 0);
      this.setState((s) => ({
        orders: [o, ...s.orders.filter((x) => x.key !== o.key)],
        used: { ...s.used, [id]: true },
        orderKey: o.key,
        payPhase: 'waiting',
        stack: ['home', 'paid'],
        dir: 'fade',
      }));
    }, (e) => {
      this.setState({ payPhase: 'waiting' });
      this.err(e);
    });
  };
  cancelOrder = () => {
    this.setRoot('home');
    this.toast('Order cancelled');
  };
  retryPay = () => this.setState({ payLeft: 1800, payPhase: 'waiting' });
  trackOrder(key) {
    this.setState({ orderKey: key, stack: ['home', 'tracking'], dir: 'fwd', banner: null });
  }
  trackCurrent = () => this.trackOrder(this.state.orderKey);
  trackDetail = () => this.nav('tracking');
  openDetail = () => this.nav('orderDetail');
  callRider = () => this.toast('Calling Emeka O.…');
  getHelp = () => this.toast('Opening WhatsApp support…');
  bannerTap = () => {
    const b = this.state.banner;
    if (!b) return;
    if (b.issue) {
      this.setState({ banner: null, orderKey: b.orderKey, stack: ['home', 'tracking', 'issue'], dir: 'fwd' });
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
    api.logout().catch(() => {});
    this._hadSession = false;
    customerSession.clear();
    this.clearTimers();
    this.setState({ ...this.init(), demoOpen: this.state.demoOpen });
  };
  toggleDemo = () => this.setState((s) => ({ demoOpen: !s.demoOpen }));
  resetDemo = () => {
    this.clearTimers();
    this.setState({ ...this.init(), demoOpen: true });
  };
  expireTimer = () => {
    this.jump('pay');
    this.setState({ payLeft: 5 });
  };

  renderVals() {
    if (!window.__wzTick)
      window.__wzTick = setInterval(() => window.__wzSelf && window.__wzSelf.tick(), 1000);
    window.__wzSelf = this;
    try {
      const snap = JSON.stringify({
        orders: this.state.orders.map((o) => {
          const d = this.derive(o);
          return { key: o.key, cartId: o.cartId, step: d.step, declined: d.declined };
        }),
      });
      if (snap !== this._bridge) {
        this._bridge = snap;
        localStorage.setItem('wheez:bridge', snap);
      }
    } catch (e) {}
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
    const phoneFmt = s.phone
      ? s.phone.replace(/^0/, '').replace(/(\d{3})(\d{3})(\d+)/, '$1 $2 $3')
      : '803 412 7765';

    const platforms = ['chowdeck', 'glovo', 'heyfood']
      .filter((k) => this.admPlat(k))
      .map((k) => {
        const con = !!s.connected[k];
        return {
          key: k,
          name: this.PN[k],
          initials: this.PN[k][0],
          ...this.LOGO[k],
          desc: this.DESC[k],
          pill: con ? 'Connected' : 'Connect',
          pillBg: con ? '#E6F3EB' : '#1E1E1E',
          pillFg: con ? '#2F7A50' : '#fff',
          open: () => (con ? this.toast(this.PN[k] + ' is already connected') : this.openConnect(k, 'home')),
        };
      });
    const profApps = ['chowdeck', 'glovo', 'heyfood']
      .filter((k) => this.admPlat(k))
      .map((k) => {
        const con = !!s.connected[k],
          n = this.cartsFor(k).length;
        return {
          name: this.PN[k],
          initials: this.PN[k][0],
          ...this.LOGO[k],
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
      name: this.PN[ct],
      initials: this.PN[ct][0],
      ...this.LOGO[ct],
      idle: s.connectPhase === 'idle',
      loading: s.connectPhase === 'loading',
      success: s.connectPhase === 'success',
      foundText: cn + ' cart' + (cn === 1 ? '' : 's') + ' found',
    };

    const shotItems = C.shot.items.map((i) => ({
      qty: i[0],
      name: i[1],
      price: this.fmt(i[3] + (i[1] === 'Coke' ? 0 : 0)),
    }));
    const shotV = {
      store:
        s.shotSample === 'notonwiz'
          ? 'Mama Put Express · Ajah'
          : s.shotSample === 'branch'
            ? 'Kilimanjaro · Ajah'
            : 'Kilimanjaro · Lekki',
      blur: s.shotSample === 'blurry' ? 'blur(3.5px)' : 'none',
      lines: s.shotSample === 'review' ? shotItems.slice(0, 2) : shotItems,
      showTotal: s.shotSample !== 'review',
      cropped: s.shotSample === 'review',
    };
    const smp = [
      ['clear', 'Clear', 'Clear → quote'],
      ['review', 'Cropped', 'Cropped → review'],
      ['blurry', 'Blurry', "Blurry → can't read"],
    ];
    const shotSegs = smp.map(([k, l]) => ({
      label: l,
      ...seg(s.shotSample === k),
      onClick: () => this.setState({ shotSample: k }),
    }));
    const outcomeSegs = smp.map(([k, l]) => ({
      label: l,
      ...seg(s.shotSample === k),
      onClick: () => this.setState({ shotSample: k }),
    }));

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
    const trk = this.orderView(cur || this.mk(s.cartId, 0));
    const past = this.PAST.find((p) => p.key === s.orderKey);
    const det = cur ? trk : past ? this.pastView(past) : trk;

    const createdViews = s.orders.map((o) => this.orderView(o));
    const listSrc =
      s.ordersTab === 'Active'
        ? createdViews.filter((v) => v.active)
        : createdViews.filter((v) => v.done).concat(this.PAST.map((p) => this.pastView(p)));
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
      this.PAST.reduce((a, p) => a + p.save, 0) +
      createdViews.filter((v) => v.delivered).reduce((a, v) => a + v.saveN, 0);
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
        items: [
          J('Coverage check', 'coverage'),
          J('Not covered', 'nocover'),
          J('Upload', 'upload'),
          J('Check your cart', 'checkcart'),
          J('Quote', 'quote'),
          J('Store not on wheez', 'notonwiz'),
          J('Different branch', 'branch'),
          J('Under review', 'review'),
          J("Couldn't read", 'unreadable'),
        ],
      },
      {
        title: 'Shop and pay',
        items: [
          J('Home', 'home'),
          J('Home empty', 'homeEmpty'),
          J('Cart', 'cart'),
          J('Checkout', 'checkout'),
          J('Nova Pay', 'pay'),
          J('Paid', 'paid'),
        ],
      },
      {
        title: 'Tracking',
        items: [
          J('Store checking', 'track'),
          J('Rider en route', 'trackRider'),
          J('Partial refund', 'trackPartial'),
          J('Declined', 'trackDeclined'),
          J('No rider found', 'noRider'),
          J('Rainy day', 'rain'),
        ],
      },
      {
        title: 'Item issue',
        items: [
          J('Issue alert', 'issueAlert'),
          J('Swap costs more', 'issueMore'),
          J('Swap costs less', 'issueLess'),
          J('No response', 'issueNoResp'),
          J('Top-up', 'topup'),
          J('Top-up expired', 'topupExpired'),
          J('Refund completed', 'refundDone'),
        ],
      },
      {
        title: 'After delivery',
        items: [J('Delivered + rating', 'delivered'), J('Report a problem', 'report')],
      },
      { title: 'Account', items: [J('Orders', 'orders'), J('Profile', 'profile')] },
    ];
    const iss = this.issueOrder(),
      il = s.issueLeft,
      itm = Math.floor(il / 60) + ':' + String(il % 60).padStart(2, '0');
    const iv = {
      store: "Mama Tee's",
      key: iss ? iss.key : 'WZ-48218',
      timerText: s.issueResponded ? 'Responded' : 'Respond in ' + itm,
      timerBg: s.issueResponded ? '#E6F3EB' : il < 60 ? '#FDE3D8' : '#FFE7B3',
      timerFg: s.issueResponded ? '#2F7A50' : il < 60 ? '#B5321C' : '#7A4B00',
      sysText: "Chicken (1) isn't available at Mama Tee's.",
      opts: this.OPTS.map(([n, pr], i) => {
        const d = pr - 2000,
          sel = s.issueOpt === i;
        return {
          name: n,
          price: this.fmt(pr),
          diffText:
            Math.abs(d) < 100
              ? this.fmt(d) + " more · we'll cover it"
              : d < 0
                ? this.fmt(-d) + ' less than chicken'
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
      chooseLabel: s.issueOpt == null ? 'Choose replacement' : 'Choose ' + this.OPTS[s.issueOpt][0],
    };
    const sc = this.sumCalc();
    const is = {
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
    const tp = {
      amount: this.fmt(Math.max(sc.eff, 0) || 500),
      acct: '901 248 2184',
      key: 'WZ-48218',
      ref: 'NP-482184-T1',
      timer: String(Math.floor(tl / 60)).padStart(2, '0') + ':' + String(tl % 60).padStart(2, '0'),
      timerColor: tl < 60 ? '#D9452B' : '#1E1E1E',
      waiting: s.topPhase === 'waiting',
      confirming: s.topPhase === 'confirming',
      received: s.topPhase === 'received',
      expired: s.topPhase === 'expired',
    };
    const rpS = s.rp,
      rpOrder = this.orderView(cur || this.mk(s.cartId, 0)),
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
      ccBranch:
        s.shotSample === 'branch' ? 'Admiralty Way branch · 2.4 km' : 'Admiralty Way, Lekki Phase 1 · 1.6 km',
      ccQuote: this.ccQuote,
      coverCta: s.covChecking ? 'Checking your area…' : 'Continue',
      checkCover: this.checkCover,
      coverArea: area,
      coverList: this.COVER.map((n) => ({ name: n })),
      notifyLabel: s.notified[area] ? "You're on the list" : 'Notify me when you arrive',
      notifyBg: s.notified[area] ? '#5DAA7D' : O,
      notifyArea: this.notifyArea,
      otherAddr: this.otherAddr,
      similar: [
        ['place', '2.1 km', '4.7'],
        ['chilli', '3.4 km', '4.6'],
        ['suya', '4.0 km', '4.5'],
      ].map(([id, km, r]) => {
        const v = this.cartView(id);
        return {
          name: v.name,
          initials: v.initials,
          bgImg: v.bgImg,
          meta: km + ' · ★ ' + r + ' · ' + v.cat,
          open: () => {
            this.setState((st) => ({ uploaded: { ...st.uploaded, [id]: true } }));
            this.openCart(id);
          },
        };
      }),
      notifyStore: this.notifyStore,
      notifyStoreLabel: s.notified.mpx ? "You're on the list" : 'Notify me when Mama Put Express joins',
      notifyStoreBg: s.notified.mpx ? '#5DAA7D' : O,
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
        const ad = this.admRead(),
          bs = ad ? ad.banners.filter((b) => b.img) : [];
        return {
          hasPromos: bs.length > 0,
          promos: bs.map((b) => ({
            name: b.name,
            bgImg: 'url(' + b.img + ')',
            w: bs.length > 1 ? '300px' : '350px',
            open: () => {
              if (b.linkType === 'url') {
                window.open(b.url, '_blank');
                this.toast('Opening ' + b.url.replace(/^https?:\/\//, ''));
              } else if (['orders', 'profile', 'home'].includes(b.target)) this.setRoot(b.target);
              else this.nav(b.target);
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
      addr: s.addrs[s.address],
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
