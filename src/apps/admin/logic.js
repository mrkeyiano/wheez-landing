import { DCLogic } from '../../runtime/DCLogic';
import { config } from '../../lib/config';
import { adminApi } from '../../lib/api/admin';

const clone = (v) => JSON.parse(JSON.stringify(v));

export default class AdminLogic extends DCLogic {
  STAGES = [
    'Cart received',
    'Quoted',
    'Payment pending',
    'Paid',
    'Waiting for store',
    'Store accepted',
    'Finding rider',
    'Rider assigned',
    'Picked up',
    'Delivered',
    'Declined / Refunded',
  ];
  STONE = ['grey', 'grey', 'amber', 'green', 'amber', 'green', 'amber', 'blue', 'blue', 'green', 'red'];
  TONES = {
    grey: ['#F4F4F5', '#52525B'],
    amber: ['#FEF3C7', '#92400E'],
    green: ['#E7F6EC', '#15803D'],
    red: ['#FDECEC', '#B91C1C'],
    blue: ['#EAF1FE', '#1D4ED8'],
    orange: ['#FDEBE3', '#C2410C'],
  };
  CATS = ['Food', 'Groceries', 'Pharmacy', 'More'];
  CATC = { Food: '#F2622E', Groceries: '#16A34A', Pharmacy: '#2563EB', More: '#A1A1AA' };
  CAT_D = {
    Food: 'M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-1.6 1.2-2.5 3.4-2.5 6.2 0 2.3 1 3.8 2.5 3.8v8',
    Groceries: 'M3 9h18l-2 11H5zM8 9l4-6 4 6',
    Pharmacy: 'M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7zM7 7l10 10',
    More: 'M5 12h.01M12 12h.01M19 12h.01',
  };
  // Business data comes from the API (mock fixtures: src/mocks/admin/*.json).
  // The logic keeps the tuple shapes it was designed around.
  STORES = this.props.data.catalog.stores;
  MENU = Object.fromEntries(
    Object.entries(this.props.data.catalog.menus).map(([id, m]) => [
      id,
      m.map((x) => (x.rx ? [x.name, x.price, 1] : [x.name, x.price])),
    ]),
  );
  CUSTS = this.props.data.catalog.customers.map((c) => [c.name, c.phone]);
  PARTNERS = this.props.data.catalog.partners;
  RIDERS = Object.fromEntries(
    Object.entries(this.props.data.catalog.riders).map(([id, l]) => [id, l.map((r) => [r.name, r.plate])]),
  );
  LOGO = {
    chowdeck: {
      bgImg: 'url(/assets/chowdeck.png)',
      ar: '738 / 366',
      clip: 'none',
      logoBg: '#0F5240',
      lw: '410%',
      ll: '-18%',
      lt: '-60%',
    },
    glovo: {
      bgImg: 'url(/assets/glovo.png)',
      ar: '738 / 366',
      clip: 'none',
      logoBg: '#FFC81F',
      lw: '229%',
      ll: '-65%',
      lt: '-7%',
    },
    heyfood: {
      bgImg: 'url(/assets/heyfood.png)',
      ar: '723 / 276',
      clip: 'inset(0 70% 0 0)',
      logoBg: '#fff',
      lw: '167%',
      ll: '27%',
      lt: '19%',
    },
  };

  // Signed-in team member ({ name, email, role }), passed in by main.jsx.
  me() {
    return this.props.user || { name: 'Admin', email: '', role: 'Admin' };
  }
  // First name used in audit trails ("Note by Ada", "approved by Ada").
  who() {
    return this.me().name.replace(/^Pharm\.\s+/, '').split(' ')[0];
  }
  isRole(...roles) {
    return roles.includes(this.me().role);
  }
  // Mirrors an action to the API. The UI has already updated optimistically;
  // a failure is surfaced as a toast.
  sync(action, payload) {
    const call = adminApi[action];
    if (!call) return;
    call(payload).catch((e) => {
      if (e && e.status === 401) return; // session cleared; main.jsx shows the login screen
      this.toast((e && e.message) || 'Could not save. Check your connection.');
    });
  }
  bannersFrom(list) {
    return clone(list).map(({ art, ...b }) => ({
      ...b,
      img: b.img || (art ? this.sampleImg(art.title, art.sub, art.bg) : ''),
    }));
  }

  rng(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  hash(s) {
    let h = 0;
    for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0;
    return Math.abs(h);
  }
  fmt(n) {
    return '₦' + Math.round(n).toLocaleString('en-US');
  }
  hm(m) {
    m = ((m % 1440) + 1440) % 1440;
    const h = Math.floor(m / 60),
      mm = m % 60;
    return (h % 12 || 12) + ':' + String(mm).padStart(2, '0') + (h < 12 ? ' am' : ' pm');
  }
  dayLabel(d, m) {
    if (d === 0) return 'Today, ' + this.hm(m);
    if (d === 1) return 'Yesterday, ' + this.hm(m);
    const dt = new Date(2026, 9, 17 - d);
    return dt.getDate() + ' ' + dt.toLocaleString('en-GB', { month: 'short' }) + ', ' + this.hm(m);
  }
  nowMin() {
    return 865 + Math.floor((Date.now() - this.t0) / 60000);
  }
  store(id) {
    return this.STORES.find((s) => s.id === id) || this.STORES[0];
  }
  acctFmt(a) {
    return a.slice(0, 3) + ' ' + a.slice(3, 6) + ' ' + a.slice(6);
  }
  tis(o) {
    const sec = Math.max(0, Math.floor((Date.now() - o.since) / 1000));
    if (sec < 60) return sec + 's';
    if (sec < 3600) return Math.floor(sec / 60) + 'm ' + String(sec % 60).padStart(2, '0') + 's';
    return Math.floor(sec / 3600) + 'h ' + Math.floor((sec % 3600) / 60) + 'm';
  }
  tisSec(o) {
    return (Date.now() - o.since) / 1000;
  }
  plat(name) {
    return String(name).toLowerCase();
  }
  SIDES = this.props.data.catalog.sides;
  mmss(s) {
    s = Math.max(0, Math.round(s));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  canTake(id) {
    const p = this.db.ops && this.db.ops[id];
    return (
      !this.db.paused[id] && !(p && (p.autoPaused || p.mode === 'closed' || p.docs.some((d) => d.expired)))
    );
  }
  storeStatus(id) {
    const p = this.db.ops[id];
    if (p.docs.some((d) => d.expired)) return ['Docs expired', 'red'];
    if (p.autoPaused) return ['Auto-paused', 'red'];
    if (this.db.paused[id]) return ['Paused', 'amber'];
    if (p.mode === 'closed') return ['Closed', 'grey'];
    if (p.mode === 'busy') return ['Busy +' + this.db.settings.busyExtra + 'm', 'amber'];
    return ['Active', 'green'];
  }
  missedToday(id) {
    return this.db.orders.filter((o) => o.day === 0 && o.store === id && o.declineReason === 'Missed').length;
  }
  issueLeft(o) {
    return Math.max(0, this.db.settings.issueWindow * 60 - Math.floor((Date.now() - o.issue.at) / 1000));
  }
  startIssue(o, m) {
    let idx = o.items.findIndex((i) => i.name === 'Chicken' && !i.removed);
    if (idx < 0)
      idx = o.items
        .map((i, k) => (!i.rx && !i.removed ? k : -1))
        .filter((k) => k >= 0)
        .pop();
    if (idx == null || idx < 0) return false;
    const it = o.items[idx],
      unit = it.price / it.qty,
      menu = this.MENU[o.store] || [];
    const side = (n) => this.SIDES.includes(n),
      offers = menu
        .filter((x) => !x[2] && side(x[0]) === side(it.name) && !o.items.some((i) => i.name === x[0]))
        .map((x) => ({ n: x[0], p: x[1] }))
        .sort((a, b) => Math.abs(a.p - unit) - Math.abs(b.p - unit))
        .slice(0, 2);
    o.issue = {
      id: 'IS-' + this.db.nextIs++,
      phase: 'wait',
      idx,
      qty: it.qty,
      unit,
      offers,
      at: Date.now(),
      startMin: m,
      fallback: offers.length ? 'replace' : 'remove',
    };
    o.events.push({
      t: this.hm(m),
      day: o.day,
      text:
        'Store reported ' +
        it.name +
        ' ×' +
        it.qty +
        ' unavailable' +
        (offers.length ? '; offered ' + offers.map((x) => x.n + ' (' + this.fmt(x.p) + ')').join(', ') : '') +
        '. Customer has ' +
        this.db.settings.issueWindow +
        ' min to choose',
      tone: 'warn',
    });
    return true;
  }
  resolveIssue(o, kind, m, opt = {}) {
    const is = o.issue,
      it = o.items[is.idx],
      lost = is.unit * is.qty,
      E = (text, tone) => o.events.push({ t: this.hm(m), day: o.day, text, tone: tone || '' });
    let k = kind;
    if (k === 'noresp') {
      E(
        'No reply within ' + this.db.settings.issueWindow + " min; customer's checkout choice applied",
        'warn',
      );
      k = is.fallback;
      is.viaFallback = true;
    }
    if (k === 'replace' || k === 'topup') {
      const cheap = is.offers.filter((x) => x.p <= is.unit),
        dear = is.offers.filter((x) => x.p > is.unit),
        x = k === 'replace' ? cheap[0] || dear[0] : dear[0] || cheap[0];
      if (!x) k = 'remove';
      else {
        it.removed = true;
        o.items.push({ name: x.n, qty: is.qty, price: x.p * is.qty, rx: false, removed: false, repl: true });
        is.chosen = x;
        const diff = (x.p - is.unit) * is.qty;
        if (diff > 0) {
          o.ours += diff;
          is.topup = diff;
          k = 'topup';
          E(
            'Customer paid ' + this.fmt(diff) + ' top-up via Nova Pay; replacement ' + x.n + ' ×' + is.qty,
            'good',
          );
        } else {
          k = 'replace';
          E(
            'Customer chose replacement: ' +
              x.n +
              ' ×' +
              is.qty +
              (diff < 0 ? '; ' + this.fmt(-diff) + ' difference refunded via Nova Pay' : ''),
            'good',
          );
          if (diff < 0) this.addRefund(o, -diff, 'Partial', opt);
        }
      }
    }
    if (k === 'remove') {
      it.removed = true;
      E(
        'Customer removed ' + it.name + '; ' + this.fmt(lost) + ' partial refund via Nova Pay initiated',
        'warn',
      );
      this.addRefund(o, lost, 'Partial', opt);
    }
    if (k === 'cancel') E('Customer cancelled the order during the item issue', 'bad');
    is.phase = 'done';
    is.outcome = k;
    is.endMin = m;
  }
  finishIssue(o, kind) {
    if (!o.issue || o.issue.phase !== 'wait') return;
    const m = this.nowMin();
    this.resolveIssue(o, kind, m);
    if (o.issue.outcome === 'cancel') {
      o.declineReason = 'Customer cancelled';
      this.applyStage(o, 10, m);
    } else this.applyStage(o, 5, m);
  }
  issueOutcome(o) {
    const is = o.issue;
    if (is.phase === 'wait') return ['Waiting on customer', 'amber'];
    const a = is.viaFallback ? ' (no reply)' : '';
    const r = {
      replace: ['Replaced: ' + (is.chosen ? is.chosen.n : ''), 'green'],
      topup: ['Top-up ' + this.fmt(is.topup || 0) + ': ' + (is.chosen ? is.chosen.n : ''), 'green'],
      remove: ['Removed, refunded', 'grey'],
      cancel: ['Cancelled', 'red'],
    }[is.outcome] || ['Resolved', 'grey'];
    return [r[0] + a, r[1]];
  }
  missOrder(o) {
    const m = this.nowMin(),
      p = this.db.ops[o.store];
    o.declineReason = 'Missed';
    this.applyStage(o, 10, m);
    if (!p) return;
    p.missRow++;
    if (p.missRow >= this.db.settings.autoPause && !p.autoPaused) {
      p.autoPaused = true;
      o.events.push({
        t: this.hm(m),
        day: 0,
        text: 'Store auto-paused after ' + p.missRow + ' missed orders in a row',
        tone: 'bad',
      });
      return 'paused';
    }
  }
  makeDispute(o, status, note, opt = {}) {
    const it = o.items.filter((i) => !i.removed).sort((a, b) => a.price - b.price)[0],
      m = o.lastMin + 25;
    const rf = this.addRefund(o, it.price, 'Partial', opt);
    rf.status = 'Completed';
    rf.min = m;
    o.events.push({
      t: this.hm(m),
      day: o.day,
      text:
        'Customer reported ' +
        it.name +
        ' missing (photo attached); ' +
        this.fmt(it.price) +
        ' refunded via Nova Pay',
      tone: 'warn',
    });
    o.events.push({
      t: this.hm(m + 15),
      day: o.day,
      text: 'Store disputed the refund: “' + note + '”',
      tone: 'warn',
    });
    const d = {
      id: 'DP-' + this.db.nextDp++,
      orderId: o.id,
      store: o.store,
      cust: o.cust,
      amount: it.price,
      item: it.name,
      note,
      status,
      day: o.day,
      min: m + 15,
    };
    if (status === 'Rejected')
      o.events.push({
        t: this.hm(m + 50),
        day: o.day,
        text: 'Dispute ' + d.id + ' rejected by Kunle; customer refund stands',
        tone: 'note',
      });
    this.db.disputes.push(d);
    return d;
  }
  settleDispute(d, up) {
    d.status = up ? 'Upheld' : 'Rejected';
    this.orderEvent(
      d.orderId,
      up
        ? 'Dispute ' + d.id + ' upheld by ' + this.who() + '; ' + this.fmt(d.amount) + ' added back to the store payout'
        : 'Dispute ' + d.id + ' rejected by ' + this.who() + '; customer refund stands',
      'note',
    );
    this.db.notifs.push({
      toL: 'Store',
      who: this.store(d.store).name,
      ch: 'Push',
      type: 'Dispute ' + (up ? 'upheld' : 'rejected'),
      ok: true,
      day: 0,
      min: this.nowMin(),
    });
    this.toast(up ? 'Dispute upheld · store paid back' : 'Dispute rejected · refund stands');
    this.sync('settleDispute', { disputeId: d.id, orderId: d.orderId, outcome: d.status });
  }

  seed() {
    const D = this.props.data,
      S = D.seed;
    this.t0 = Date.now();
    this.STORES = this.STORES.filter((s) => !s.fromApp);
    const r = this.rng(20261017),
      pick = (a) => a[Math.floor(r() * a.length)];
    const db = (this.db = {
      orders: [],
      refunds: [],
      review: [],
      notifs: [],
      paused: {},
      blocked: {},
      disputes: [],
      nextIs: 401,
      nextDp: 301,
      nextId: 48220,
      nextRv: 3107,
      nextRf: 9001,
      partners: clone(D.config.partnerStatus),
      platforms: clone(D.config.platforms),
      settings: { ...clone(D.config.settings), banners: this.bannersFrom(D.config.banners), team: clone(D.config.team) },
      templates: clone(D.config.templates),
      banners: this.bannersFrom(D.config.banners),
      nextBn: D.config.settings.nextBn,
      team: clone(D.config.team),
    });
    db.ops = {};
    this.STORES.forEach((st) => {
      const h = this.hash(st.id),
        second = {
          Food: 'Food handler permit',
          Groceries: 'NAFDAC registration',
          Pharmacy: 'PCN premises licence',
          More: 'Trade permit',
        }[st.cat];
      db.ops[st.id] = {
        mode: 'open',
        missRow: 0,
        autoPaused: false,
        prep: [15, 20, 25, 30][h % 4],
        docs: [
          { name: 'CAC certificate', exp: 'Permanent', expired: false },
          {
            name: second,
            exp: 1 + (h % 27) + ' ' + ['Jan', 'Mar', 'Jun', 'Sep', 'Nov'][h % 5] + ' 2027',
            expired: false,
          },
        ],
        staff: [
          [st.contact, 'Owner'],
          [['Ade', 'Bisi', 'Chuka', 'Dami', 'Efe'][h % 5] + ' ' + ['O.', 'A.', 'N.', 'K.'][h % 4], 'Manager'],
          ['Front counter', 'Staff'],
        ],
        bank: ['GTBank', 'Access Bank', 'Zenith Bank', 'UBA', 'Kuda'][h % 5] + ' •••• ' + (1000 + (h % 9000)),
        payout: 'Paid · today, 9:00 am',
      };
    });
    Object.entries(S.storeSetup).forEach(([id, x]) => Object.assign(db.ops[id], clone(x)));
    this.seedApps(db);
    const healthy = {
      indrive: { enabled: true, status: 'Connected' },
      bolt: { enabled: true, status: 'Connected' },
      kwik: { enabled: true, status: 'Connected' },
    };
    const pools = {
      Food: this.STORES.filter((s) => s.cat === 'Food'),
      Groceries: this.STORES.filter((s) => s.cat === 'Groceries'),
      Pharmacy: this.STORES.filter((s) => s.cat === 'Pharmacy'),
      More: this.STORES.filter((s) => s.cat === 'More'),
    };
    const storePick = () => {
      const x = r();
      return pick(x < 0.6 ? pools.Food : x < 0.85 ? pools.Groceries : x < 0.97 ? pools.Pharmacy : pools.More)
        .id;
    };
    const srcPick = (cat) => {
      const x = r();
      if (cat !== 'Food') return x < 0.6 ? 'Chowdeck' : 'Glovo';
      return x < 0.55 ? 'Chowdeck' : x < 0.85 ? 'Glovo' : 'Heyfood';
    };
    const mkItems = (sid, n) => {
      const m = this.MENU[sid];
      return [...m.keys()]
        .sort(() => r() - 0.5)
        .slice(0, Math.min(n, m.length))
        .map((i) => {
          const q = 1 + Math.floor(r() * 2);
          return { name: m[i][0], qty: q, price: m[i][1] * q, rx: !!m[i][2], removed: false };
        });
    };
    const build = (p, final, opt) => {
      const o = this.makeOrder(p);
      let m = o.min;
      const extra = final === 10 ? p.declineAt || 4 : final;
      for (let k = 1; k <= extra; k++) {
        m +=
          k === 8 ? 12 + Math.floor(r() * 8) : k === 9 ? 15 + Math.floor(r() * 12) : 1 + Math.floor(r() * 3);
        if (k === 5 && p.partialIdx != null) {
          o.partial = {
            removed: p.partialIdx,
            amount: p.partialIdx.reduce((a, i) => a + o.items[i].price, 0),
          };
          p.partialIdx.forEach((i) => (o.items[i].removed = true));
        }
        this.applyStage(o, k, m, { seed: true, partners: healthy, r });
        if (k === 4 && p.issue && this.startIssue(o, m + 1)) {
          if (p.issue !== 'wait') this.resolveIssue(o, p.issue, m + 3, { seed: true });
          m += 4;
        }
      }
      if (final === 10) this.applyStage(o, 10, m + 2, { seed: true, partners: healthy });
      o.dispatchSecs = 35 + Math.floor(r() * 120);
      db.orders.push(o);
      return o;
    };
    const reserved = { 'WZ-47102': 1, 'WZ-46881': 1, 'WZ-46620': 1, 'WZ-46093': 1 };
    const hist = [];
    for (let d = 29; d >= 1; d--) {
      const n = d === 1 ? 12 : 5 + Math.floor(r() * 6);
      for (let i = 0; i < n; i++) hist.push({ day: d, min: 480 + Math.floor(r() * 840) });
    }
    hist.sort((a, b) => b.day - a.day || a.min - b.min);
    let nid = 45200;
    hist.forEach((h) => {
      let id;
      do {
        id = 'WZ-' + nid++;
      } while (reserved[id]);
      const sid = storePick(),
        st = this.store(sid),
        fin = r() < 0.07 ? 10 : 9;
      let iss =
        st.cat === 'Food' && r() < 0.08 ? pick(['replace', 'topup', 'remove', 'noresp', 'cancel']) : null;
      if (fin === 10 && iss !== 'cancel') iss = null;
      build(
        {
          id,
          cust: 1 + Math.floor(r() * 11),
          store: sid,
          items: mkItems(sid, 2 + Math.floor(r() * 3)),
          source: srcPick(st.cat),
          method: r() < 0.3 ? 'Screenshot' : 'Connected',
          day: h.day,
          min: h.min,
          conf: 'High',
          issue: iss,
          declineReason:
            iss === 'cancel'
              ? 'Customer cancelled'
              : pick(['Out of stock', 'Too busy', 'Closing soon', 'Missed']),
        },
        iss === 'cancel' ? 10 : fin,
      );
    });
    const I = (name, qty, unit, rx) => ({ name, qty, price: unit * qty, rx: !!rx, removed: false });
    const items = (l) => l.map((i) => I(i.name, i.qty, i.unit, i.rx));
    S.pastOrders.forEach(({ finalStage, ...p }) => build({ ...p, items: items(p.items) }, finalStage));
    const today = [];
    for (let i = 0; i < 34; i++) today.push(420 + Math.floor(r() * 440));
    today.sort((a, b) => a - b);
    today.forEach((min, i) => {
      const sid = storePick(),
        st = this.store(sid),
        items = mkItems(sid, 2 + Math.floor(r() * 3));
      const live = min > 740;
      let final = live ? Math.floor(r() * 9) : r() < 0.06 ? 10 : 9;
      const p = {
        id: 'WZ-' + (48170 + i),
        cust: 1 + Math.floor(r() * 11),
        store: sid,
        items,
        source: srcPick(st.cat),
        method: r() < 0.3 ? 'Screenshot' : 'Connected',
        day: 0,
        min,
        conf: pick(['High', 'High', 'Medium']),
        declineReason: pick(['Out of stock', 'Too busy']),
      };
      if (st.cat === 'Groceries' && items.length > 2 && r() < 0.45 && final >= 5 && final < 10)
        p.partialIdx = [items.length - 1];
      if (i === 31 || i === 33) {
        p.payStatus = 'Expired';
        p.declineReason = 'Payment expired';
        p.declineAt = 2;
        final = 10;
      }
      const o = build(p, final);
      if (live && final < 9) o.since = Date.now() - (20 + Math.floor(r() * 480)) * 1000;
    });
    const liveOnes = db.orders.filter((o) => o.day === 0 && o.stage < 9 && o.stage > 1);
    liveOnes.slice(0, 3).forEach((o, i) => (o.since = Date.now() - (12 + i * 6) * 60000));
    const app = (id, ref, sid, items, platform, ours, source, scenario) => {
      const o = this.makeOrder({
        id,
        ref,
        cust: 0,
        store: sid,
        items,
        platform,
        ours,
        source,
        method: 'Connected',
        day: 0,
        min: 862,
        app: true,
        scenario,
      });
      o.since = Date.now() - 90000;
      db.orders.push(o);
    };
    S.appOrders.forEach((p) =>
      app(p.id, p.ref, p.store, items(p.items), p.platform, p.ours, p.source, p.scenario),
    );
    [812, 826, 840].forEach((min, i) =>
      build(
        {
          id: 'WZ-4815' + (5 + i),
          cust: 6 + i,
          store: 'bukka',
          items: mkItems('bukka', 2),
          source: 'Chowdeck',
          method: 'Connected',
          day: 0,
          min,
          declineReason: 'Missed',
        },
        10,
      ),
    );
    db.orders[db.orders.length - 1].events.push({
      t: this.hm(843),
      day: 0,
      text: 'Store auto-paused after 3 missed orders in a row',
      tone: 'bad',
    });
    [790, 848].forEach((min, i) =>
      build(
        {
          id: 'WZ-4815' + (8 + i),
          cust: 2 + i,
          store: 'kili',
          items: mkItems('kili', 2),
          source: 'Glovo',
          method: 'Connected',
          day: 0,
          min,
          declineReason: 'Missed',
        },
        10,
      ),
    );
    S.issueOrders.forEach(({ finalStage, ...p }) =>
      build({ ...p, items: items(p.items), method: 'Connected', day: 0 }, finalStage),
    );
    const W = S.waitingIssueOrder;
    const wi = this.makeOrder({ ...W, cust: 0, items: items(W.items), method: 'Connected', day: 0 });
    for (let k = 1; k <= 4; k++) this.applyStage(wi, k, W.min + k, { seed: true, partners: healthy });
    this.startIssue(wi, W.min + 5);
    wi.issue.at = Date.now() - 70000;
    db.orders.push(wi);
    const notes = S.disputeNotes;
    db.orders
      .filter(
        (o) => o.stage === 9 && o.day <= 2 && !o.app && !o.issue && o.cat === 'Food' && o.items.length > 1,
      )
      .slice(-3)
      .forEach((o, i) => this.makeDispute(o, i === 0 ? 'Rejected' : 'Open', notes[i], { seed: true }));
    Object.entries(S.storeOverrides).forEach(([id, x]) => Object.assign(db.ops[id], clone(x)));
    Object.entries(S.expiredDocs).forEach(([id, x]) =>
      Object.assign(db.ops[id].docs[x.index], { expired: true, exp: x.exp }),
    );
    const rv = (p) =>
      db.review.push({
        id: 'RV-' + db.nextRv++,
        rxVerified: false,
        rxRequested: false,
        images: 1,
        blur: false,
        cropped: false,
        address: '',
        ...p,
        uploadedAt: Date.now() - p.ago * 60000,
      });
    S.reviewQueue.forEach((p) => rv(clone(p)));
    this.lastBridge = null;
    return db;
  }

  makeOrder(p) {
    const st = this.store(p.store),
      items = p.items,
      sub = items.reduce((a, i) => a + i.price, 0);
    const platform = p.platform || sub + 1200 + Math.round((sub * 0.12) / 50) * 50;
    const disc = (this.db.platforms[this.plat(p.source)] || {}).discount || 15;
    const ours = p.ours || Math.round((platform * (1 - disc / 100)) / 50) * 50;
    const digits = p.id.slice(3),
      ref = p.ref || 'NP-' + digits + (this.hash(p.id) % 10);
    const o = {
      id: p.id,
      ref,
      acct: '9012' + ref.slice(3),
      cust: p.cust,
      store: p.store,
      cat: st.cat,
      area: st.area,
      source: p.source,
      method: p.method,
      items,
      platform,
      ours,
      margin: Math.round((ours * 0.07) / 10) * 10,
      stage: 0,
      reached: 0,
      since: Date.now(),
      movedAt: 0,
      day: p.day,
      min: p.min,
      lastMin: p.min,
      events: [],
      partner: null,
      rider: '',
      plate: '',
      bookingId: '',
      riderCost: 0,
      dist: 0,
      partial: null,
      rx: items.some((i) => i.rx),
      payStatus: p.payStatus || null,
      declineReason: p.declineReason || '',
      app: !!p.app,
      scenario: p.scenario || 'normal',
      noRider: false,
      conf: p.conf || 'High',
      images: p.images || 1,
      approvedBy: p.approvedBy || '',
      manual: null,
      deliveryMins: 0,
      notes: [],
      fromApp: false,
    };
    o.events.push({
      t: this.hm(p.min),
      day: p.day,
      text:
        p.method === 'Screenshot'
          ? 'Screenshot uploaded (' +
            p.source +
            ' · ' +
            st.cat +
            ' · ' +
            o.images +
            ' image' +
            (o.images > 1 ? 's' : '') +
            ')'
          : 'Cart pulled from ' + p.source + ' (connected account)',
      tone: '',
    });
    return o;
  }
  activePartners(opt = {}) {
    const ps = opt.partners || this.db.partners;
    return this.PARTNERS.filter((p) => ps[p.id].enabled && ps[p.id].status !== 'Error');
  }
  isLarge(o) {
    return o.cat === 'Groceries' && (o.ours >= this.db.settings.largeAbove || o.items.length > 4);
  }
  quotes(o, partners) {
    const r = this.rng(this.hash(o.id)),
      out = [],
      w = this.db.settings.weight / 100,
      big = this.isLarge(o);
    for (const p of this.PARTNERS) {
      const n = p.id === 'kwik' ? 1 : 2,
        ok = this.activePartners({ partners }).some((x) => x.id === p.id);
      for (let i = 0; i < n; i++) {
        const dist = +(0.4 + r() * 3.2).toFixed(1),
          base = { indrive: 250, bolt: 230, kwik: 300 }[p.id];
        const price = Math.round((600 + dist * base + r() * 300) / 50) * 50,
          eta = Math.round(dist * 3 + 2 + r() * 3),
          ang = r() * Math.PI * 2;
        const rr = this.RIDERS[p.id][(this.hash(o.id) + i) % this.RIDERS[p.id].length];
        const vehicle = p.id === 'kwik' ? 'Van' : i === 1 && p.id === 'indrive' ? 'Car' : 'Bike';
        if (ok && dist <= this.db.settings.radius)
          out.push({
            key: p.id + i,
            partner: p.id,
            pname: p.name,
            color: p.color,
            pre: p.pre,
            rider: rr[0],
            plate: rr[1],
            dist,
            price,
            eta,
            ang,
            vehicle,
            unsuitable: big && vehicle === 'Bike' && this.db.settings.largeCar,
          });
      }
    }
    if (!out.length) return out;
    const ds = out.map((q) => q.dist),
      ps = out.map((q) => q.price),
      minD = Math.min(...ds),
      maxD = Math.max(...ds),
      minP = Math.min(...ps),
      maxP = Math.max(...ps);
    out.forEach((q) => {
      q.score = Math.max(
        0,
        Math.round(
          100 *
            (w * (1 - (q.dist - minD) / (maxD - minD || 1)) +
              (1 - w) * (1 - (q.price - minP) / (maxP - minP || 1))),
        ) - (q.unsuitable ? 30 : 0),
      );
      q.minD = q.dist === minD;
      q.minP = q.price === minP;
    });
    return out;
  }
  best(qs) {
    return qs.reduce((a, b) => (b.score > a.score ? b : a));
  }
  reason(q) {
    if (!q) return '';
    if (q.manual) return 'Chosen manually by admin';
    if (q.minD && q.minP) return 'Closest + lowest price';
    if (q.minD) return 'Closest rider';
    if (q.minP) return 'Lowest price';
    return 'Best balance of distance and price';
  }
  setRider(o, q, manual) {
    o.partner = q.partner;
    o.partnerName = q.pname;
    o.rider = q.rider;
    o.plate = q.plate;
    o.dist = q.dist;
    o.riderCost = q.price;
    o.quoteKey = q.key;
    o.manual = manual ? q.key : null;
    o.vehicle = q.vehicle;
    o.bookingId = q.pre + '-' + o.id.slice(3) + ((this.hash(q.key) % 90) + 10);
    if (o.app) {
      o.rider = 'Emeka O.';
      o.plate = 'LAG 482 KJA';
    }
  }
  assign(o, opt) {
    const qs = this.quotes(o, opt.partners);
    if (!qs.length) return false;
    let q = o.manual ? qs.find((x) => x.key === o.manual) : null;
    if (!q) q = o.app ? qs.find((x) => x.partner === 'indrive') || this.best(qs) : this.best(qs);
    this.setRider(o, q, !!o.manual);
    return true;
  }
  addRefund(o, amount, type, opt = {}) {
    const rf = {
      id: 'RF-' + this.db.nextRf++,
      orderId: o.id,
      cust: o.cust,
      amount,
      type,
      status: opt.seed ? (o.day > 0 ? 'Completed' : 'Initiated') : 'Initiated',
      day: o.day,
      min: o.lastMin,
      at: Date.now(),
    };
    rf.ref = 'NP-' + (900000 + this.db.nextRf);
    this.db.refunds.push(rf);
    return rf;
  }
  applyStage(o, k, m, opt = {}) {
    const E = (text, tone) => o.events.push({ t: this.hm(m), day: o.day, text, tone: tone || '' });
    o.lastMin = m;
    if (k === 1) {
      if (o.method === 'Screenshot')
        E(
          'Cart extracted, ' +
            o.items.length +
            ' items; confidence ' +
            o.conf +
            '; ' +
            (o.approvedBy ? 'approved by ' + o.approvedBy : 'auto-approved'),
        );
      E('Quote sent ' + this.fmt(o.ours) + ' (saves ' + this.fmt(o.platform - o.ours) + ')');
    } else if (k === 2) E('Nova Pay virtual account issued (' + this.acctFmt(o.acct) + ')');
    else if (k === 3) {
      E('Payment received via Nova Pay (Ref ' + o.ref + ')', 'good');
      o.paidMin = m;
    } else if (k === 4) E('Store notified (Email ✓, Push ✓, WhatsApp ✓)');
    else if (k === 5) {
      const p = this.db.ops && this.db.ops[o.store],
        busy = p && p.mode === 'busy',
        prep = (p ? p.prep : 20) + (busy ? this.db.settings.busyExtra : 0);
      o.prep = prep;
      if (p) p.missRow = 0;
      if (o.rx) E('Store pharmacist verified the prescription (valid; name and date match)', 'good');
      if (o.partial) {
        const n = o.partial.removed.length;
        E(
          'Store accepted, ' +
            n +
            ' item' +
            (n > 1 ? 's' : '') +
            ' unavailable; ' +
            this.fmt(o.partial.amount) +
            ' partial refund via Nova Pay initiated',
          'warn',
        );
        this.addRefund(o, o.partial.amount, 'Partial', opt);
      } else
        E(
          'Store accepted · prep time ' +
            prep +
            ' min' +
            (busy ? ' (busy mode +' + this.db.settings.busyExtra + ')' : ''),
          'good',
        );
    } else if (k === 6) E('Dispatch broadcast to ' + this.activePartners(opt).length + ' partners');
    else if (k === 7) {
      if (!this.assign(o, opt)) {
        o.noRider = true;
        E('No rider found within ' + this.db.settings.radius + ' km', 'bad');
        return false;
      }
      o.noRider = false;
      if (!opt.seed) o.dispatchSecs = Math.round(this.tisSec(o));
      E(
        'Rider selected: ' +
          o.partnerName +
          ', ' +
          o.dist +
          ' km, ' +
          this.fmt(o.riderCost) +
          '; booking ' +
          o.bookingId +
          ' created',
      );
    } else if (k === 8) E('Picked up by ' + o.rider);
    else if (k === 9) {
      E('Delivered', 'good');
      o.deliveryMins = m - (o.paidMin || o.min);
    } else if (k === 10) {
      if (o.issue && o.issue.phase === 'wait') {
        o.issue.phase = 'done';
        o.issue.outcome = 'cancel';
      }
      if (o.declineReason === 'Missed') {
        E(
          "Store didn't accept within " +
            this.mmss(this.db.settings.autoDecline) +
            '; auto-declined, refund via Nova Pay initiated',
          'bad',
        );
        this.addRefund(o, o.ours, 'Full', opt);
      } else if (o.declineReason === 'Customer cancelled') {
        E('Order cancelled; full refund via Nova Pay initiated', 'bad');
        this.addRefund(o, o.ours - this.refunded(o.id), 'Full', opt);
      } else if (o.declineReason === 'Payment expired')
        E('Nova Pay account expired, no payment received', 'bad');
      else if (o.declineReason === 'Payment failed') E('Nova Pay payment failed (bank reversal)', 'bad');
      else if (o.declineReason === 'Cancelled by admin') {
        E('Order cancelled by admin' + (o.reached >= 3 ? '; refund via Nova Pay initiated' : ''), 'bad');
        if (o.reached >= 3) this.addRefund(o, o.ours - (o.partial ? o.partial.amount : 0), 'Full', opt);
      } else {
        E('Store declined (' + o.declineReason + '); refund via Nova Pay initiated', 'bad');
        this.addRefund(o, o.ours, 'Full', opt);
      }
    }
    if (k < 10) o.reached = Math.max(o.reached, k);
    o.stage = k;
    o.since = Date.now();
    o.movedAt = opt.seed ? 0 : Date.now();
    return true;
  }
  orderEvent(id, text, tone) {
    const o = this.db.orders.find((x) => x.id === id);
    if (o) o.events.push({ t: this.hm(this.nowMin()), day: 0, text, tone: tone || '' });
  }

  newOrder(p) {
    const o = this.makeOrder({ ...p, id: p.id || 'WZ-' + this.db.nextId++, day: 0, min: this.nowMin() });
    this.db.orders.push(o);
    return o;
  }
  spawn() {
    const db = this.db,
      rand = Math.random;
    const stores = this.STORES.filter((s) => this.canTake(s.id));
    if (!stores.length) return;
    const st = stores[Math.floor(rand() * stores.length)];
    const plats = Object.keys(db.platforms).filter((k) => {
      const P = db.platforms[k];
      return P.visible && P.cats[st.cat] && (P.connect || P.shots);
    });
    if (!plats.length) return;
    const pk = plats[Math.floor(rand() * plats.length)],
      P = db.platforms[pk];
    const cust = 1 + Math.floor(rand() * 11);
    if (db.blocked[cust]) return;
    const m = this.MENU[st.id],
      items = m.slice(0, 2 + Math.floor(rand() * (m.length - 1))).map((x) => {
        const q = 1 + Math.floor(rand() * 2);
        return { name: x[0], qty: q, price: x[1] * q, rx: !!x[2], removed: false };
      });
    const shot = P.shots && (!P.connect || rand() < 0.3);
    if (shot) {
      const score = Math.round(55 + rand() * 44),
        conf = score >= 85 ? 'High' : score >= 70 ? 'Medium' : 'Low';
      const rx = items.some((i) => i.rx);
      if (score >= db.settings.autoApprove && !(st.cat === 'Pharmacy' && db.settings.alwaysPharmacy)) {
        const o = this.newOrder({ cust, store: st.id, items, source: P.name, method: 'Screenshot', conf });
        o.movedAt = Date.now();
        this.applyStage(o, 1, this.nowMin());
      } else
        db.review.push({
          id: 'RV-' + db.nextRv++,
          cust,
          store: st.id,
          source: P.name,
          conf,
          score,
          uploadedAt: Date.now(),
          images: st.cat === 'Groceries' ? 2 : 1,
          rx,
          rxAttached: rand() < 0.5,
          rxVerified: false,
          blur: conf === 'Low',
          cropped: false,
          total: items.reduce((a, i) => a + i.price, 0) + 1500,
          address: 'Lagos',
          items: items.map((i) => ({
            name: i.name,
            variant: '',
            qty: i.qty,
            price: i.price,
            low: conf !== 'High' && rand() < 0.4,
            rx: i.rx,
          })),
          low: { total: conf === 'Low' },
        });
    } else {
      const o = this.newOrder({ cust, store: st.id, items, source: P.name, method: 'Connected' });
      o.movedAt = Date.now();
    }
  }
  simStep() {
    const db = this.db,
      s = this.state;
    const live = db.orders.filter(
      (o) =>
        o.day === 0 &&
        o.stage < 9 &&
        !o.app &&
        !o.noRider &&
        !o.payStatus &&
        !(o.issue && o.issue.phase === 'wait'),
    );
    if (Math.random() < 0.35 || live.length < 12) this.spawn();
    const c = live.filter((o) => !(o.id === s.dSel && s.finding));
    if (!c.length) return;
    const o = c[Math.floor(Math.random() * c.length)],
      m = this.nowMin();
    if (o.stage === 4 && !o.issue && o.cat === 'Food' && Math.random() < 0.05 && this.startIssue(o, m))
      return;
    if (o.stage === 4 && Math.random() < 0.06) {
      const why = ['Out of stock', 'Too busy', 'Missed'][Math.floor(Math.random() * 3)];
      if (why === 'Missed') this.missOrder(o);
      else {
        o.declineReason = why;
        this.applyStage(o, 10, m);
      }
      return;
    }
    if (
      o.stage === 4 &&
      !o.partial &&
      !o.issue &&
      db.settings.partial[o.cat] &&
      o.items.length > 2 &&
      Math.random() < 0.15
    ) {
      const idx = o.items.length - 1;
      o.items[idx].removed = true;
      o.partial = { removed: [idx], amount: o.items[idx].price };
    }
    this.applyStage(o, o.stage + 1, m);
  }
  readBridge() {
    let raw;
    try {
      raw = localStorage.getItem('wheez:bridge');
    } catch (e) {
      return false;
    }
    if (!raw || raw === this.lastBridge) return false;
    this.lastBridge = raw;
    let b;
    try {
      b = JSON.parse(raw);
    } catch (e) {
      return false;
    }
    let ch = false;
    for (const bo of b.orders || []) {
      const o = this.db.orders.find((x) => x.id === bo.key);
      if (!o) continue;
      const target = bo.declined ? 10 : Math.min(9, 4 + bo.step);
      if (target <= o.stage && !(target === 10 && o.stage !== 10)) continue;
      const path = [];
      if (target === 10) {
        for (let k = o.stage + 1; k <= 4; k++) path.push(k);
        path.push(10);
      } else for (let k = o.stage + 1; k <= target; k++) path.push(k);
      for (const k of path) {
        if (k === 5 && o.scenario === 'partial' && !o.partial) {
          o.items[2].removed = o.items[3].removed = true;
          o.partial = { removed: [2, 3], amount: 4700 };
        }
        if (k === 10) o.declineReason = 'Too busy';
        this.applyStage(o, k, this.nowMin());
      }
      o.fromApp = true;
      ch = true;
    }
    return ch;
  }
  tick() {
    if (!this.db) return;
    this.readBridge();
    if (!this.state.paused) {
      this.acc = (this.acc || 0) + 1;
      if (this.acc >= 3) {
        this.acc = 0;
        this.simStep();
      }
    }
    const now = Date.now();
    for (const o of this.db.orders)
      if (o.issue && o.issue.phase === 'wait' && !this.issueLeft(o)) {
        this.finishIssue(o, 'noresp');
        this.toast(o.id + ': no reply, checkout choice applied');
      }
    for (const rf of this.db.refunds)
      if (rf.status === 'Processing' && now - rf.at > 5000) {
        rf.status = 'Completed';
        this.orderEvent(rf.orderId, 'Refund via Nova Pay: Completed (' + this.fmt(rf.amount) + ')', 'good');
      }
    this.setState({ clock: now });
  }
  ui() {
    return {
      page: 'overview',
      clock: 0,
      cat: 'All',
      range: 'today',
      q: '',
      qFocus: false,
      bell: false,
      demo: false,
      banner: true,
      loading: false,
      tableErr: false,
      drawer: null,
      ent: null,
      dlg: null,
      toast: null,
      menu: null,
      sorts: {},
      pages: {},
      bf: { source: 'All', method: 'All', store: 'All', area: 'All', partner: 'All' },
      of: { status: 'All', source: 'All', method: 'All' },
      storesTab: 'All',
      notifCh: 'All',
      tpl: 'Quote ready',
      setTab: 'Pricing',
      rvSel: null,
      rvZoom: 1,
      rvImg: 0,
      dSel: null,
      finding: false,
      chartIn: false,
      paused: false,
      dirty: false,
      dlgText: '',
      dlgAmt: '',
      dlgMode: 'full',
      dlgReason: 'Prices unreadable',
    };
  }
  state = this.ui();
  toast(m) {
    clearTimeout(this.tt);
    this.setState({ toast: m });
    this.tt = setTimeout(() => this.setState({ toast: null }), 2400);
  }
  bump() {
    this.setState({ clock: Date.now() });
  }
  go(page, extra = {}) {
    this.setState({ page, menu: null, loading: true, chartIn: false, ...extra });
    clearTimeout(this.lt);
    this.lt = setTimeout(() => this.setState({ loading: false }), 380);
    setTimeout(() => this.setState({ chartIn: true }), 450);
    if (page === 'settings') {
      this.draft = JSON.parse(JSON.stringify(this.db.settings));
      this.tplDraft = { ...this.db.templates };
      this.setState({ dirty: false });
    }
  }
  confirm(title, body, label, fn, danger = true) {
    this.pending = fn;
    this.setState({ dlg: { kind: 'confirm', title, body, label, danger } });
  }
  closeDlg = () => this.setState({ dlg: null });
  dlgOk = () => {
    const d = this.state.dlg;
    if (!d) return;
    const s = this.state;
    if (d.kind === 'confirm') {
      this.pending && this.pending();
    } else if (d.kind === 'refund') {
      const o = this.ord(d.id),
        max = o.ours - this.refunded(o.id);
      const amt =
        s.dlgMode === 'full'
          ? max
          : Math.min(max, Math.max(0, parseInt(String(s.dlgAmt).replace(/\D/g, '')) || 0));
      if (!amt) {
        this.toast('Enter a refund amount');
        return;
      }
      this.addRefund(o, amt, s.dlgMode === 'full' ? 'Full' : 'Partial');
      this.sync('createRefund', { orderId: o.id, amount: amt, type: s.dlgMode === 'full' ? 'Full' : 'Partial' });
      this.orderEvent(o.id, 'Refund via Nova Pay: Initiated (' + this.fmt(amt) + ')', 'warn');
      this.toast(s.dlgMode === 'full' ? 'Refund initiated via Nova Pay' : 'Partial refund issued');
    } else if (d.kind === 'note') {
      if (!s.dlgText.trim()) return;
      this.orderEvent(d.id, 'Note by ' + this.who() + ': ' + s.dlgText.trim(), 'note');
      this.toast('Note added');
      this.sync('addOrderNote', { orderId: d.id, text: s.dlgText.trim() });
    } else if (d.kind === 'reject') {
      this.rvRemove(d.id);
      this.db.notifs.push({
        to: 'customer',
        cust: d.cust,
        ch: 'Push',
        type: 'Cart rejected',
        ok: true,
        day: 0,
        min: this.nowMin(),
      });
      this.toast('Cart rejected · customer notified');
      this.sync('rejectReview', { reviewId: d.id, reason: s.dlgReason });
    } else if (d.kind === 'request') {
      this.rvRemove(d.id);
      this.db.notifs.push({
        to: 'customer',
        cust: d.cust,
        ch: 'Push',
        type: 'Screenshot needs re-upload',
        ok: true,
        day: 0,
        min: this.nowMin(),
      });
      this.toast('Request sent to customer');
      this.sync('requestReupload', { reviewId: d.id, message: s.dlgText.trim() });
    } else if (d.kind === 'addPlatform') {
      const n = s.dlgText.trim();
      if (!n) return;
      const k = n.toLowerCase().replace(/\W/g, '');
      this.db.platforms[k] = {
        name: n,
        connect: false,
        shots: false,
        visible: false,
        discount: 10,
        coming: true,
        cats: { Food: true, Groceries: false, Pharmacy: false, More: false },
      };
      this.toast(n + ' added as Coming soon');
      this.sync('addPlatform', { key: k, name: n });
    } else if (d.kind === 'banner') {
      if (!s.bImg) {
        this.toast('Upload a banner image');
        return;
      }
      if (s.bLink === 'url' && !/^https?:\/\/[^\s.]+\.[^\s]+/.test(s.bUrl)) {
        this.toast('Enter a valid URL (https://…)');
        return;
      }
      const data = {
        name: (s.bName || '').trim() || 'Untitled banner',
        img: s.bImg,
        w: s.bW,
        h: s.bH,
        linkType: s.bLink,
        target: s.bTarget,
        url: s.bLink === 'url' ? s.bUrl.trim() : '',
      };
      if (d.id)
        Object.assign(
          this.db.banners.find((b) => b.id === d.id),
          data,
        );
      else this.db.banners.unshift({ id: 'BN-' + this.db.nextBn++, active: true, ...data });
      this.toast(d.id ? 'Banner updated · live in app' : 'Banner published to the app');
      if (d.id) this.sync('updateBanner', { id: d.id, ...data });
      else this.sync('createBanner', { id: this.db.banners[0].id, active: true, ...data });
    } else if (d.kind === 'invite') {
      const n = s.dlgText.trim();
      if (!n) return;
      if (!this.isRole('Admin')) {
        this.toast('Only Admins can invite team members');
        return;
      }
      this.draft.team.push({ name: n, email: n.split(' ')[0].toLowerCase() + '@wheez.ng', role: 'Support' });
      this.setState({ dirty: true });
      this.toast('Invite sent to ' + n);
      this.sync('inviteTeamMember', this.draft.team[this.draft.team.length - 1]);
    } else if (d.kind === 'doc') {
      this.pending && this.pending();
      this.pending = null;
    } else if (d.kind === 'apInfo') {
      const a = this.db.apps.find((x) => x.id === d.id);
      if (!a || !s.dlgText.trim()) return;
      a.status = 'Needs info';
      a.info = s.dlgText.trim();
      a.reviewer = a.reviewer || this.me().name;
      this.apLog(a, 'More info requested by ' + this.who() + ' (Email ✓, WhatsApp ✓)');
      ['Email', 'WhatsApp'].forEach((ch) =>
        this.db.notifs.push({
          toL: 'Store',
          who: a.biz,
          ch,
          type: 'Application needs info',
          ok: true,
          day: 0,
          min: this.nowMin(),
        }),
      );
      this.toast('Request sent to ' + a.owner);
      const open = this.apChecks(a).filter((c) => !c.ok);
      this.sync('requestApplicationInfo', {
        id: a.id,
        items: (open.length ? open : this.apChecks(a)).map((c) => c.name),
        message: a.info,
      });
    } else if (d.kind === 'apReject') {
      const a = this.db.apps.find((x) => x.id === d.id);
      if (!a) return;
      a.status = 'Rejected';
      a.reason = s.dlgReason;
      a.reviewer = a.reviewer || this.me().name;
      this.apLog(a, 'Rejected by ' + this.who() + ': ' + s.dlgReason + ' (Email ✓)');
      this.db.notifs.push({
        toL: 'Store',
        who: a.biz,
        ch: 'Email',
        type: 'Application not approved',
        ok: true,
        day: 0,
        min: this.nowMin(),
      });
      this.toast(a.biz + ' rejected · vendor emailed');
      this.sync('rejectApplication', { id: a.id, reason: s.dlgReason });
    }
    this.setState({ dlg: null, dlgText: '', dlgAmt: '' });
  };
  ord(id) {
    return this.db.orders.find((o) => o.id === id);
  }
  refunded(id) {
    return this.db.refunds.filter((r) => r.orderId === id).reduce((a, r) => a + r.amount, 0);
  }
  openOrder(id) {
    this.setState({ drawer: id, ent: null, menu: null });
  }
  openEnt(type, id) {
    this.setState({ ent: { type, id }, drawer: null, menu: null });
  }
  rvRemove(id) {
    const db = this.db,
      i = db.review.findIndex((x) => x.id === id);
    if (i < 0) return;
    db.review.splice(i, 1);
    const nx = db.review[Math.min(i, db.review.length - 1)];
    this.setState({ rvSel: nx ? nx.id : null, rvImg: 0, rvZoom: 1 });
  }
  rvApprove(id) {
    const it = this.db.review.find((x) => x.id === id);
    if (!it) return;
    if (it.items.some((i) => i.rx) && !it.rxVerified) {
      this.toast('Verify the prescription first');
      return;
    }
    const platform = Number(it.total) || it.items.reduce((a, i) => a + Number(i.price), 0);
    const o = this.newOrder({
      id: it.fixedId,
      ref: it.fixedRef,
      cust: it.cust,
      store: it.store,
      items: it.items.map((i) => ({
        name: i.name + (i.variant ? ' (' + i.variant + ')' : ''),
        qty: Number(i.qty) || 1,
        price: Number(i.price) || 0,
        rx: !!i.rx,
        removed: false,
      })),
      platform,
      ours: it.fixedId ? 8400 : this.price(platform, it.source, this.store(it.store).cat),
      source: it.source,
      method: 'Screenshot',
      conf: it.conf,
      approvedBy: this.who(),
      images: it.images,
    });
    this.applyStage(o, 1, this.nowMin());
    this.rvRemove(id);
    this.toast('Quote sent · ' + o.id + ' is now Quoted');
    this.sync('approveReview', { reviewId: id, orderId: o.id, quote: o.ours });
  }
  price(platform, source, cat) {
    const st = this.db.settings,
      P = this.db.platforms[this.plat(source)];
    if (st.discType === 'fixed') return Math.max(0, platform - st.fixed);
    const d = Math.max(P ? P.discount : st.discount, 0) * 0 + (P ? P.discount : st.discount);
    const c = st.catDisc[cat];
    return Math.round((platform * (1 - Math.min(d, c || d) / 100)) / 50) * 50;
  }
  runDispatch(id) {
    const o = this.ord(id);
    if (!o) return;
    this.setState({ page: 'dispatch', dSel: id, finding: true, drawer: null });
    setTimeout(() => {
      o.manual = null;
      o.noRider = false;
      if (o.stage === 6) {
        const ok = this.applyStage(o, 7, this.nowMin());
        this.toast(
          ok ? 'Dispatch retried · ' + o.rider + ' (' + o.partnerName + ') selected' : 'No rider found',
        );
      } else {
        const qs = this.quotes(o);
        if (qs.length) {
          const q = this.best(qs);
          this.setRider(o, q, false);
          this.orderEvent(
            o.id,
            'Dispatch retried; ' + q.rider + ' (' + q.pname + ') selected, booking ' + o.bookingId,
            '',
          );
          this.toast('Dispatch retried');
        } else this.toast('No rider found');
      }
      this.setState({ finding: false });
      this.sync('retryDispatch', { orderId: o.id });
    }, 2200);
  }
  chooseRider(o, q) {
    q.manual = true;
    if (o.stage === 6) {
      o.manual = q.key;
      this.applyStage(o, 7, this.nowMin());
    } else {
      this.setRider(o, q, true);
      this.orderEvent(
        o.id,
        'Rider reassigned to ' + q.rider + ' (' + q.pname + ', ' + this.fmt(q.price) + ') by ' + this.who(),
        'note',
      );
    }
    this.toast('Rider reassigned to ' + q.rider);
    this.sync('assignRider', { orderId: o.id, partner: q.partner, quoteKey: q.key, rider: q.rider, price: q.price });
  }
  apAgo(m) {
    return m < 60
      ? m + ' min ago'
      : m < 1440
        ? Math.floor(m / 60) + ' h ago'
        : Math.floor(m / 1440) + (m < 2880 ? ' day ago' : ' days ago');
  }
  apCat(t) {
    return (
      { 'Restaurant / food spot': 'Food', Bakery: 'Food', 'Supermarket / grocery': 'Groceries', Pharmacy: 'Pharmacy' }[
        t
      ] || 'More'
    );
  }
  apChecks(a) {
    return [
      ...a.docs.map((d, i) => ({ ...d, kind: 'doc', i })),
      {
        name: 'Payout account',
        no: a.bank + ' · ' + a.acct + ' · ' + a.acctType,
        req: 1,
        ok: a.bankOk,
        kind: 'bank',
      },
      { name: 'Store address & map pin', no: a.address + ' · ' + a.area, req: 1, ok: a.pinOk, kind: 'pin' },
    ];
  }
  apReady(a) {
    return this.apChecks(a).every((c) => !c.req || c.ok);
  }
  apLog(a, text) {
    a.log.push({ t: 'Today, ' + this.hm(this.nowMin()), text });
  }
  apMatch(a) {
    const n = a.acctName.toUpperCase();
    return (
      n.includes(a.biz.split(' ')[0].toUpperCase()) || n.includes(a.owner.split(' ').slice(-1)[0].toUpperCase())
    );
  }
  // Seed applications come from the API (mock fixture: src/mocks/admin/applications.json).
  seedApps(db) {
    const D = (d) => ({
      ok: false,
      ...d,
      size: d.size || (d.file ? (0.4 + (d.name.length % 9) / 5).toFixed(1) + ' MB' : ''),
    });
    const A = ({ ago, log = [], docs, ...p }) => ({
      hours: 'Mon–Sat 9:00 am–9:00 pm · Sun closed',
      prep: '15–30 min',
      channels: 'Vendor app push, WhatsApp',
      apps: 'Not yet',
      branches: '1',
      photos: 2,
      logo: true,
      c2: '—',
      wa: 'Same as phone',
      freq: 'Weekly',
      acctType: 'Business account',
      role: 'Owner',
      bankOk: false,
      pinOk: false,
      reviewer: '',
      ago,
      ...p,
      docs: docs.map(D),
      log: [{ t: this.apAgo(ago), text: 'Submitted on wheez.ng/sell · phone verified by OTP' }, ...log],
    });
    db.apps = clone(this.props.data.applications || []).map(A);
  }
  apApprove(a) {
    const db = this.db,
      m = this.nowMin(),
      id = 'ap' + a.id.slice(-4),
      cat = this.apCat(a.type);
    if (!this.STORES.find((s) => s.id === id))
      this.STORES.push({
        id,
        name: a.biz,
        cat,
        area: a.area,
        x: 30 + (this.hash(id) % 40),
        y: 30 + (this.hash(id + 'y') % 40),
        contact: a.owner,
        phone: a.phone,
        fromApp: true,
      });
    this.MENU[id] = this.MENU[id] || [];
    db.ops[id] = {
      mode: 'closed',
      missRow: 0,
      autoPaused: false,
      prep: 20,
      docs: a.docs.filter((d) => d.file).map((d) => ({ name: d.name, exp: 'Verified ' + this.hm(m), expired: false })),
      staff: [[a.owner, a.role]],
      bank: a.bank + ' •••• ' + a.acct.slice(-4),
      payout: 'No payouts yet',
    };
    a.status = 'Approved';
    a.storeId = id;
    a.reviewer = a.reviewer || this.me().name;
    a.login = { ch: 'WhatsApp, Email', sent: 'Today, ' + this.hm(m), first: '' };
    this.apLog(a, 'Approved by ' + this.who() + ' · ' + a.biz + ' added to Stores');
    this.apLog(a, 'Login access sent to ' + a.phone + ' (WhatsApp ✓, Email ✓)');
    ['WhatsApp', 'Email'].forEach((ch) =>
      db.notifs.push({ toL: 'Store', who: a.biz, ch, type: 'Vendor login access', ok: true, day: 0, min: m }),
    );
    this.toast(a.biz + ' approved · login sent to ' + a.phone);
    this.sync('approveApplication', { id: a.id });
  }
  docIssuer(n) {
    return /CAC/.test(n)
      ? 'Corporate Affairs Commission'
      : /NIN/.test(n)
        ? 'NIMC · National ID'
        : /passport/i.test(n)
          ? 'Nigeria Immigration Service'
          : /PCN/.test(n)
            ? 'Pharmacists Council of Nigeria'
            : /health|Food/i.test(n)
              ? 'Lagos State Ministry of Health'
              : /Driver/.test(n)
                ? 'FRSC'
                : /Voter/.test(n)
                  ? 'INEC'
                  : 'Document';
  }
  vApps(V) {
    const s = this.state,
      db = this.db,
      L = db.apps,
      tab = s.apTab || 'To review';
    const TABS = [
      ['To review', (a) => a.status === 'New' || a.status === 'In review'],
      ['Needs info', (a) => a.status === 'Needs info'],
      ['Approved', (a) => a.status === 'Approved'],
      ['Rejected', (a) => a.status === 'Rejected'],
      ['All', () => true],
    ];
    V.apTabs = TABS.map(([l, f]) => ({
      label: l,
      n: String(L.filter(f).length),
      bg: tab === l ? '#18181B' : '#fff',
      fg: tab === l ? '#fff' : '#3F3F46',
      onClick: () => this.setState({ apTab: l, apSel: null }),
    }));
    const tone = (st) =>
      ({ New: 'orange', 'In review': 'blue', 'Needs info': 'amber', Approved: 'green', Rejected: 'red' })[st];
    const list = L.filter(TABS.find((t) => t[0] === tab)[1]).filter((a) => this.qOk(a.id, a.biz, a.owner, a.phone)),
      sel = list.find((a) => a.id === s.apSel) || list[0];
    V.apList = list.map((a) => {
      const c = this.apChecks(a),
        on = sel && a.id === sel.id,
        cat = this.apCat(a.type),
        t = this.chip(tone(a.status));
      return {
        biz: a.biz,
        ago: this.apAgo(a.ago),
        sub: a.type + ' · ' + a.area,
        st: a.status,
        sBg: t.bg,
        sFg: t.fg,
        checks: c.filter((x) => x.ok).length + ' of ' + c.length + ' checks',
        bd: on ? '#F2622E' : 'transparent',
        bgc: on ? '#FFF4EE' : '#fff',
        catC: this.CATC[cat],
        catD: this.CAT_D[cat],
        onClick: () => this.setState({ apSel: a.id }),
      };
    });
    V.apNone = !list.length;
    V.apHas = !!sel;
    V.apCount = String(list.length);
    if (!sel) return;
    const a = sel,
      C = this.apChecks(a),
      live = a.status !== 'Approved' && a.status !== 'Rejected',
      done = C.filter((c) => c.ok).length,
      ready = this.apReady(a),
      t = this.chip(tone(a.status)),
      match = this.apMatch(a);
    const touch = () => {
      if (a.status === 'New') {
        a.status = 'In review';
        a.reviewer = this.me().name;
        this.apLog(a, 'Review started by ' + this.who());
      }
    };
    const setOk = (c, v) => {
      if (c.kind === 'doc') a.docs[c.i].ok = v;
      else if (c.kind === 'bank') a.bankOk = v;
      else a.pinOk = v;
      touch();
      this.apLog(a, (v ? this.who() + ' verified ' : this.who() + ' unticked ') + c.name);
      this.bump();
    };
    V.ap = {
      biz: a.biz,
      st: a.status,
      sBg: t.bg,
      sFg: t.fg,
      sub: a.id + ' · ' + a.type + ' · submitted ' + this.apAgo(a.ago),
      done: String(done),
      total: String(C.length),
      pct: Math.round((done / C.length) * 100) + '%',
      barC: ready ? '#16A34A' : '#F2622E',
      reviewer: a.reviewer ? a.reviewer : 'Not picked up',
      checks: C.map((c) => {
        const missing = c.kind === 'doc' && c.file === null,
          sub =
            c.kind === 'bank'
              ? 'Resolved name: ' +
                a.acctName +
                (match ? ' · matches application' : ' · does not match business or owner')
              : '';
        return {
          name: c.name,
          req: c.req ? 'Required' : 'Optional',
          reqC: c.req ? '#B91C1C' : '#71717A',
          no: c.no,
          sub,
          hasSub: !!sub,
          subC: match ? '#15803D' : '#B91C1C',
          hasFile: !!c.file,
          file: c.file || '',
          missing,
          okT: c.ok ? 'Verified' : 'Verify',
          ...this.tog(!!c.ok, () => {
            if (!live) {
              this.toast('This application is ' + a.status.toLowerCase());
              return;
            }
            if (missing && !c.ok) {
              this.toast('No file uploaded. Request it from the vendor');
              return;
            }
            setOk(c, !c.ok);
          }),
          view: () => {
            this.pending = live && !c.ok ? () => setOk(c, true) : null;
            this.setState({
              dlg: {
                kind: 'doc',
                title: c.name,
                label: live && !c.ok ? 'Mark verified' : 'Done',
                doc: {
                  name: c.name,
                  no: c.no,
                  file: c.file,
                  size: c.size,
                  holder: /ID/.test(c.name) ? a.owner : a.biz,
                  issuer: this.docIssuer(c.name),
                },
              },
            });
          },
        };
      }),
      secs: [
        {
          t: 'Business',
          rows: [
            ['Business name', a.biz],
            ['Type', a.type],
            ['Sells', a.sells],
            ['Description', a.desc],
            ['Branches', a.branches],
            ['Already on', a.apps],
            ['Logo & photos', (a.logo ? 'Logo + ' : '') + a.photos + ' photos'],
          ],
        },
        {
          t: 'Location & hours',
          rows: [
            ['Address', a.address],
            ['Area', a.area],
            ['Landmark', a.landmark],
            ['Hours', a.hours],
            ['Prep time', a.prep],
          ],
        },
        {
          t: 'Contact',
          rows: [
            ['Owner / manager', a.owner + ' (' + a.role + ')'],
            ['Phone', a.phone + ' · OTP verified'],
            ['WhatsApp', a.wa],
            ['Email', a.email],
            ['New orders via', a.channels],
            ['Second contact', a.c2],
          ],
        },
        {
          t: 'Payouts',
          rows: [
            ['Bank', a.bank],
            ['Account number', a.acct],
            ['Account name', a.acctName],
            ['Account type', a.acctType],
            ['Payout frequency', a.freq],
          ],
        },
      ].map((x) => ({ t: x.t, rows: x.rows.map(([k, v]) => ({ k, v: v || '—' })) })),
      log: a.log.slice().reverse(),
      hasNote: a.status === 'Needs info' || a.status === 'Rejected',
      noteT: a.status === 'Rejected' ? 'Rejected · ' + a.reason : 'Waiting on the vendor',
      note:
        a.status === 'Rejected'
          ? 'The vendor was emailed the reason and can apply again on the website.'
          : 'You asked: "' + a.info + '"',
      noteBg: a.status === 'Rejected' ? '#FDF2F2' : '#FFFBEB',
      noteBd: a.status === 'Rejected' ? '#F8CACA' : '#FDE68A',
      noteFg: a.status === 'Rejected' ? '#B91C1C' : '#92400E',
      canSimReply: a.status === 'Needs info',
      simReply: () => {
        a.docs.forEach((d) => {
          if (d.file === null) {
            d.file = d.name.split(' ')[0] + '_certificate.pdf';
            d.size = '0.8 MB';
          }
        });
        a.status = 'In review';
        this.apLog(a, 'Vendor uploaded the missing file on wheez.ng');
        this.setState({ apTab: 'To review', apSel: a.id });
        this.toast(a.biz + ' sent the file · back in To review');
      },
      isApproved: a.status === 'Approved',
      login: a.login
        ? [
            ['Login phone', a.phone],
            ['Sent via', a.login.ch],
            ['Sent', a.login.sent],
            ['First log-in', a.login.first || 'Not yet'],
          ].map(([k, v]) => ({ k, v }))
        : [],
      canSimLogin: !!(a.login && !a.login.first),
      simLogin: () => {
        a.login.first = 'Today, ' + this.hm(this.nowMin());
        this.apLog(a, 'Vendor logged in to the vendor app');
        this.toast(a.owner + ' logged in to the vendor app');
      },
      resend: () => {
        ['WhatsApp', 'Email'].forEach((ch) =>
          db.notifs.push({
            toL: 'Store',
            who: a.biz,
            ch,
            type: 'Vendor login access (resent)',
            ok: true,
            day: 0,
            min: this.nowMin(),
          }),
        );
        this.apLog(a, 'Login access resent to ' + a.phone);
        this.toast('Login resent to ' + a.phone);
        this.sync('resendApplicationLogin', { id: a.id });
      },
      openStore: () => {
        this.go('stores');
        this.openEnt('store', a.storeId);
      },
      canAct: live,
      apBg: ready ? '#F2622E' : '#F5B8A0',
      apHint: ready
        ? 'All required checks done. Approving adds the store and sends login access.'
        : C.filter((c) => c.req && !c.ok).length + ' required check(s) left',
      approve: () => {
        if (!ready) {
          this.toast('Finish the required checks first');
          return;
        }
        this.confirm(
          'Approve ' + a.biz + '?',
          "We'll add " +
            a.biz +
            ' to Stores and send login access to ' +
            a.phone +
            ' by WhatsApp and email. They log in to the wheez vendor app with that number and a one-time code. The store stays closed until they open it.',
          'Approve & send login',
          () => this.apApprove(a),
          false,
        );
      },
      info: () =>
        this.setState({
          dlg: { kind: 'apInfo', id: a.id, title: 'Request more info from ' + a.owner, label: 'Send request' },
          dlgText: C.some((c) => c.file === null)
            ? 'Please upload your ' +
              C.filter((c) => c.file === null)
                .map((c) => c.name)
                .join(', ') +
              '.'
            : 'Please send a clearer copy of your ',
        }),
      reject: () =>
        this.setState({
          dlg: {
            kind: 'apReject',
            id: a.id,
            title: 'Reject ' + a.biz + '?',
            label: 'Reject application',
            danger: true,
          },
          dlgReason: 'CAC number not found on the register',
        }),
    };
  }
  csv(name, rows) {
    try {
      const blob = new Blob(
        [rows.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\n')],
        { type: 'text/csv' },
      );
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (e) {}
    this.toast('Downloading ' + name + '…');
  }
  scenario(k) {
    if (k === 'app') {
      const n = this.db.apps.filter((a) => a.id.startsWith('WZV-49')).length;
      this.db.apps.unshift({
        hours: 'Mon–Sun 10:00 am–10:00 pm',
        prep: '15–30 min',
        channels: 'Vendor app push, WhatsApp',
        apps: 'Not yet',
        branches: '1',
        photos: 3,
        logo: true,
        c2: '—',
        wa: 'Same as phone',
        freq: 'Daily',
        acctType: 'Business account',
        role: 'Owner',
        bankOk: false,
        pinOk: false,
        reviewer: '',
        ago: 0,
        id: 'WZV-49' + String(1020 + n),
        status: 'New',
        biz: ['Chop Life Kitchen', 'Bole & Fish Hub', 'Cake Haven'][n % 3],
        type: n % 3 === 2 ? 'Bakery' : 'Restaurant / food spot',
        sells: 'Nigerian',
        desc: '',
        area: 'Gbagada',
        address: '5 Diya Street, Gbagada',
        landmark: '',
        owner: ['Amaka Nwosu', 'Yinka Bello', 'Rita Okoro'][n % 3],
        phone: '0817 220 ' + (4410 + n),
        email: 'owner@business.ng',
        bank: 'Zenith Bank',
        acct: '10' + (29384756 + n),
        acctName: ['CHOP LIFE KITCHEN LTD', 'BOLE & FISH HUB', 'CAKE HAVEN LTD'][n % 3],
        docs: [
          {
            name: 'CAC certificate',
            no: 'RC ' + (2001140 + n),
            file: 'CAC_certificate.pdf',
            req: 1,
            ok: false,
            size: '0.9 MB',
          },
          { name: 'Owner ID · NIN', no: '8812 4410 ' + (300 + n), file: 'NIN.jpg', req: 1, ok: false, size: '1.2 MB' },
        ],
        log: [{ t: 'Just now', text: 'Submitted on wheez.ng/sell · phone verified by OTP' }],
      });
      this.toast('New vendor application received');
      this.setState({ apTab: 'To review', apSel: this.db.apps[0].id });
      this.go('applications');
      return;
    }
    const db = this.db,
      today = db.orders.filter((o) => o.day === 0 && !o.app);
    if (k === 'fail') {
      let o =
        today.find((x) => x.stage === 2) ||
        this.newOrder({
          cust: 5,
          store: 'spar',
          items: [{ name: 'Basmati rice 5kg', qty: 1, price: 14500, rx: false, removed: false }],
          source: 'Glovo',
          method: 'Connected',
        });
      while (o.stage < 2) this.applyStage(o, o.stage + 1, this.nowMin());
      o.payStatus = 'Failed';
      o.declineReason = 'Payment failed';
      this.applyStage(o, 10, this.nowMin());
      this.toast('Nova Pay payment failed for ' + o.id);
    }
    if (k === 'decline') {
      const o = today.find((x) => x.stage === 4) || today.find((x) => x.stage === 3);
      if (!o) return this.toast('No order waiting for a store');
      if (o.stage === 3) this.applyStage(o, 4, this.nowMin());
      o.declineReason = 'Out of stock';
      this.applyStage(o, 10, this.nowMin());
      this.toast(this.store(o.store).name + ' declined ' + o.id);
    }
    if (k === 'norider') {
      let o = today.find((x) => x.stage === 6 && !x.noRider) || today.find((x) => x.stage === 5);
      if (!o) return this.toast('No order ready for dispatch');
      if (o.stage === 5) this.applyStage(o, 6, this.nowMin());
      o.noRider = true;
      this.orderEvent(o.id, 'No rider found within ' + db.settings.radius + ' km', 'bad');
      this.toast('No rider found for ' + o.id);
    }
    if (k === 'issue') {
      let o = today.find((x) => x.stage === 4 && !x.issue && x.cat === 'Food');
      if (!o) {
        o = this.newOrder({
          cust: 7,
          store: 'mama',
          items: [
            { name: 'Jollof rice', qty: 1, price: 4500, rx: false, removed: false },
            { name: 'Chicken', qty: 2, price: 4000, rx: false, removed: false },
          ],
          source: 'Chowdeck',
          method: 'Connected',
        });
        while (o.stage < 4) this.applyStage(o, o.stage + 1, this.nowMin());
      }
      if (!this.startIssue(o, this.nowMin())) return this.toast('No item to flag');
      this.toast(this.store(o.store).name + ' reported an item issue on ' + o.id);
    }
    if (k === 'miss') {
      const o = today.find((x) => x.stage === 4 && !x.issue && this.canTake(x.store));
      if (!o) return this.toast('No order waiting for a store');
      const res = this.missOrder(o),
        n = this.store(o.store).name;
      this.toast(
        res === 'paused'
          ? n + ' auto-paused after missed orders'
          : n + ' missed ' + o.id + ' · customer refunded',
      );
    }
    if (k === 'dispute') {
      const o = db.orders.find(
        (x) =>
          x.day === 0 &&
          x.stage === 9 &&
          !x.issue &&
          x.items.length > 1 &&
          !db.disputes.some((d) => d.orderId === x.id),
      );
      if (!o) return this.toast('No delivered order to dispute');
      this.makeDispute(o, 'Open', 'All items were packed and sealed. Packing photo attached.');
      this.toast(this.store(o.store).name + ' disputed a refund on ' + o.id);
    }
    if (k === 'docs') {
      Object.assign(db.ops.shop.docs[1], { expired: true, exp: '20 Oct 2026' });
      this.toast('Shoprite Lekki: NAFDAC registration expired · orders blocked');
    }
    if (k === 'outage') {
      db.partners.bolt.status = 'Error';
      db.partners.bolt.resp = 0;
      this.setState({ banner: true });
      this.toast('Bolt API outage simulated');
    }
    if (k === 'restore') {
      db.partners.bolt.status = 'Connected';
      db.partners.bolt.resp = 380;
      this.setState({ banner: false });
      this.toast('Bolt API restored');
    }
    this.bump();
  }
  inRange(o) {
    const r = this.state.range,
      d = o.day;
    return r === 'today' ? d === 0 : r === 'yesterday' ? d === 1 : r === '7d' ? d < 7 : d < 30;
  }
  catOk(cat) {
    return this.state.cat === 'All' || this.state.cat === cat;
  }
  qOk(...f) {
    const q = this.state.q.trim().toLowerCase();
    return !q || f.some((x) => String(x).toLowerCase().includes(q));
  }
  chip(t) {
    const c = this.TONES[t] || this.TONES.grey;
    return { bg: c[0], fg: c[1] };
  }
  stageTone(o) {
    return o.payStatus === 'Failed' || o.payStatus === 'Expired' ? 'red' : this.STONE[o.stage];
  }
  stageLabel(o) {
    if (o.issue && o.issue.phase === 'wait' && o.stage === 4) return 'Item issue · waiting';
    return o.payStatus === 'Expired'
      ? 'Payment expired'
      : o.payStatus === 'Failed'
        ? 'Payment failed'
        : o.stage === 10
          ? o.declineReason === 'Cancelled by admin' || o.declineReason === 'Customer cancelled'
            ? 'Cancelled'
            : o.declineReason === 'Missed'
              ? 'Missed · auto-declined'
              : 'Declined'
          : this.STAGES[o.stage];
  }
  table(id, cfg) {
    const s = this.state,
      sort = s.sorts[id] || {},
      cols = cfg.cols;
    let list = cfg.items.slice();
    if (sort.k != null && cols[sort.k].v) {
      const v = cols[sort.k].v;
      list.sort((a, b) => {
        const x = v(a),
          y = v(b);
        return (x > y ? 1 : x < y ? -1 : 0) * sort.d;
      });
    }
    const size = cfg.size || 10,
      total = list.length,
      pages = Math.max(1, Math.ceil(total / size)),
      pg = Math.min(s.pages[id] || 0, pages - 1);
    const rows = list.slice(pg * size, (pg + 1) * size).map((it) => {
      const r = cfg.row(it);
      return {
        cursor: r.onClick ? 'pointer' : 'default',
        onClick: r.onClick || null,
        cells: r.cells.map((c, i) => this.cell(c, cols[i])),
      };
    });
    const err = s.tableErr && cfg.primary;
    return {
      show: true,
      title: cfg.title,
      sub: cfg.sub || '',
      grid: cols.map((c) => c.w || 'minmax(110px,1fr)').join(' '),
      cols: cols.map((c, i) => ({
        label: c.label,
        align: c.align || 'left',
        arrow: sort.k === i ? (sort.d === 1 ? ' ↑' : ' ↓') : '',
        cur: c.v ? 'pointer' : 'default',
        onClick: c.v
          ? () =>
              this.setState((st) => ({
                sorts: {
                  ...st.sorts,
                  [id]: { k: i, d: st.sorts[id] && st.sorts[id].k === i ? -st.sorts[id].d : 1 },
                },
              }))
          : null,
      })),
      rows,
      ready: !s.loading && !err && total > 0,
      loading: s.loading,
      error: !s.loading && err,
      empty: !s.loading && !err && total === 0,
      emptyText: cfg.empty || 'Nothing matches these filters.',
      actions: (cfg.actions || []).map((a) => ({
        ...a,
        bg: a.primary ? '#F2622E' : '#fff',
        fg: a.primary ? '#fff' : '#18181B',
        bd: a.primary ? '1px solid #F2622E' : '1px solid #E4E4E7',
      })),
      pageText: total ? pg * size + 1 + '–' + Math.min(total, (pg + 1) * size) + ' of ' + total : '0 results',
      pager: pages > 1,
      prevOp: pg > 0 ? 1 : 0.35,
      nextOp: pg < pages - 1 ? 1 : 0.35,
      prev: () => pg > 0 && this.setState((st) => ({ pages: { ...st.pages, [id]: pg - 1 } })),
      next: () => pg < pages - 1 && this.setState((st) => ({ pages: { ...st.pages, [id]: pg + 1 } })),
      retry: () => this.setState({ tableErr: false }),
    };
  }
  cell(c, col) {
    if (c === null || typeof c !== 'object') c = { t: String(c ?? '') };
    const k = c.btn ? 'btn' : c.chips ? 'chips' : c.chip ? 'chip' : 'text',
      tn = this.chip(c.tone || 'grey');
    return {
      t: c.t ?? '',
      sub: c.sub || '',
      hasSub: !!c.sub,
      isText: k === 'text',
      isChip: k === 'chip',
      isBtn: k === 'btn',
      isChips: k === 'chips',
      list: (c.chips || []).map((x) => ({
        t: x.t || x,
        bg: x.ok === false ? '#FDECEC' : '#F4F4F5',
        fg: x.ok === false ? '#B91C1C' : '#3F3F46',
      })),
      bg: tn.bg,
      fg: tn.fg,
      w: c.w || 400,
      color: c.color || '#18181B',
      align: (col && col.align) || 'left',
      strike: c.strike ? 'line-through' : 'none',
      onClick: c.onClick
        ? (e) => {
            e.stopPropagation();
            c.onClick();
          }
        : null,
      bbg: c.primary ? '#F2622E' : '#fff',
      bfg: c.primary ? '#fff' : '#18181B',
      bbd: c.primary ? 'none' : '1px solid #E4E4E7',
    };
  }
  menuChip(key, label, value, options, onPick) {
    const open = this.state.menu === key,
      active = value !== 'All';
    return {
      label,
      value,
      open,
      bg: active ? '#FDEBE3' : '#fff',
      bd: active ? '#F8C6B1' : '#E4E4E7',
      fg: active ? '#C2410C' : '#3F3F46',
      onClick: () => this.setState({ menu: open ? null : key }),
      options: options.map((v) => ({
        l: v,
        sel: v === value ? '#FDEBE3' : 'transparent',
        onClick: () => {
          onPick(v);
          this.setState({ menu: null });
        },
      })),
    };
  }
  tog(on, fn) {
    return { track: on ? '#16A34A' : '#D4D4D8', knob: on ? 19 : 3, onClick: fn };
  }
  logoTile(k, initials, bg) {
    const L = this.LOGO[k];
    return L
      ? { ...L, hasImg: true, initials: '', tileBg: L.logoBg }
      : {
          hasImg: false,
          initials,
          tileBg: bg || '#F4F4F5',
          bgImg: 'none',
          lw: '0',
          ll: '0',
          lt: '0',
          ar: '1',
          clip: 'none',
        };
  }
  vOverview(fo, V) {
    const db = this.db,
      s = this.state,
      paid = fo.filter((o) => o.reached >= 3 && !o.payStatus);
    const shift = {
      today: (o) => o.day === 1,
      yesterday: (o) => o.day === 2,
      '7d': (o) => o.day >= 7 && o.day < 14,
      '30d': (o) => false,
    }[s.range];
    const prev = db.orders.filter((o) => shift(o) && this.catOk(o.cat) && o.reached >= 3 && !o.payStatus);
    const delta = (a, b) => (b ? Math.round(((a - b) / b) * 100) : null),
      D = (a, b) => {
        const d = delta(a, b);
        return d == null
          ? { delta: s.range === '30d' ? 'Last 30 days' : '—', dColor: '#A1A1AA' }
          : { delta: (d >= 0 ? '+' : '') + d + '% vs previous', dColor: d >= 0 ? '#15803D' : '#B91C1C' };
      };
    const gmv = paid.reduce((a, o) => a + o.ours, 0),
      sav = paid.reduce((a, o) => a + o.platform - o.ours, 0);
    const disp = fo.filter((o) => o.reached >= 7 && o.dispatchSecs),
      avg = disp.length ? Math.round(disp.reduce((a, o) => a + o.dispatchSecs, 0) / disp.length) : 0;
    const acc = fo.filter((o) => o.reached >= 5).length,
      dec = fo.filter(
        (o) => o.stage === 10 && !o.payStatus && o.declineReason !== 'Cancelled by admin',
      ).length;
    const rq = db.review.filter((r) => this.catOk(this.store(r.store).cat));
    V.showKpis = true;
    V.kpis = [
      {
        label: 'Orders',
        value: String(paid.length),
        ...D(paid.length, prev.length),
        onClick: () => this.go('orders'),
      },
      {
        label: 'GMV',
        value: this.fmt(gmv),
        ...D(
          gmv,
          prev.reduce((a, o) => a + o.ours, 0),
        ),
        onClick: () => this.go('payments'),
      },
      {
        label: 'Customer savings',
        value: this.fmt(sav),
        ...D(
          sav,
          prev.reduce((a, o) => a + o.platform - o.ours, 0),
        ),
        onClick: () => this.go('orders'),
      },
      {
        label: 'Carts awaiting review',
        value: String(rq.length),
        delta:
          rq.filter((r) => (Date.now() - r.uploadedAt) / 60000 > db.settings.reviewAlert).length +
          ' over ' +
          db.settings.reviewAlert +
          ' min',
        dColor: '#92400E',
        onClick: () => this.go('review'),
      },
      {
        label: 'Avg. dispatch time',
        value: Math.floor(avg / 60) + 'm ' + String(avg % 60).padStart(2, '0') + 's',
        delta: disp.length + ' dispatches',
        dColor: '#71717A',
        onClick: () => this.go('dispatch'),
      },
      {
        label: 'Store acceptance',
        value: (acc + dec ? Math.round((acc / (acc + dec)) * 100) : 100) + '%',
        delta: dec + ' declined',
        dColor: dec ? '#B91C1C' : '#71717A',
        onClick: () => this.go('stores'),
      },
    ];
    const hourly = s.range === 'today' || s.range === 'yesterday',
      base = s.range === 'yesterday' ? 1 : 0,
      n = hourly ? 16 : s.range === '7d' ? 7 : 30;
    const all = db.orders.filter((o) => this.catOk(o.cat));
    const cur = [],
      pre = [];
    for (let i = 0; i < n; i++) {
      if (hourly) {
        const h = 7 + i,
          f = (d) => all.filter((o) => o.day === d && Math.floor(o.min / 60) === h).length;
        cur.push(base === 0 && h > Math.floor(this.nowMin() / 60) ? null : f(base));
        pre.push(f(base + 1));
      } else {
        cur.push(all.filter((o) => o.day === n - 1 - i).length);
        pre.push(all.filter((o) => o.day === 2 * n - 1 - i).length);
      }
    }
    const mx = Math.max(4, ...cur.filter((v) => v != null), ...pre),
      yv = (v) => (s.chartIn ? 190 - (v / mx) * 170 : 190),
      xv = (i) => ((i / (n - 1)) * 600).toFixed(1);
    let last = 0;
    const curPts = cur.map((v, i) => {
      if (v != null) last = i;
      return v;
    });
    const path = (arr) =>
      arr.map((v, i) => (i ? 'L' : 'M') + xv(i) + ' ' + yv(v == null ? 0 : v).toFixed(1)).join(' ');
    const curD = cur
      .slice(0, last + 1)
      .map((v, i) => (i ? 'L' : 'M') + xv(i) + ' ' + yv(v).toFixed(1))
      .join(' ');
    const lbls = hourly
      ? ['7am', '10am', '1pm', '4pm', '7pm', '10pm']
      : [0, 1, 2, 3, 4, 5].map((i) => {
          const d = Math.round(n - 1 - (i * (n - 1)) / 5);
          const dt = new Date(2026, 9, 17 - d);
          return dt.getDate() + ' ' + dt.toLocaleString('en-GB', { month: 'short' });
        });
    V.chart = {
      curD,
      prevD: path(pre),
      areaD: curD + ' L' + xv(last) + ' 200 L0 200 Z',
      xl: lbls.map((l) => ({ l })),
      yl: [mx, Math.round(mx / 2), 0].map((v, i) => ({ l: String(v), top: i * 50 + '%' })),
      sub: hourly
        ? base
          ? 'Yesterday vs the day before, by hour'
          : 'Today vs yesterday, by hour'
        : 'This period vs previous, by day',
      curL: hourly ? (base ? 'Yesterday' : 'Today') : 'This period',
      prevL: hourly ? (base ? 'Day before' : 'Yesterday') : 'Previous',
    };
    const steps = [
      [0, 'Carts added'],
      [1, 'Quoted'],
      [3, 'Paid'],
      [5, 'Store accepted'],
      [7, 'Rider assigned'],
      [9, 'Delivered'],
    ];
    const counts = steps.map(
      ([k]) =>
        fo.filter((o) => (k === 9 ? o.stage === 9 : o.reached >= k)).length +
        (k === 0 && s.range === 'today' ? rq.length : 0),
    );
    V.funnel = steps.map(([k, l], i) => ({
      label: l,
      count: counts[i],
      pct: s.chartIn ? Math.round((counts[i] / Math.max(1, counts[0])) * 100) : 0,
      drop: i ? '−' + (counts[i - 1] ? Math.round((1 - counts[i] / counts[i - 1]) * 100) : 0) + '%' : '',
      color: i === 5 ? '#16A34A' : '#F2622E',
    }));
    const donut = (title, groups) => {
      const tot = groups.reduce((a, g) => a + g[1], 0) || 1,
        C = 2 * Math.PI * 46;
      let off = 0;
      const segs = groups.map(([l, v, color]) => {
        const len = s.chartIn ? (v / tot) * C : 0;
        const sg = { color, dash: len.toFixed(1) + ' ' + C.toFixed(1), off: (-off).toFixed(1) };
        off += len;
        return sg;
      });
      return {
        title,
        total: String(groups.reduce((a, g) => a + g[1], 0)),
        segs,
        legend: groups.map(([l, v, color]) => ({
          l,
          color,
          v: String(v),
          pct: Math.round((v / tot) * 100) + '%',
        })),
      };
    };
    V.donuts = [
      donut(
        'By category',
        this.CATS.map((c) => [c, fo.filter((o) => o.cat === c).length, this.CATC[c]]),
      ),
      donut('By source', [
        ['Chowdeck', fo.filter((o) => o.source === 'Chowdeck').length, '#0F5240'],
        ['Glovo', fo.filter((o) => o.source === 'Glovo').length, '#FFC81F'],
        ['Heyfood', fo.filter((o) => o.source === 'Heyfood').length, '#16A34A'],
      ]),
      donut('By method', [
        ['Connected', fo.filter((o) => o.method === 'Connected').length, '#18181B'],
        ['Screenshot', fo.filter((o) => o.method === 'Screenshot').length, '#F2622E'],
      ]),
    ];
    const att = [];
    rq.forEach((r) => {
      const w = (Date.now() - r.uploadedAt) / 60000;
      if (r.rx && !r.rxAttached)
        att.push({
          kind: 'Pharmacy cart missing prescription',
          tone: 'red',
          ref: r.id,
          who: this.CUSTS[r.cust][0],
          where: this.store(r.store).name,
          wait: Math.round(w) + 'm',
          go: () => this.go('review', { rvSel: r.id }),
        });
      else if (w > db.settings.reviewAlert)
        att.push({
          kind: 'Cart waiting for review',
          tone: 'amber',
          ref: r.id,
          who: this.CUSTS[r.cust][0],
          where: this.store(r.store).name,
          wait: Math.round(w) + 'm',
          go: () => this.go('review', { rvSel: r.id }),
        });
    });
    db.orders
      .filter((o) => o.day === 0 && this.catOk(o.cat))
      .forEach((o) => {
        if (o.issue && o.issue.phase === 'wait')
          att.push({
            kind: 'Item issue · waiting on customer',
            tone: 'amber',
            ref: o.id,
            who: this.CUSTS[o.cust][0],
            where: this.store(o.store).name,
            wait: this.mmss(this.issueLeft(o)) + ' left',
            go: () => this.openOrder(o.id),
          });
        else if (o.noRider)
          att.push({
            kind: 'No rider found',
            tone: 'red',
            ref: o.id,
            who: this.CUSTS[o.cust][0],
            where: this.store(o.store).name,
            wait: this.tis(o),
            go: () => this.go('dispatch', { dSel: o.id }),
          });
        else if (o.payStatus)
          att.push({
            kind: 'Nova Pay payment ' + o.payStatus.toLowerCase(),
            tone: 'red',
            ref: o.id,
            who: this.CUSTS[o.cust][0],
            where: this.store(o.store).name,
            wait: '—',
            go: () => this.openOrder(o.id),
          });
        else if (o.stage >= 2 && o.stage < 9 && this.tisSec(o) > 600)
          att.push({
            kind: 'Stuck at ' + this.STAGES[o.stage],
            tone: 'amber',
            ref: o.id,
            who: this.CUSTS[o.cust][0],
            where: this.store(o.store).name,
            wait: this.tis(o),
            go: () => this.openOrder(o.id),
          });
      });
    db.disputes
      .filter((d) => d.status === 'Open' && this.catOk(this.store(d.store).cat))
      .forEach((d) =>
        att.push({
          kind: 'Store disputes a refund',
          tone: 'amber',
          ref: d.id,
          who: this.CUSTS[d.cust][0],
          where: this.store(d.store).name,
          wait: '—',
          go: () => this.go('issues'),
        }),
      );
    this.STORES.filter((st) => this.catOk(st.cat)).forEach((st) => {
      const l = this.storeStatus(st.id)[0];
      if (l === 'Auto-paused' || l === 'Docs expired')
        att.push({
          kind: l === 'Auto-paused' ? 'Store auto-paused after missed orders' : 'Store document expired',
          tone: 'red',
          ref: st.name,
          who: '—',
          where: st.name,
          wait: '—',
          go: () => {
            this.go('stores');
            this.openEnt('store', st.id);
          },
        });
    });
    V.tA = this.table('attn', {
      title: 'Needs attention',
      sub: att.length + ' items',
      items: att.filter((a) => this.qOk(a.ref, a.who, a.where)),
      cols: [
        { label: 'Issue', w: 'minmax(220px,2fr)', v: (a) => a.kind },
        { label: 'Reference', v: (a) => a.ref },
        { label: 'Customer', v: (a) => a.who },
        { label: 'Store', v: (a) => a.where },
        { label: 'Waiting', align: 'right' },
        { label: '', w: '110px', align: 'right' },
      ],
      row: (a) => ({
        onClick: a.go,
        cells: [
          { t: a.kind, chip: true, tone: a.tone },
          { t: a.ref, w: 500 },
          a.who,
          a.where,
          a.wait,
          { t: 'Open', btn: true, onClick: a.go },
        ],
      }),
      empty: 'All clear. Nothing needs attention.',
      size: 6,
    });
  }
  vLive(V) {
    const db = this.db,
      s = this.state,
      f = s.bf;
    const today = db.orders.filter(
      (o) =>
        o.day === 0 &&
        this.catOk(o.cat) &&
        this.qOk(o.id, this.CUSTS[o.cust][0], this.store(o.store).name) &&
        (f.source === 'All' || o.source === f.source) &&
        (f.method === 'All' || o.method === f.method) &&
        (f.store === 'All' || this.store(o.store).name === f.store) &&
        (f.area === 'All' || o.area === f.area) &&
        (f.partner === 'All' || o.partnerName === f.partner),
    );
    const set = (k, v) => this.setState((st) => ({ bf: { ...st.bf, [k]: v } }));
    V.boardFilters = [
      this.menuChip(
        'bf-source',
        'Source',
        f.source,
        ['All', ...Object.values(db.platforms).map((p) => p.name)],
        (v) => set('source', v),
      ),
      this.menuChip('bf-method', 'Method', f.method, ['All', 'Connected', 'Screenshot'], (v) =>
        set('method', v),
      ),
      this.menuChip('bf-store', 'Store', f.store, ['All', ...this.STORES.map((x) => x.name)], (v) =>
        set('store', v),
      ),
      this.menuChip('bf-area', 'Area', f.area, ['All', 'Lekki', 'Yaba', 'Ikeja', 'VI'], (v) =>
        set('area', v),
      ),
      this.menuChip(
        'bf-partner',
        'Rider partner',
        f.partner,
        ['All', ...this.PARTNERS.map((p) => p.name)],
        (v) => set('partner', v),
      ),
    ];
    V.bfActive = Object.values(f).some((v) => v !== 'All');
    V.clearBf = () =>
      this.setState({ bf: { source: 'All', method: 'All', store: 'All', area: 'All', partner: 'All' } });
    V.board = this.STAGES.map((title, k) => {
      const list = today.filter((o) => o.stage === k).sort((a, b) => b.since - a.since);
      return {
        title,
        count: String(list.length),
        empty: !list.length,
        bg: k === 10 ? '#FBF1F1' : '#EFEFF1',
        cards: list.slice(0, k >= 9 ? 15 : 40).map((o) => {
          const t = this.tisSec(o),
            hot = Date.now() - o.movedAt < 2600,
            done = o.stage >= 9;
          const tt = done ? 'grey' : t > 600 ? 'red' : t > 300 ? 'amber' : 'grey',
            tc = this.chip(tt);
          const badges = [
            { t: o.source, ...this.chip('grey') },
            { t: o.method, ...(o.method === 'Screenshot' ? this.chip('orange') : this.chip('grey')) },
          ];
          if (o.partnerName)
            badges.push({
              t: o.partnerName,
              bg: '#fff',
              fg: this.PARTNERS.find((p) => p.id === o.partner).color,
            });
          if (o.partial) badges.push({ t: 'Partial: items removed', ...this.chip('amber') });
          if (o.issue)
            badges.push(
              o.issue.phase === 'wait'
                ? { t: 'Item issue · ' + this.mmss(this.issueLeft(o)), ...this.chip('amber') }
                : { t: 'Item issue resolved', ...this.chip('grey') },
            );
          if (db.ops[o.store].mode === 'busy' && o.stage < 6)
            badges.push({ t: 'Busy +' + db.settings.busyExtra + 'm', ...this.chip('amber') });
          if (o.rx) badges.push({ t: 'Rx required', ...this.chip('blue') });
          if (o.noRider) badges.push({ t: 'No rider', ...this.chip('red') });
          if (o.payStatus) badges.push({ t: 'Payment ' + o.payStatus.toLowerCase(), ...this.chip('red') });
          if (o.fromApp || o.app) badges.push({ t: 'Customer app', ...this.chip('green') });
          return {
            id: o.id,
            store: this.store(o.store).name,
            catD: this.CAT_D[o.cat],
            catC: this.CATC[o.cat],
            who: this.CUSTS[o.cust][0].split(' ')[0],
            amount: this.fmt(o.ours),
            timer: done ? this.hm(o.lastMin) : this.tis(o),
            tBg: tc.bg,
            tFg: tc.fg,
            badges,
            bg: hot ? '#FFF4EE' : '#fff',
            bd: hot ? '#F8B898' : '#E7E7EA',
            open: () => this.openOrder(o.id),
          };
        }),
      };
    });
  }
  vReview(V) {
    const db = this.db,
      s = this.state,
      list = db.review.filter(
        (r) =>
          this.catOk(this.store(r.store).cat) &&
          this.qOk(r.id, this.CUSTS[r.cust][0], this.store(r.store).name),
      );
    const it = list.find((r) => r.id === s.rvSel) || list[0];
    V.rvCount = list.length + ' left in queue';
    V.rvList = list.map((r) => {
      const st = this.store(r.store),
        w = Math.round((Date.now() - r.uploadedAt) / 60000),
        ct = this.chip(r.conf === 'High' ? 'green' : r.conf === 'Medium' ? 'amber' : 'red');
      return {
        cust: this.CUSTS[r.cust][0],
        store: st.name,
        cat: st.cat,
        catD: this.CAT_D[st.cat],
        catC: this.CATC[st.cat],
        source: r.source,
        conf: r.conf + ' · ' + r.score,
        cBg: ct.bg,
        cFg: ct.fg,
        wait: w < 1 ? 'just now' : w + 'm ago',
        wColor: w > db.settings.reviewAlert ? '#B91C1C' : '#71717A',
        rx: !!r.rx,
        bg: it && r.id === it.id ? '#FFF4EE' : '#fff',
        bd: it && r.id === it.id ? '#F8B898' : 'transparent',
        onClick: () => this.setState({ rvSel: r.id, rvImg: 0, rvZoom: 1 }),
      };
    });
    V.rvHas = !!it;
    V.rvNone = !it;
    if (!it) return;
    const st = this.store(it.store),
      per = Math.ceil(it.items.length / it.images),
      img = Math.min(s.rvImg, it.images - 1);
    const set = (i, k) => (e) => {
      it.items[i][k] = k === 'qty' || k === 'price' ? e.target.value.replace(/[^\d]/g, '') : e.target.value;
      it.items[i].low = false;
      this.bump();
    };
    const platform = Number(it.total) || 0,
      ours = it.fixedId ? 8400 : this.price(platform, it.source, st.cat);
    V.rv = {
      id: it.id,
      cust: this.CUSTS[it.cust][0],
      phone: this.CUSTS[it.cust][1],
      source: it.source,
      conf: it.conf,
      score: it.score,
      store: st.name,
      storeLow: it.low.store ? '#FEF3C7' : '#fff',
      cat: st.cat,
      total: String(it.total),
      totalLow: it.low.total ? '#FEF3C7' : '#fff',
      address: it.address,
      addrLow: it.low.address ? '#FEF3C7' : '#fff',
      onTotal: (e) => {
        it.total = e.target.value.replace(/[^\d]/g, '');
        it.low.total = false;
        this.bump();
      },
      onAddr: (e) => {
        it.address = e.target.value;
        it.low.address = false;
        this.bump();
      },
      onStore: (e) => {
        const m = this.STORES.find((x) => x.name.toLowerCase() === e.target.value.toLowerCase());
        it.storeText = e.target.value;
        if (m) it.store = m.id;
        it.low.store = false;
        this.bump();
      },
      storeVal: it.storeText ?? st.name,
      items: it.items.map((x, i) => ({
        name: x.name,
        variant: x.variant,
        qty: String(x.qty),
        price: String(x.price),
        bg: x.low ? '#FEF3C7' : '#fff',
        bd: x.low ? '#FCD34D' : '#E4E4E7',
        onName: set(i, 'name'),
        onVar: set(i, 'variant'),
        onQty: set(i, 'qty'),
        onPrice: set(i, 'price'),
        rx: !!x.rx,
      })),
      shot: it.items
        .slice(img * per, (img + 1) * per)
        .map((x) => ({ n: x.qty + '× ' + x.name, p: this.fmt(Number(x.price) || 0) })),
      showTotal: img === it.images - 1 && !it.cropped,
      cropped: !!it.cropped,
      blur: it.blur ? 'blur(2.2px)' : 'none',
      zoom: 'scale(' + s.rvZoom + ')',
      zoomPct: Math.round(s.rvZoom * 100) + '%',
      imgText: 'Image ' + (img + 1) + ' of ' + it.images,
      thumbs: Array.from({ length: it.images }, (_, i) => ({
        n: String(i + 1),
        bd: i === img ? '#F2622E' : '#E4E4E7',
        onClick: () => this.setState({ rvImg: i }),
      })),
      multi: it.images > 1,
      isRx: !!it.rx,
      rxAttached: !!it.rxAttached,
      rxMissing: !!it.rx && !it.rxAttached,
      rxRequested: !!it.rxRequested,
      rxV: this.tog(!!it.rxVerified, () => {
        if (db.settings.pharmReviewer && !this.isRole('Pharmacist reviewer', 'Admin')) {
          this.toast('Only Pharmacist reviewers can verify prescriptions');
          return;
        }
        it.rxVerified = !it.rxVerified;
        it.rxVerifiedBy = it.rxVerified ? this.who() : '';
        this.bump();
        this.sync('verifyPrescription', { reviewId: it.id, verified: it.rxVerified });
      }),
      rxVText: it.rxVerified ? 'Verified by ' + (it.rxVerifiedBy || this.who()) : 'Not verified',
      reqRx: () => {
        it.rxRequested = true;
        db.notifs.push({
          to: 'customer',
          cust: it.cust,
          ch: 'Push',
          type: 'Prescription needed',
          ok: true,
          day: 0,
          min: this.nowMin(),
        });
        this.toast('Prescription requested from ' + this.CUSTS[it.cust][0]);
        this.bump();
        this.sync('requestPrescription', { reviewId: it.id });
      },
      platform: this.fmt(platform),
      ours: this.fmt(ours),
      save: this.fmt(platform - ours),
      margin: this.fmt(Math.round((ours * 0.07) / 10) * 10),
      canApprove: !(it.items.some((x) => x.rx) && !it.rxVerified),
      apBg: !(it.items.some((x) => x.rx) && !it.rxVerified) ? '#F2622E' : '#F5B8A0',
      approve: () => this.rvApprove(it.id),
      reject: () =>
        this.setState({
          dlg: {
            kind: 'reject',
            id: it.id,
            cust: it.cust,
            title: 'Reject this cart?',
            label: 'Reject cart',
            danger: true,
          },
          dlgReason: 'Prices unreadable',
        }),
      request: () =>
        this.setState({
          dlg: {
            kind: 'request',
            id: it.id,
            cust: it.cust,
            title: 'Request a clearer screenshot',
            label: 'Send request',
          },
          dlgText:
            'Hi ' +
            this.CUSTS[it.cust][0].split(' ')[0] +
            ", we couldn't read part of your " +
            it.source +
            ' screenshot. Please upload a clearer one showing all items, prices and the total.',
        }),
      zin: () => this.setState({ rvZoom: Math.min(2, s.rvZoom + 0.25) }),
      zout: () => this.setState({ rvZoom: Math.max(0.75, s.rvZoom - 0.25) }),
      zreset: () => this.setState({ rvZoom: 1 }),
    };
  }
  vDispatch(V) {
    const db = this.db,
      s = this.state;
    const list = db.orders.filter((o) => o.day === 0 && (o.stage === 6 || o.noRider) && this.catOk(o.cat));
    let sel = this.ord(s.dSel);
    if (!sel || (!list.includes(sel) && sel.stage < 6)) sel = list[0] || sel;
    V.dList = list.map((o) => ({
      id: o.id,
      store: this.store(o.store).name,
      area: o.area,
      wait: this.tis(o),
      noRider: o.noRider,
      bg: sel && o.id === sel.id ? '#FFF4EE' : '#fff',
      bd: sel && o.id === sel.id ? '#F8B898' : '#E7E7EA',
      onClick: () => this.setState({ dSel: o.id }),
    }));
    V.dEmpty = !list.length;
    const w = db.settings.weight;
    V.weight = {
      dist: w + '%',
      price: 100 - w + '%',
      w,
      edit: () => this.go('settings', { setTab: 'Dispatch' }),
    };
    V.dHas = !!sel;
    V.dNone = !sel;
    if (!sel) return;
    const st = this.store(sel.store),
      qs = this.quotes(sel),
      chosen = sel.quoteKey ? qs.find((q) => q.key === sel.quoteKey) : null,
      bestQ = qs.length ? this.best(qs) : null,
      show = chosen || bestQ;
    const cx = Math.min(88, Math.max(12, st.x + ((this.hash(sel.id) % 30) - 15))),
      cy = Math.min(88, Math.max(12, st.y + ((this.hash(sel.id + 'y') % 30) - 15)));
    V.dx = {
      id: sel.id,
      store: st.name,
      area: st.area,
      cust: this.CUSTS[sel.cust][0],
      cat: sel.cat,
      items: sel.items.length + ' items · ' + this.fmt(sel.ours),
      status: this.stageLabel(sel),
      ...this.chip(this.stageTone(sel)),
      large: this.isLarge(sel),
      sx: st.x + '%',
      sy: st.y + '%',
      cx: cx + '%',
      cy: cy + '%',
      finding: s.finding,
      notFinding: !s.finding,
      canBook: sel.stage === 6 && !s.finding,
      reason: show
        ? chosen
          ? sel.manual
            ? 'Chosen manually by admin'
            : this.reason(chosen)
          : 'Recommended: ' + this.reason(bestQ)
        : 'No riders available within ' + db.settings.radius + ' km',
      noQuotes: !qs.length,
      retry: () => this.runDispatch(sel.id),
      book: () => {
        if (bestQ) this.chooseRider(sel, { ...bestQ, manual: false });
      },
      open: () => this.openOrder(sel.id),
      pins: qs.map((q) => {
        const r = (q.dist / 4) * 30;
        return {
          x: Math.min(96, Math.max(4, st.x + Math.cos(q.ang) * r)) + '%',
          y: Math.min(94, Math.max(6, st.y + Math.sin(q.ang) * r)) + '%',
          color: q.color,
          ring: show && q.key === show.key ? '0 0 0 4px rgba(242,98,46,.35)' : '0 1px 3px rgba(0,0,0,.25)',
          label: q.rider,
        };
      }),
      legend: this.PARTNERS.map((p) => ({
        name: p.name,
        color: p.color,
        state: db.partners[p.id].enabled ? db.partners[p.id].status : 'Disabled',
      })),
      quotes: qs
        .sort((a, b) => b.score - a.score)
        .map((q) => ({
          partner: q.pname,
          color: q.color,
          rider: q.rider,
          vehicle: q.vehicle + (q.unsuitable ? ' · too small' : ''),
          vColor: q.unsuitable ? '#B91C1C' : '#71717A',
          eta: q.eta + ' min',
          dist: q.dist + ' km',
          price: this.fmt(q.price),
          score: String(q.score),
          bar: q.score + '%',
          sel: show && q.key === show.key,
          notSel: !(show && q.key === show.key),
          selLabel: chosen ? 'Selected' : 'Best',
          rowBg: show && q.key === show.key ? '#FFF4EE' : '#fff',
          choose: () => this.chooseRider(sel, q),
        })),
    };
  }
  vOrders(fo, V) {
    const s = this.state,
      f = s.of,
      set = (k, v) => this.setState((st) => ({ of: { ...st.of, [k]: v } }));
    V.ordFilters = [
      this.menuChip('of-status', 'Status', f.status, ['All', ...this.STAGES], (v) => set('status', v)),
      this.menuChip(
        'of-source',
        'Source',
        f.source,
        ['All', ...Object.values(this.db.platforms).map((p) => p.name)],
        (v) => set('source', v),
      ),
      this.menuChip('of-method', 'Method', f.method, ['All', 'Connected', 'Screenshot'], (v) =>
        set('method', v),
      ),
    ];
    const items = fo.filter(
      (o) =>
        (f.status === 'All' || this.STAGES[o.stage] === f.status) &&
        (f.source === 'All' || o.source === f.source) &&
        (f.method === 'All' || o.method === f.method) &&
        this.qOk(o.id, o.ref, this.CUSTS[o.cust][0], this.store(o.store).name),
    );
    V.tA = this.table('orders', {
      primary: true,
      title: 'All orders',
      sub: items.length + ' orders',
      items,
      size: 12,
      actions: [
        {
          label: 'Export CSV',
          onClick: () =>
            this.csv('wheez-orders.csv', [
              [
                'Order',
                'Date',
                'Customer',
                'Category',
                'Source',
                'Method',
                'Store',
                'Platform price',
                'Our price',
                'Savings',
                'Refunds',
                'Partner',
                'Status',
                'Nova Pay ref',
              ],
              ...items.map((o) => [
                o.id,
                this.dayLabel(o.day, o.min),
                this.CUSTS[o.cust][0],
                o.cat,
                o.source,
                o.method,
                this.store(o.store).name,
                o.platform,
                o.ours,
                o.platform - o.ours,
                this.refunded(o.id),
                o.partnerName || '',
                this.stageLabel(o),
                o.ref,
              ]),
            ]),
        },
      ],
      cols: [
        { label: 'Order', w: '110px', v: (o) => o.id },
        { label: 'Date', w: '150px', v: (o) => -o.day * 1440 + o.min },
        { label: 'Customer', v: (o) => this.CUSTS[o.cust][0] },
        { label: 'Category', w: '100px', v: (o) => o.cat },
        { label: 'Source', w: '150px', v: (o) => o.source },
        { label: 'Store', v: (o) => this.store(o.store).name },
        { label: 'Platform', w: '100px', align: 'right', v: (o) => o.platform },
        { label: 'Ours', w: '100px', align: 'right', v: (o) => o.ours },
        { label: 'Saved', w: '90px', align: 'right', v: (o) => o.platform - o.ours },
        { label: 'Refunds', w: '90px', align: 'right', v: (o) => this.refunded(o.id) },
        { label: 'Rider', w: '90px', v: (o) => o.partnerName || '' },
        { label: 'Status', w: '150px', v: (o) => o.stage },
        { label: 'Delivery', w: '80px', align: 'right', v: (o) => o.deliveryMins },
      ],
      row: (o) => ({
        onClick: () => this.openOrder(o.id),
        cells: [
          { t: o.id, w: 600 },
          this.dayLabel(o.day, o.min),
          this.CUSTS[o.cust][0],
          o.cat,
          { t: o.source, sub: o.method },
          this.store(o.store).name,
          { t: this.fmt(o.platform), color: '#A1A1AA' },
          { t: this.fmt(o.ours), w: 600 },
          { t: this.fmt(o.platform - o.ours), color: '#15803D' },
          this.refunded(o.id) ? this.fmt(this.refunded(o.id)) : '—',
          o.partnerName || '—',
          { t: this.stageLabel(o), chip: true, tone: this.stageTone(o) },
          o.stage === 9 ? o.deliveryMins + ' min' : '—',
        ],
      }),
    });
  }
  vStores(fo, V) {
    const db = this.db,
      s = this.state,
      tabs = [
        ['All', null],
        ['Restaurants', 'Food'],
        ['Supermarkets', 'Groceries'],
        ['Pharmacies', 'Pharmacy'],
        ['Other', 'More'],
      ];
    V.storeTabs = tabs.map(([l, c]) => ({
      label: l,
      bg: s.storesTab === l ? '#18181B' : '#fff',
      fg: s.storesTab === l ? '#fff' : '#3F3F46',
      onClick: () => this.setState({ storesTab: l }),
    }));
    const tc = tabs.find((t) => t[0] === s.storesTab)[1],
      wk = db.orders.filter((o) => o.day < 7);
    const items = this.STORES.filter(
      (st) => (!tc || st.cat === tc) && this.catOk(st.cat) && this.qOk(st.name, st.area),
    );
    const stat = (st) => {
      const os = wk.filter((o) => o.store === st.id),
        acc = os.filter((o) => o.reached >= 5).length,
        dec = os.filter((o) => o.stage === 10 && !o.payStatus).length,
        part = os.filter((o) => o.partial).length;
      return {
        n: os.length,
        rate: acc + dec ? Math.round((acc / (acc + dec)) * 100) : 100,
        unav: acc ? Math.round((part / acc) * 100) : 0,
        accept: 2 + (this.hash(st.id) % 5),
      };
    };
    V.tA = this.table('stores', {
      primary: true,
      title: 'Stores',
      sub: items.length + ' stores',
      items,
      cols: [
        { label: 'Store', w: 'minmax(180px,1.5fr)', v: (x) => x.name },
        { label: 'Category', v: (x) => x.cat },
        { label: 'Area', w: '90px', v: (x) => x.area },
        { label: 'Status', w: '120px', v: (x) => this.storeStatus(x.id)[0] },
        { label: 'Orders (7d)', align: 'right', v: (x) => stat(x).n },
        { label: 'Acceptance', align: 'right', v: (x) => stat(x).rate },
        { label: 'Avg. accept', align: 'right' },
        { label: 'Missed today', align: 'right', v: (x) => this.missedToday(x.id) },
        { label: 'Unavailable', align: 'right', v: (x) => stat(x).unav },
        { label: 'Channels', w: '210px' },
      ],
      row: (x) => {
        const t = stat(x);
        return {
          onClick: () => this.openEnt('store', x.id),
          cells: [
            { t: x.name, w: 600, sub: x.contact },
            x.cat,
            x.area,
            { t: this.storeStatus(x.id)[0], chip: true, tone: this.storeStatus(x.id)[1] },
            String(t.n),
            t.rate + '%',
            t.accept + ' min',
            { t: String(this.missedToday(x.id)), color: this.missedToday(x.id) ? '#B91C1C' : '#18181B' },
            t.unav + '%',
            { chips: [{ t: 'Email' }, { t: 'Push' }, { t: 'WhatsApp', ok: this.hash(x.id) % 5 !== 0 }] },
          ],
        };
      },
    });
  }
  vCustomers(V) {
    const db = this.db,
      items = this.CUSTS.map((c, i) => i).filter((i) => this.qOk(...this.CUSTS[i]));
    const st = (i) => {
      const os = db.orders.filter((o) => o.cust === i && o.reached >= 3 && this.catOk(o.cat)),
        cats = {};
      os.forEach((o) => (cats[o.cat] = (cats[o.cat] || 0) + 1));
      const last = os.slice().sort((a, b) => a.day - b.day || b.min - a.min)[0];
      return {
        n: os.length,
        spent: os.reduce((a, o) => a + o.ours, 0),
        saved: os.reduce((a, o) => a + o.platform - o.ours, 0),
        top: Object.keys(cats).sort((a, b) => cats[b] - cats[a])[0] || '—',
        last: last ? this.dayLabel(last.day, last.min) : '—',
        plats: [
          ...new Set(db.orders.filter((o) => o.cust === i && o.method === 'Connected').map((o) => o.source)),
        ],
      };
    };
    V.tA = this.table('custs', {
      primary: true,
      title: 'Customers',
      sub: items.length + ' customers',
      items,
      cols: [
        { label: 'Name', w: 'minmax(170px,1.4fr)', v: (i) => this.CUSTS[i][0] },
        { label: 'Phone', w: '140px' },
        { label: 'Connected', w: 'minmax(200px,1.4fr)' },
        { label: 'Orders', align: 'right', w: '80px', v: (i) => st(i).n },
        { label: 'Top category', v: (i) => st(i).top },
        { label: 'Spent', align: 'right', v: (i) => st(i).spent },
        { label: 'Saved', align: 'right', v: (i) => st(i).saved },
        { label: 'Last order', w: '150px' },
        { label: 'Status', w: '100px' },
      ],
      row: (i) => {
        const t = st(i);
        return {
          onClick: () => this.openEnt('cust', i),
          cells: [
            { t: this.CUSTS[i][0], w: 600 },
            this.CUSTS[i][1],
            { chips: t.plats.length ? t.plats.map((p) => ({ t: p })) : [{ t: 'Screenshot only' }] },
            String(t.n),
            t.top,
            this.fmt(t.spent),
            { t: this.fmt(t.saved), color: '#15803D' },
            t.last,
            { t: db.blocked[i] ? 'Blocked' : 'Active', chip: true, tone: db.blocked[i] ? 'red' : 'green' },
          ],
        };
      },
    });
  }
  vPlatforms(V) {
    const db = this.db,
      wk = db.orders.filter((o) => o.day < 7);
    V.showCards = true;
    V.showAdd = true;
    V.addPlatform = () =>
      this.setState({
        dlg: { kind: 'addPlatform', title: 'Add a delivery platform', label: 'Add platform' },
        dlgText: '',
      });
    V.cards = Object.keys(db.platforms).map((k) => {
      const P = db.platforms[k],
        os = wk.filter((o) => o.source === P.name),
        status =
          P.coming && !P.connect && !P.shots
            ? 'Coming soon'
            : !P.visible
              ? 'Hidden'
              : P.connect
                ? 'Live'
                : P.shots
                  ? 'Screenshot only'
                  : 'Off';
      const T = (l, key) => ({
        label: l,
        ...this.tog(P[key], () => {
          P[key] = !P[key];
          if (P[key]) P.coming = false;
          this.toast(P.name + ': ' + l.toLowerCase() + ' ' + (P[key] ? 'on' : 'off'));
          this.sync('updatePlatform', { key: k, [key]: P[key] });
        }),
      });
      return {
        title: P.name,
        sub: 'Food delivery source',
        ...this.logoTile(k, P.name[0]),
        status,
        ...this.chip(status === 'Live' ? 'green' : status === 'Screenshot only' ? 'amber' : 'grey'),
        stats: [
          { k: 'Carts this week', v: String(os.length) },
          {
            k: 'Avg. savings',
            v:
              (os.length
                ? Math.round(
                    (os.reduce((a, o) => a + (o.platform - o.ours) / o.platform, 0) / os.length) * 100,
                  )
                : 0) + '%',
          },
          {
            k: 'Connected customers',
            v: String(new Set(os.filter((o) => o.method === 'Connected').map((o) => o.cust)).size),
          },
          { k: 'Connection health', v: P.connect ? '99.' + (this.hash(k) % 9) + '% uptime' : '—' },
        ],
        hasCats: true,
        cats: this.CATS.map((c) => ({
          label: c,
          bg: P.cats[c] ? '#18181B' : '#fff',
          fg: P.cats[c] ? '#fff' : '#71717A',
          bd: P.cats[c] ? '#18181B' : '#E4E4E7',
          onClick: () => {
            P.cats[c] = !P.cats[c];
            this.bump();
          },
        })),
        toggles: [
          T('Account connection', 'connect'),
          T('Screenshot uploads', 'shots'),
          T('Visible in app', 'visible'),
        ],
        hasRange: true,
        rangeLabel: 'Discount',
        rangeVal: P.discount + '%',
        rv: String(P.discount),
        rmin: '0',
        rmax: '30',
        onRange: (e) => {
          P.discount = +e.target.value;
          this.bump();
        },
        hasAction: false,
      };
    });
  }
  vPartners(V) {
    const db = this.db,
      today = db.orders.filter((o) => o.day === 0 && o.partner);
    V.showCards = true;
    V.cards = this.PARTNERS.map((p) => {
      const P = db.partners[p.id],
        os = today.filter((o) => o.partner === p.id),
        status = !P.enabled ? 'Disabled' : P.status;
      return {
        title: p.name,
        sub: 'Courier partner API',
        hasImg: false,
        initials: p.name[0],
        tileBg: p.color,
        bgImg: 'none',
        lw: '0',
        ll: '0',
        lt: '0',
        ar: '1',
        clip: 'none',
        status,
        ...this.chip(status === 'Connected' ? 'green' : status === 'Error' ? 'red' : 'grey'),
        stats: [
          { k: 'API uptime', v: P.uptime + '%' },
          { k: 'Avg. response', v: P.status === 'Error' ? 'Timeout' : P.resp + ' ms' },
          { k: 'Deliveries today', v: String(os.filter((o) => o.stage === 9).length) },
          {
            k: 'Avg. cost',
            v: os.length ? this.fmt(os.reduce((a, o) => a + o.riderCost, 0) / os.length) : '—',
          },
          { k: 'Success rate', v: 96 + (this.hash(p.id) % 4) + '%' },
          { k: 'Vehicles', v: p.id === 'kwik' ? 'Van' : p.id === 'bolt' ? 'Bike' : 'Bike, Car' },
        ],
        hasCats: false,
        cats: [],
        toggles: [
          {
            label: 'Enabled for dispatch',
            ...this.tog(P.enabled, () => {
              if (P.enabled)
                this.confirm(
                  'Disable ' + p.name + '?',
                  'New orders will no longer be dispatched to ' +
                    p.name +
                    ' riders. Active bookings are not affected.',
                  'Disable partner',
                  () => {
                    P.enabled = false;
                    this.toast(p.name + ' disabled');
                    this.sync('setPartnerEnabled', { partnerId: p.id, enabled: false });
                  },
                );
              else {
                P.enabled = true;
                this.toast(p.name + ' enabled');
                this.sync('setPartnerEnabled', { partnerId: p.id, enabled: true });
              }
            }),
          },
        ],
        hasRange: false,
        hasAction: P.status === 'Error',
        actionLabel: 'Retry connection',
        action: () => {
          P.status = 'Connected';
          P.resp = 380;
          this.setState({ banner: false });
          this.toast(p.name + ' reconnected');
          this.sync('reconnectPartner', { partnerId: p.id });
        },
      };
    });
    const items = db.orders.filter(
      (o) => o.partner && this.inRange(o) && this.catOk(o.cat) && this.qOk(o.bookingId, o.id, o.rider),
    );
    V.tA = this.table('book', {
      primary: true,
      title: 'Recent bookings',
      sub: items.length + ' bookings',
      items,
      cols: [
        { label: 'Booking ID', v: (o) => o.bookingId },
        { label: 'Partner', v: (o) => o.partnerName },
        { label: 'Order', v: (o) => o.id },
        { label: 'Rider', v: (o) => o.rider },
        { label: 'Vehicle' },
        { label: 'Distance', align: 'right', v: (o) => o.dist },
        { label: 'Cost', align: 'right', v: (o) => o.riderCost },
        { label: 'Status', v: (o) => o.stage },
      ],
      row: (o) => ({
        onClick: () => this.openOrder(o.id),
        cells: [
          { t: o.bookingId, w: 600 },
          o.partnerName,
          o.id,
          { t: o.rider, sub: o.plate },
          o.vehicle || 'Bike',
          o.dist + ' km',
          this.fmt(o.riderCost),
          {
            t:
              o.stage === 9
                ? 'Completed'
                : o.stage === 8
                  ? 'Picked up'
                  : o.stage === 10
                    ? 'Cancelled'
                    : 'Assigned',
            chip: true,
            tone: o.stage === 9 ? 'green' : o.stage === 10 ? 'red' : 'blue',
          },
        ],
      }),
    });
  }
  payRows() {
    const out = [];
    this.db.orders
      .filter((o) => this.inRange(o) && this.catOk(o.cat) && (o.reached >= 2 || o.payStatus))
      .forEach((o) =>
        out.push({
          key: o.ref,
          ref: o.ref,
          orderId: o.id,
          cust: o.cust,
          amount: o.ours,
          type: 'Payment',
          status: o.payStatus || (o.reached >= 3 ? 'Confirmed' : 'Pending'),
          day: o.day,
          min: o.paidMin || o.min,
          acct: o.acct,
        }),
      );
    this.db.refunds
      .filter((r) => {
        const o = this.ord(r.orderId);
        return o && this.inRange(r) && this.catOk(o.cat);
      })
      .forEach((r) =>
        out.push({
          key: r.id,
          ref: r.ref,
          orderId: r.orderId,
          cust: r.cust,
          amount: r.amount,
          type: r.type === 'Partial' ? 'Partial refund' : 'Refund',
          status: r.status,
          day: r.day,
          min: r.min,
          rf: r,
        }),
      );
    return out;
  }
  vPayments(V) {
    const rows = this.payRows(),
      sum = (a) => a.reduce((x, y) => x + y.amount, 0),
      P = rows.filter((r) => r.type === 'Payment');
    const ok = P.filter((r) => r.status === 'Confirmed'),
      pend = P.filter((r) => r.status === 'Pending'),
      full = rows.filter((r) => r.type === 'Refund'),
      part = rows.filter((r) => r.type === 'Partial refund'),
      exp = P.filter((r) => r.status === 'Expired' || r.status === 'Failed');
    V.showKpis = true;
    V.kpis = [
      {
        label: 'Received via Nova Pay',
        value: this.fmt(sum(ok)),
        delta: ok.length + ' payments',
        dColor: '#15803D',
      },
      {
        label: 'Pending transfers',
        value: this.fmt(sum(pend)),
        delta: pend.length + ' open accounts',
        dColor: '#92400E',
      },
      {
        label: 'Full refunds',
        value: this.fmt(sum(full)),
        delta: full.length + ' refunds',
        dColor: '#71717A',
      },
      {
        label: 'Partial refunds',
        value: this.fmt(sum(part)),
        delta: part.length + ' refunds',
        dColor: '#71717A',
      },
      {
        label: 'Expired / failed',
        value: String(exp.length),
        delta: this.fmt(sum(exp)) + ' not collected',
        dColor: '#B91C1C',
      },
    ].map((k) => ({ ...k, onClick: null }));
    const tone = (st) =>
      ({
        Confirmed: 'green',
        Completed: 'green',
        Pending: 'amber',
        Initiated: 'amber',
        Processing: 'blue',
        Expired: 'red',
        Failed: 'red',
      })[st] || 'grey';
    const items = rows.filter((r) => this.qOk(r.ref, r.orderId, this.CUSTS[r.cust][0]));
    V.tA = this.table('pay', {
      primary: true,
      title: 'Transactions',
      sub: items.length + ' Nova Pay transactions',
      items,
      actions: [
        {
          label: 'Export CSV',
          onClick: () =>
            this.csv('nova-pay-transactions.csv', [
              ['Reference', 'Order', 'Customer', 'Type', 'Amount', 'Status', 'Time'],
              ...items.map((r) => [
                r.ref,
                r.orderId,
                this.CUSTS[r.cust][0],
                r.type,
                r.amount,
                r.status,
                this.dayLabel(r.day, r.min),
              ]),
            ]),
        },
      ],
      cols: [
        { label: 'Nova Pay ref', w: '130px', v: (r) => r.ref },
        { label: 'Order', w: '110px', v: (r) => r.orderId },
        { label: 'Customer', v: (r) => this.CUSTS[r.cust][0] },
        { label: 'Type', w: '130px', v: (r) => r.type },
        { label: 'Amount', align: 'right', w: '110px', v: (r) => r.amount },
        { label: 'Status', w: '120px', v: (r) => r.status },
        { label: 'Time', w: '160px', v: (r) => -r.day * 1440 + r.min },
      ],
      row: (r) => ({
        onClick: () => this.openEnt('txn', r.key),
        cells: [
          { t: r.ref, w: 600 },
          r.orderId,
          this.CUSTS[r.cust][0],
          r.type === 'Payment'
            ? r.type
            : 'Refund via Nova Pay' + (r.type === 'Partial refund' ? ' (partial)' : ''),
          {
            t: (r.type === 'Payment' ? '' : '−') + this.fmt(r.amount),
            w: 600,
            color: r.type === 'Payment' ? '#18181B' : '#B91C1C',
          },
          { t: r.status, chip: true, tone: tone(r.status) },
          this.dayLabel(r.day, r.min),
        ],
      }),
    });
    const q = this.db.refunds.filter(
      (r) => r.status === 'Initiated' && this.catOk((this.ord(r.orderId) || {}).cat),
    );
    V.tB = this.table('rfq', {
      title: 'Refund queue',
      sub: q.length + ' awaiting approval',
      items: q,
      size: 6,
      empty: 'No refunds waiting for approval.',
      cols: [
        { label: 'Refund', w: '110px' },
        { label: 'Order', w: '110px' },
        { label: 'Customer' },
        { label: 'Type', w: '110px' },
        { label: 'Amount', align: 'right', w: '110px', v: (r) => r.amount },
        { label: 'Status', w: '120px' },
        { label: '', w: '150px', align: 'right' },
      ],
      row: (r) => ({
        onClick: () => this.openOrder(r.orderId),
        cells: [
          { t: r.id, w: 600 },
          r.orderId,
          this.CUSTS[r.cust][0],
          r.type,
          { t: this.fmt(r.amount), w: 600 },
          { t: r.status, chip: true, tone: 'amber' },
          {
            t: 'Approve refund',
            btn: true,
            primary: true,
            onClick: () => {
              r.status = 'Processing';
              r.at = Date.now();
              this.orderEvent(
                r.orderId,
                'Refund via Nova Pay: Processing (' + this.fmt(r.amount) + ')',
                'warn',
              );
              this.toast('Refund approved · processing via Nova Pay');
              this.sync('approveRefund', { refundId: r.id, orderId: r.orderId });
            },
          },
        ],
      }),
    });
  }
  notifRows() {
    const out = [],
      fail = (id, ch) => this.hash(id + ch) % 17 === 0;
    this.db.orders
      .filter((o) => this.inRange(o) && this.catOk(o.cat))
      .forEach((o) => {
        const st = this.store(o.store).name,
          c = this.CUSTS[o.cust][0];
        o.events.forEach((e, i) => {
          const T = e.text,
            add = (to, who, ch, type) =>
              out.push({
                key: o.id + i + ch + type,
                to,
                who,
                ch,
                type,
                ok: !fail(o.id + i, ch),
                t: e.t,
                day: o.day,
                orderId: o.id,
              });
          if (T.startsWith('Store notified'))
            ['Email', 'Push', 'WhatsApp'].forEach((ch) => add('Store', st, ch, 'New order'));
          else if (T.startsWith('Re-notified'))
            ['WhatsApp', 'Email'].forEach((ch) => add('Store', st, ch, 'New order (reminder)'));
          else if (T.startsWith('Quote sent')) add('Customer', c, 'Push', 'Quote ready');
          else if (T.startsWith('Store accepted'))
            add('Customer', c, 'Push', o.partial ? 'Items unavailable' : 'Order accepted');
          else if (T.startsWith('Rider selected')) add('Customer', c, 'Push', 'Rider assigned');
          else if (T.startsWith('Store reported')) add('Customer', c, 'Push', 'Item unavailable');
          else if (
            T.startsWith('Customer chose') ||
            T.startsWith('Customer paid') ||
            T.startsWith('Customer removed')
          )
            add('Store', st, 'Push', 'Customer replied to item issue');
          else if (T.startsWith('Store didn')) {
            add('Customer', c, 'Push', 'Order auto-declined');
            add('Store', st, 'Push', 'Missed order');
          } else if (T.startsWith('Store auto-paused')) add('Store', st, 'WhatsApp', 'Store auto-paused');
          else if (T.startsWith('Store declined')) {
            add('Customer', c, 'Push', 'Order declined');
            add('Customer', c, 'WhatsApp', 'Order declined');
          }
        });
      });
    this.db.notifs.forEach((n, i) =>
      out.push({
        key: 'x' + i,
        to: n.toL || 'Customer',
        who: n.who || this.CUSTS[n.cust][0],
        ch: n.ch,
        type: n.type,
        ok: n.ok,
        t: this.hm(n.min),
        day: n.day,
      }),
    );
    return out.reverse();
  }
  vNotifs(V) {
    const s = this.state,
      db = this.db;
    V.notifChips = ['All', 'Email', 'Push', 'WhatsApp', 'Failed'].map((c) => ({
      label: c,
      bg: s.notifCh === c ? '#18181B' : '#fff',
      fg: s.notifCh === c ? '#fff' : '#3F3F46',
      onClick: () => this.setState({ notifCh: c }),
    }));
    const items = this.notifRows().filter(
      (n) =>
        (s.notifCh === 'All' || (s.notifCh === 'Failed' ? !n.ok : n.ch === s.notifCh)) &&
        this.qOk(n.who, n.type, n.orderId || ''),
    );
    V.tA = this.table('notif', {
      primary: true,
      title: 'Notification log',
      sub: items.length + ' messages',
      items,
      size: 12,
      cols: [
        { label: 'Recipient', w: 'minmax(180px,1.4fr)', v: (n) => n.who },
        { label: 'To', w: '100px', v: (n) => n.to },
        { label: 'Channel', w: '110px', v: (n) => n.ch },
        { label: 'Type', v: (n) => n.type },
        { label: 'Order', w: '110px' },
        { label: 'Status', w: '110px', v: (n) => n.ok },
        { label: 'Time', w: '150px' },
        { label: '', w: '90px', align: 'right' },
      ],
      row: (n) => ({
        onClick: n.orderId ? () => this.openOrder(n.orderId) : null,
        cells: [
          { t: n.who, w: 500 },
          n.to,
          n.ch,
          n.type,
          n.orderId || '—',
          { t: n.ok ? 'Delivered' : 'Failed', chip: true, tone: n.ok ? 'green' : 'red' },
          (n.day === 0 ? 'Today, ' : n.day === 1 ? 'Yesterday, ' : n.day + 'd ago, ') + n.t,
          n.ok
            ? ''
            : {
                t: 'Resend',
                btn: true,
                onClick: () => {
                  n.ok = true;
                  db.notifs.push({
                    to: 'customer',
                    cust: 0,
                    ch: n.ch,
                    type: n.type + ' (resent)',
                    ok: true,
                    day: 0,
                    min: this.nowMin(),
                  });
                  this.toast(n.type + ' resent via ' + n.ch);
                  this.sync('resendNotification', { type: n.type, channel: n.ch });
                },
              },
        ],
      }),
    });
    if (!this.tplDraft) this.tplDraft = { ...db.templates };
    V.tpls = Object.keys(db.templates).map((k) => ({
      label: k,
      bg: s.tpl === k ? '#FFF4EE' : '#fff',
      fg: s.tpl === k ? '#C2410C' : '#3F3F46',
      changed: this.tplDraft[k] !== db.templates[k],
      onClick: () => this.setState({ tpl: k }),
    }));
    V.tplText = this.tplDraft[s.tpl];
    V.onTpl = (e) => {
      this.tplDraft[s.tpl] = e.target.value;
      this.bump();
    };
    V.tplVars = (this.tplDraft[s.tpl].match(/\{\w+\}/g) || []).map((v) => ({ v }));
    V.saveTpl = () => {
      db.templates[s.tpl] = this.tplDraft[s.tpl];
      this.toast('Template “' + s.tpl + '” saved');
      this.sync('saveTemplate', { name: s.tpl, body: db.templates[s.tpl] });
    };
    V.resetTpl = () => {
      this.tplDraft[s.tpl] = db.templates[s.tpl];
      this.bump();
    };
  }
  vSettings(V) {
    const s = this.state,
      db = this.db;
    if (!this.draft) this.draft = JSON.parse(JSON.stringify(db.settings));
    const d = this.draft,
      dirty = () => this.setState({ dirty: true });
    const num = (k) => (e) => {
        d[k] = +String(e.target.value).replace(/[^\d.]/g, '') || 0;
        dirty();
      },
      str = (k) => (e) => {
        d[k] = e.target.value;
        dirty();
      },
      flip = (k) => () => {
        d[k] = !d[k];
        dirty();
      };
    V.setTabs = ['Pricing', 'Cart review', 'Pharmacy', 'Dispatch', 'Store rules', 'Team', 'Integrations'].map(
      (t) => ({
        label: t,
        bg: s.setTab === t ? '#FFF4EE' : 'transparent',
        fg: s.setTab === t ? '#C2410C' : '#3F3F46',
        w: s.setTab === t ? 600 : 400,
        onClick: () => this.setState({ setTab: t }),
      }),
    );
    ['Pricing', 'Cart review', 'Pharmacy', 'Dispatch', 'Store rules', 'Team', 'Integrations'].forEach(
      (t) => (V['st_' + t.replace(/\W/g, '')] = s.setTab === t),
    );
    V.set = {
      discount: String(d.discount),
      onDiscount: num('discount'),
      fixed: String(d.fixed),
      onFixed: num('fixed'),
      isPct: d.discType === 'percent',
      isFixed: d.discType === 'fixed',
      pctBg: d.discType === 'percent' ? '#fff' : 'transparent',
      fixBg: d.discType === 'fixed' ? '#fff' : 'transparent',
      setPct: () => {
        d.discType = 'percent';
        dirty();
      },
      setFixed: () => {
        d.discType = 'fixed';
        dirty();
      },
      serviceFee: String(d.serviceFee),
      onService: num('serviceFee'),
      deliveryRule: d.deliveryRule,
      onDelivery: str('deliveryRule'),
      catDisc: this.CATS.map((c) => ({
        label: c,
        v: String(d.catDisc[c]),
        onChange: (e) => {
          d.catDisc[c] = +e.target.value.replace(/\D/g, '') || 0;
          dirty();
        },
      })),
      platDisc: Object.keys(db.platforms).map((k) => ({
        label: db.platforms[k].name,
        v: String(db.platforms[k].discount),
        onChange: (e) => {
          db.platforms[k].discount = +e.target.value.replace(/\D/g, '') || 0;
          dirty();
        },
      })),
      autoApprove: String(d.autoApprove),
      onAuto: num('autoApprove'),
      reviewAlert: String(d.reviewAlert),
      onAlert: num('reviewAlert'),
      alwaysAbove: String(d.alwaysAbove),
      onAbove: num('alwaysAbove'),
      alwaysPharm: this.tog(d.alwaysPharmacy, flip('alwaysPharmacy')),
      rxList: d.rxList,
      onRx: str('rxList'),
      rxRule: d.rxRule,
      onRxRule: str('rxRule'),
      pharmRev: this.tog(d.pharmReviewer, flip('pharmReviewer')),
      weight: String(d.weight),
      onWeight: num('weight'),
      wDist: d.weight + '%',
      wPrice: 100 - d.weight + '%',
      radius: String(d.radius),
      onRadius: num('radius'),
      retry: String(d.retry),
      onRetry: num('retry'),
      largeCar: this.tog(d.largeCar, flip('largeCar')),
      largeAbove: String(d.largeAbove),
      onLarge: num('largeAbove'),
      fallback: d.fallback.map((id, i) => ({
        n: String(i + 1),
        name: this.PARTNERS.find((p) => p.id === id).name,
        upOp: i ? 1 : 0.3,
        downOp: i < d.fallback.length - 1 ? 1 : 0.3,
        up: () => {
          if (!i) return;
          [d.fallback[i - 1], d.fallback[i]] = [d.fallback[i], d.fallback[i - 1]];
          dirty();
        },
        down: () => {
          if (i >= d.fallback.length - 1) return;
          [d.fallback[i + 1], d.fallback[i]] = [d.fallback[i], d.fallback[i + 1]];
          dirty();
        },
      })),
      autoDecline: String(d.autoDecline),
      onDecline: num('autoDecline'),
      autoPause: String(d.autoPause),
      onAutoPause: num('autoPause'),
      busyExtra: String(d.busyExtra),
      onBusy: num('busyExtra'),
      issueWindow: String(d.issueWindow),
      onIssueWin: num('issueWindow'),
      disputeWindow: String(d.disputeWindow),
      onDisputeWin: num('disputeWindow'),
      commission: String(d.commission),
      onCommission: (e) => {
        d.commission = String(e.target.value).replace(/[^\d.]/g, '');
        dirty();
      },
      partial: this.CATS.map((c) => ({
        label: c,
        ...this.tog(d.partial[c], () => {
          d.partial[c] = !d.partial[c];
          dirty();
        }),
      })),
      team: d.team.map((m, i) => ({
        name: m.name,
        email: m.email,
        role: m.role,
        onRole: (e) => {
          if (!this.isRole('Admin')) return this.toast('Only Admins can change roles');
          m.role = e.target.value;
          dirty();
        },
        remove: () => {
          if (!this.isRole('Admin')) return this.toast('Only Admins can remove team members');
          if (m.email === this.me().email) return this.toast("You can't remove yourself");
          d.team.splice(i, 1);
          dirty();
        },
      })),
      invite: () =>
        this.setState({
          dlg: { kind: 'invite', title: 'Invite a team member', label: 'Send invite' },
          dlgText: '',
        }),
      provider: d.provider,
      onProvider: (e) => {
        if (e.target.value !== 'novapay') {
          this.toast('That provider is not configured yet');
          return;
        }
        d.provider = e.target.value;
        dirty();
      },
      lastEvent: Math.max(1, Math.floor((Date.now() - (this.lastPay || this.t0)) / 1000) % 47) + 's ago',
      lastEventName:
        'payment.received · ' + ((db.orders.filter((o) => o.paidMin).slice(-1)[0] || {}).ref || 'NP-482130'),
      testHook: () => {
        this.toast('Webhook OK · 182 ms');
        this.sync('testWebhook', { provider: d.provider });
      },
      rotate: () =>
        this.confirm(
          'Rotate Nova Pay API keys?',
          'Live keys will be replaced. The current key keeps working for 24 hours.',
          'Rotate keys',
          () => {
            this.toast('New Nova Pay keys generated');
            this.sync('rotateKeys', { provider: d.provider });
          },
          false,
        ),
    };
    V.dirty = s.dirty;
    V.saveSettings = () => {
      if (!this.isRole('Admin') && JSON.stringify(d.team) !== JSON.stringify(db.settings.team)) {
        this.toast('Only Admins can change the team');
        return;
      }
      db.settings = JSON.parse(JSON.stringify(d));
      this.draft = JSON.parse(JSON.stringify(d));
      this.setState({ dirty: false });
      this.toast('Saved');
      this.sync('saveSettings', { settings: (({ banners, ...rest }) => rest)(db.settings) });
    };
    V.discard = () => {
      this.draft = JSON.parse(JSON.stringify(db.settings));
      this.setState({ dirty: false });
    };
    if (s.setTab === 'Integrations') {
      V.showCards = true;
      const P = this.PARTNERS.map((p) => ({
        title: p.name,
        sub: 'Rider partner',
        hasImg: false,
        initials: p.name[0],
        tileBg: p.color,
        bgImg: 'none',
        lw: '0',
        ll: '0',
        lt: '0',
        ar: '1',
        clip: 'none',
        status: db.partners[p.id].enabled ? db.partners[p.id].status : 'Disabled',
        ...this.chip(
          db.partners[p.id].status === 'Error' ? 'red' : db.partners[p.id].enabled ? 'green' : 'grey',
        ),
        stats: [
          { k: 'Uptime', v: db.partners[p.id].uptime + '%' },
          {
            k: 'Response',
            v: db.partners[p.id].status === 'Error' ? 'Timeout' : db.partners[p.id].resp + ' ms',
          },
        ],
        hasCats: false,
        cats: [],
        toggles: [],
        hasRange: false,
        hasAction: false,
      }));
      const F = Object.keys(db.platforms).map((k) => ({
        title: db.platforms[k].name + ' API',
        sub: 'Cart source',
        ...this.logoTile(k, db.platforms[k].name[0]),
        status: db.platforms[k].connect ? 'Connected' : 'Not connected',
        ...this.chip(db.platforms[k].connect ? 'green' : 'grey'),
        stats: [
          { k: 'Last sync', v: '12s ago' },
          { k: 'Webhooks', v: 'Healthy' },
        ],
        hasCats: false,
        cats: [],
        toggles: [],
        hasRange: false,
        hasAction: false,
      }));
      const M = [
        ['WhatsApp', 'Business API', 'Connected', '98.9% delivered'],
        ['Email', 'Postmark', 'Connected', '99.6% delivered'],
        ['Push', 'Firebase', 'Connected', '97.8% delivered'],
      ].map(([t, sub, st, v]) => ({
        title: t,
        sub,
        hasImg: false,
        initials: t[0],
        tileBg: '#F4F4F5',
        bgImg: 'none',
        lw: '0',
        ll: '0',
        lt: '0',
        ar: '1',
        clip: 'none',
        status: st,
        ...this.chip('green'),
        stats: [{ k: 'Last 24h', v }],
        hasCats: false,
        cats: [],
        toggles: [],
        hasRange: false,
        hasAction: false,
      }));
      V.cards = [...F, ...P, ...M];
    }
  }
  sampleImg(t, sub, bg) {
    try {
      const c = document.createElement('canvas');
      c.width = 1080;
      c.height = 540;
      const x = c.getContext('2d');
      x.fillStyle = bg;
      x.fillRect(0, 0, 1080, 540);
      x.fillStyle = 'rgba(255,255,255,.12)';
      x.beginPath();
      x.arc(930, 120, 260, 0, 7);
      x.fill();
      x.fillStyle = '#fff';
      x.font = '700 76px Poppins, sans-serif';
      x.fillText(t, 72, 250);
      x.font = '500 40px Poppins, sans-serif';
      x.globalAlpha = 0.9;
      x.fillText(sub, 72, 320);
      x.globalAlpha = 1;
      x.fillStyle = 'rgba(255,255,255,.22)';
      x.fillRect(72, 380, 250, 76);
      x.fillStyle = '#fff';
      x.font = '600 34px Poppins, sans-serif';
      x.fillText('Learn more', 104, 430);
      return c.toDataURL('image/jpeg', 0.82);
    } catch (e) {
      return '';
    }
  }
  pickBanner = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      const im = new Image();
      im.onload = () => {
        const W = 1080,
          H = 540,
          c = document.createElement('canvas');
        c.width = W;
        c.height = H;
        const r = im.width / im.height,
          x = c.getContext('2d');
        let sw = im.width,
          sh = im.height,
          sx = 0,
          sy = 0;
        if (r > 2) {
          sw = im.height * 2;
          sx = (im.width - sw) / 2;
        } else {
          sh = im.width / 2;
          sy = (im.height - sh) / 2;
        }
        x.drawImage(im, sx, sy, sw, sh, 0, 0, W, H);
        this.setState({
          bImg: c.toDataURL('image/jpeg', 0.85),
          bW: im.width,
          bH: im.height,
          bName: this.state.bName || f.name.replace(/\.[^.]+$/, ''),
        });
      };
      im.src = rd.result;
    };
    rd.readAsDataURL(f);
  };
  publish() {
    const db = this.db,
      out = {
        banners: db.banners
          .filter((b) => b.active)
          .map((b) => ({
            id: b.id,
            name: b.name,
            img: b.img,
            linkType: b.linkType,
            target: b.target,
            url: b.url,
          })),
        platforms: {},
        orders: {},
        paused: this.STORES.filter((x) => !this.canTake(x.id)).map((x) => x.name),
        blocked: !!db.blocked[0],
      };
    Object.keys(db.platforms).forEach((k) => {
      const P = db.platforms[k];
      out.platforms[k] = { visible: P.visible, connect: P.connect, shots: P.shots, discount: P.discount };
    });
    db.orders
      .filter((o) => o.app)
      .forEach((o) => {
        out.orders[o.id] = { stage: o.stage, reason: o.declineReason, refunds: this.refunded(o.id) };
      });
    const raw = JSON.stringify(out);
    if (raw !== this.lastPub) {
      this.lastPub = raw;
      try {
        localStorage.setItem('wheez:admin', raw);
      } catch (e) {}
    }
  }
  bannerDlg(b) {
    this.setState({
      dlg: {
        kind: 'banner',
        id: b ? b.id : null,
        title: b ? 'Edit banner' : 'New app banner',
        label: b ? 'Save changes' : 'Publish banner',
      },
      bName: b ? b.name : '',
      bImg: b ? b.img : '',
      bW: b ? b.w : 0,
      bH: b ? b.h : 0,
      bLink: b ? b.linkType : 'page',
      bTarget: b ? b.target : 'home',
      bUrl: b ? b.url : 'https://',
    });
  }
  vBanners(V) {
    const db = this.db,
      L = db.banners,
      tl = {
        home: 'Home',
        method: 'Add a cart',
        upload: 'Upload screenshot',
        connect: 'Connect an app',
        orders: 'Orders',
      };
    V.newBanner = () => this.bannerDlg(null);
    V.bannerList = L.map((b, i) => ({
      ...b,
      bgImg: 'url(' + b.img + ')',
      targetL: b.linkType === 'url' ? 'Opens URL: ' + b.url : 'Opens in app: ' + tl[b.target],
      dims: b.w + ' × ' + b.h + ' px',
      status: b.active ? 'Live in app' : 'Draft',
      bg: this.chip(b.active ? 'green' : 'grey').bg,
      fg2: this.chip(b.active ? 'green' : 'grey').fg,
      tog: this.tog(b.active, () => {
        b.active = !b.active;
        this.toast(b.active ? 'Banner is live in the app' : 'Banner hidden from the app');
        this.sync('updateBanner', { id: b.id, active: b.active });
      }),
      edit: () => this.bannerDlg(b),
      del: () =>
        this.confirm(
          'Delete this banner?',
          '“' + b.title + '” will be removed from the app.',
          'Delete',
          () => {
            L.splice(L.indexOf(b), 1);
            this.toast('Banner deleted');
            this.sync('deleteBanner', { id: b.id });
          },
        ),
      up: () => {
        if (i) {
          [L[i - 1], L[i]] = [L[i], L[i - 1]];
          this.bump();
        }
      },
      down: () => {
        if (i < L.length - 1) {
          [L[i + 1], L[i]] = [L[i], L[i + 1]];
          this.bump();
        }
      },
      upOp: i ? 1 : 0.3,
      downOp: i < L.length - 1 ? 1 : 0.3,
      pos: '#' + (i + 1),
    }));
    V.bannersEmpty = !L.length;
  }
  vOrderDrawer(V) {
    const o = this.ord(this.state.drawer);
    V.odOpen = !!o;
    if (!o) return;
    const st = this.store(o.store),
      c = this.CUSTS[o.cust],
      tn = this.chip(this.stageTone(o)),
      rf = this.db.refunds.filter((r) => r.orderId === o.id),
      refd = rf.reduce((a, r) => a + r.amount, 0);
    const toneC = { good: '#16A34A', warn: '#D97706', bad: '#DC2626', note: '#F2622E', '': '#A1A1AA' };
    const A = (label, fn, ok = true, danger = false) => ({
      label,
      onClick: ok ? fn : () => this.toast('Not available at this stage'),
      op: ok ? 1 : 0.4,
      fg: danger ? '#B91C1C' : '#18181B',
      bd: danger ? '#F8CACA' : '#E4E4E7',
    });
    V.od = {
      id: o.id,
      status: this.stageLabel(o),
      sBg: tn.bg,
      sFg: tn.fg,
      cat: o.cat,
      catD: this.CAT_D[o.cat],
      catC: this.CATC[o.cat],
      source: o.source,
      method: o.method,
      created: this.dayLabel(o.day, o.min),
      total: this.fmt(o.ours),
      app: o.app || o.fromApp,
      events: o.events.map((e) => ({ t: e.t, text: e.text, dot: toneC[e.tone] || '#A1A1AA' })),
      items: o.items.map((i) => ({
        name: i.name,
        qty: i.qty + '×',
        price: this.fmt(i.price),
        strike: i.removed ? 'line-through' : 'none',
        tag: i.removed ? 'Unavailable' : i.repl ? 'Replacement' : i.rx ? 'Rx' : '',
        tagC: i.removed ? '#B91C1C' : i.repl ? '#15803D' : '#1D4ED8',
      })),
      isShot: o.method === 'Screenshot',
      shotLines: o.items.slice(0, 4).map((i) => ({ n: i.qty + '× ' + i.name, p: this.fmt(i.price) })),
      conf: o.conf,
      isRx: o.rx,
      rxText: o.rx
        ? o.reached >= 5
          ? 'Prescription verified by Pharm. Halima Yusuf and re-checked by the store pharmacist'
          : 'Prescription verified by Pharm. Halima Yusuf · store pharmacist check pending'
        : '',
      platform: this.fmt(o.platform),
      ours: this.fmt(o.ours),
      save: this.fmt(o.platform - o.ours),
      margin: this.fmt(o.margin),
      refunded: refd ? '−' + this.fmt(refd) : '—',
      cust: c[0],
      phone: c[1],
      storeName: st.name,
      storeArea: st.area + ' · ' + st.contact,
      storePhone: st.phone,
      hasRider: !!o.rider,
      rider: o.rider,
      plate: o.plate,
      partner: o.partnerName || '',
      booking: o.bookingId,
      dist: o.dist + ' km',
      cost: this.fmt(o.riderCost),
      ref: o.ref,
      acct: this.acctFmt(o.acct),
      pay: o.payStatus || (o.reached >= 3 ? 'Confirmed' : o.reached >= 2 ? 'Pending' : 'Not started'),
      paidAt: o.paidMin ? this.dayLabel(o.day, o.paidMin) : '—',
      refunds: rf.map((r) => ({
        t: 'Refund via Nova Pay · ' + this.fmt(r.amount) + ' (' + r.type.toLowerCase() + ')',
        s: r.status,
        ...this.chip(
          r.status === 'Completed'
            ? 'green'
            : r.status === 'Processing'
              ? 'blue'
              : r.status === 'Failed'
                ? 'red'
                : 'amber',
        ),
      })),
      hasRefunds: rf.length > 0,
      actions: [
        A(
          'Re-notify store',
          () => {
            this.orderEvent(o.id, 'Re-notified store (WhatsApp ✓, Email ✓)', '');
            this.toast(st.name + ' re-notified');
            this.sync('renotifyStore', { orderId: o.id });
          },
          o.stage >= 4 && o.stage < 6,
        ),
        A('Retry dispatch', () => this.runDispatch(o.id), o.stage >= 6 && o.stage < 9),
        A(
          'Reassign rider',
          () => this.setState({ page: 'dispatch', dSel: o.id, drawer: null }),
          o.stage >= 6 && o.stage < 9,
        ),
        A(
          'Issue refund',
          () =>
            this.setState({
              dlg: { kind: 'refund', id: o.id, title: 'Refund ' + o.id, label: 'Initiate refund' },
              dlgMode: 'full',
              dlgAmt: '',
            }),
          o.reached >= 3 && refd < o.ours,
        ),
        A('Add note', () =>
          this.setState({
            dlg: { kind: 'note', id: o.id, title: 'Internal note on ' + o.id, label: 'Add note' },
            dlgText: '',
          }),
        ),
        A(
          'Cancel order',
          () =>
            this.confirm(
              'Cancel ' + o.id + '?',
              o.reached >= 3
                ? 'The customer will get a full refund via Nova Pay and the store will be told to stop.'
                : 'The customer has not paid yet. The cart will be closed.',
              'Cancel order',
              () => {
                o.declineReason = 'Cancelled by admin';
                this.applyStage(o, 10, this.nowMin());
                this.toast(o.id + ' cancelled');
                this.sync('cancelOrder', { orderId: o.id });
              },
            ),
          o.stage < 9,
          true,
        ),
      ],
    };
    V.od.hasIssue = !!o.issue;
    V.od.issue = {};
    if (o.issue) {
      const is = o.issue,
        it = o.items[is.idx],
        w = is.phase === 'wait',
        oc = this.issueOutcome(o);
      V.od.issue = {
        id: is.id,
        status: w ? 'Waiting on customer · ' + this.mmss(this.issueLeft(o)) + ' left' : oc[0],
        ...this.chip(oc[1]),
        line: it.name + ' ×' + is.qty + ' unavailable (' + this.fmt(is.unit * is.qty) + ')',
        offers: is.offers.length
          ? 'Store offered: ' + is.offers.map((x) => x.n + ' ' + this.fmt(x.p)).join(', ')
          : 'No replacement offered',
        fallback:
          'Checkout choice if no reply: ' +
          (is.fallback === 'replace' ? 'replace with something similar' : 'remove and refund'),
        waiting: w,
        apply: () => {
          this.finishIssue(o, 'noresp');
          this.toast(o.id + ': checkout choice applied');
          this.sync('applyIssueFallback', { orderId: o.id, issueId: o.issue.id });
        },
        cancel: () =>
          this.confirm(
            'Cancel ' + o.id + '?',
            'The customer gets a full refund via Nova Pay and the store is told to stop.',
            'Cancel & refund',
            () => {
              o.declineReason = 'Cancelled by admin';
              this.applyStage(o, 10, this.nowMin());
              this.toast(o.id + ' cancelled');
              this.sync('cancelOrder', { orderId: o.id });
            },
          ),
      };
    }
  }
  vIssues(V) {
    const db = this.db,
      S = db.settings;
    const iss = db.orders
      .filter(
        (o) =>
          o.issue &&
          this.inRange(o) &&
          this.catOk(o.cat) &&
          this.qOk(o.id, this.CUSTS[o.cust][0], this.store(o.store).name),
      )
      .sort(
        (a, b) =>
          (b.issue.phase === 'wait') - (a.issue.phase === 'wait') ||
          a.day - b.day ||
          b.issue.startMin - a.issue.startMin,
      );
    const wait = iss.filter((o) => o.issue.phase === 'wait'),
      done = iss.filter((o) => o.issue.phase === 'done');
    const dis = db.disputes
      .filter(
        (d) =>
          this.inRange(d) &&
          this.catOk(this.store(d.store).cat) &&
          this.qOk(d.id, d.orderId, this.CUSTS[d.cust][0], this.store(d.store).name),
      )
      .sort((a, b) => (b.status === 'Open') - (a.status === 'Open') || a.day - b.day || b.min - a.min);
    const missed = db.orders.filter(
        (o) => this.inRange(o) && this.catOk(o.cat) && o.declineReason === 'Missed',
      ).length,
      rem = done.filter((o) => o.issue.outcome === 'remove'),
      tops = done.filter((o) => o.issue.outcome === 'topup');
    V.showKpis = true;
    V.kpis = [
      {
        label: 'Waiting on customer',
        value: String(wait.length),
        delta: S.issueWindow + ' min to reply',
        dColor: '#92400E',
      },
      {
        label: 'Item issues resolved',
        value: String(done.length),
        delta: done.filter((o) => o.issue.viaFallback).length + ' by checkout choice',
        dColor: '#71717A',
      },
      {
        label: 'Top-ups collected',
        value: this.fmt(tops.reduce((a, o) => a + (o.issue.topup || 0), 0)),
        delta: tops.length + ' top-ups',
        dColor: '#15803D',
      },
      {
        label: 'Refunded for removed items',
        value: this.fmt(rem.reduce((a, o) => a + o.issue.unit * o.issue.qty, 0)),
        delta: rem.length + ' orders',
        dColor: '#71717A',
      },
      {
        label: 'Open disputes',
        value: String(dis.filter((d) => d.status === 'Open').length),
        delta: 'Stores have ' + S.disputeWindow + 'h to dispute',
        dColor: '#92400E',
      },
      {
        label: 'Missed orders',
        value: String(missed),
        delta: 'Auto-pause after ' + S.autoPause + ' in a row',
        dColor: missed ? '#B91C1C' : '#71717A',
      },
    ].map((k) => ({ ...k, onClick: null }));
    V.tA = this.table('issues', {
      primary: true,
      title: 'Item issues',
      sub: wait.length + ' waiting · ' + done.length + ' resolved',
      items: iss,
      size: 8,
      empty: 'No item issues in this period.',
      cols: [
        { label: 'Order', w: '110px', v: (o) => o.id },
        { label: 'Store', v: (o) => this.store(o.store).name },
        { label: 'Customer', v: (o) => this.CUSTS[o.cust][0] },
        { label: 'Unavailable', v: (o) => o.items[o.issue.idx].name },
        { label: 'Offered', w: 'minmax(160px,1.4fr)' },
        { label: 'Outcome', w: '200px', v: (o) => this.issueOutcome(o)[0] },
        { label: 'Time', w: '130px' },
        { label: '', w: '170px', align: 'right' },
      ],
      row: (o) => {
        const is = o.issue,
          w = is.phase === 'wait',
          oc = this.issueOutcome(o);
        return {
          onClick: () => this.openOrder(o.id),
          cells: [
            { t: o.id, w: 600 },
            this.store(o.store).name,
            this.CUSTS[o.cust][0],
            { t: o.items[is.idx].name + ' ×' + is.qty, sub: this.fmt(is.unit * is.qty) },
            is.offers.length ? is.offers.map((x) => x.n + ' ' + this.fmt(x.p)).join(', ') : 'None offered',
            { t: oc[0], chip: true, tone: oc[1] },
            w
              ? { t: this.mmss(this.issueLeft(o)) + ' left', color: '#92400E', w: 600 }
              : this.dayLabel(o.day, is.startMin),
            w
              ? {
                  t: 'Apply checkout choice',
                  btn: true,
                  primary: true,
                  onClick: () => {
                    this.finishIssue(o, 'noresp');
                    this.toast(o.id + ': checkout choice applied');
                    this.sync('applyIssueFallback', { orderId: o.id, issueId: o.issue.id });
                  },
                }
              : { t: 'Open', btn: true, onClick: () => this.openOrder(o.id) },
          ],
        };
      },
    });
    const tone = { Open: 'amber', Upheld: 'green', Rejected: 'grey' };
    V.tB = this.table('disp', {
      title: 'Refund disputes',
      sub: 'Stores contesting missing-item refunds',
      items: dis,
      size: 6,
      empty: 'No refund disputes in this period.',
      cols: [
        { label: 'Dispute', w: '80px' },
        { label: 'Order', w: '100px' },
        { label: 'Store' },
        { label: 'Customer' },
        { label: 'Refund', w: '100px', align: 'right', v: (d) => d.amount },
        { label: 'Store says', w: 'minmax(200px,2fr)' },
        { label: 'Status', w: '120px', v: (d) => d.status },
        { label: '', w: '130px', align: 'right' },
        { label: '', w: '110px', align: 'right' },
      ],
      row: (d) => {
        const open = d.status === 'Open';
        return {
          onClick: () => this.openOrder(d.orderId),
          cells: [
            { t: d.id, w: 600 },
            d.orderId,
            this.store(d.store).name,
            this.CUSTS[d.cust][0],
            { t: this.fmt(d.amount), sub: d.item },
            d.note,
            {
              t:
                d.status === 'Upheld'
                  ? 'Store paid back'
                  : d.status === 'Rejected'
                    ? 'Refund stands'
                    : 'Open',
              chip: true,
              tone: tone[d.status],
            },
            open
              ? { t: 'Side with store', btn: true, primary: true, onClick: () => this.settleDispute(d, true) }
              : '',
            open ? { t: 'Keep refund', btn: true, onClick: () => this.settleDispute(d, false) } : '',
          ],
        };
      },
    });
  }
  vEnt(V) {
    const e = this.state.ent,
      db = this.db;
    V.edOpen = !!e;
    if (!e) return;
    const ordRow = (o) => ({
      a: o.id,
      b: this.dayLabel(o.day, o.min),
      c: this.fmt(o.ours),
      d: this.stageLabel(o),
      onClick: () => this.openOrder(o.id),
    });
    if (e.type === 'store') {
      const st = this.store(e.id),
        os = db.orders.filter((o) => o.store === st.id).sort((a, b) => a.day - b.day || b.min - a.min),
        dec = os.filter((o) => o.stage === 10 && !o.payStatus),
        paused = !!db.paused[st.id];
      const reasons = {};
      dec.forEach((o) => {
        const k = o.declineReason === 'Missed' ? 'Missed (auto-declined)' : o.declineReason;
        reasons[k] = (reasons[k] || 0) + 1;
      });
      const p = db.ops[st.id],
        S = db.settings,
        ss = this.storeStatus(st.id),
        docExp = p.docs.find((d) => d.expired),
        opDisp = db.disputes.filter((d) => d.store === st.id && d.status === 'Open').length;
      os.filter((o) => o.partial).forEach((o) =>
        o.items
          .filter((i) => i.removed)
          .forEach(
            (i) => (reasons['Out of stock: ' + i.name] = (reasons['Out of stock: ' + i.name] || 0) + 1),
          ),
      );
      V.ed = {
        title: st.name,
        sub: st.cat + ' · ' + st.area,
        chipT: ss[0],
        ...this.chip(ss[1]),
        sections: [
          {
            title: 'Operations',
            rows: [
              {
                k: 'Status (set in store app)',
                v:
                  p.mode === 'busy'
                    ? 'Busy · prep +' + S.busyExtra + ' min'
                    : p.mode === 'closed'
                      ? 'Closed · reopens ' + (p.reopen || 'tomorrow')
                      : 'Open',
              },
              { k: 'Default prep time', v: p.prep + ' min' },
              { k: 'Missed today', v: String(this.missedToday(st.id)) },
              {
                k: 'Missed in a row',
                v: p.missRow + ' of ' + S.autoPause + (p.autoPaused ? ' · auto-paused' : ''),
              },
              { k: 'Item issues (30 days)', v: String(os.filter((o) => o.issue).length) },
            ],
          },
          { title: 'Staff & roles', rows: p.staff.map(([k, v]) => ({ k, v })) },
          {
            title: 'Documents',
            rows: p.docs.map((d) => ({
              k: d.name,
              v: d.expired
                ? 'Expired ' + d.exp + ' · orders blocked'
                : d.exp === 'Permanent'
                  ? 'Verified'
                  : 'Valid until ' + d.exp,
            })),
          },
          {
            title: 'Payouts · Nova Pay',
            rows: [
              { k: 'Commission', v: S.commission + '%' },
              { k: 'Payout account', v: p.bank },
              { k: 'Last payout', v: p.payout },
              { k: 'Open refund disputes', v: String(opDisp) },
            ],
          },
          {
            title: 'Contact',
            rows: [
              { k: 'Manager', v: st.contact },
              { k: 'Phone', v: st.phone },
              { k: 'Email', v: 'orders@' + st.id + '.ng' },
            ],
          },
          {
            title: 'Notification channels',
            rows: [
              { k: 'Email', v: 'Connected' },
              { k: 'Push (store app)', v: 'Connected' },
              { k: 'WhatsApp', v: this.hash(st.id) % 5 ? 'Connected' : 'Failing: number unreachable' },
            ],
          },
          {
            title: 'Decline and out-of-stock reasons',
            rows: Object.keys(reasons).length
              ? Object.keys(reasons).map((k) => ({ k, v: reasons[k] + '×' }))
              : [{ k: 'None in the last 30 days', v: '' }],
          },
        ],
        hasToggle: true,
        toggle: {
          label: paused
            ? 'Store paused: not receiving orders'
            : !this.canTake(st.id)
              ? ss[0] + ': not receiving orders'
              : 'Accepting orders',
          ...this.tog(this.canTake(st.id), () => {
            if (!paused && !this.canTake(st.id))
              return this.toast('Use the action below to reopen ' + st.name);
            if (!paused)
              this.confirm(
                'Pause ' + st.name + '?',
                'New carts from this store will be held and customers will see it as unavailable.',
                'Pause store',
                () => {
                  db.paused[st.id] = true;
                  this.toast(st.name + ' paused');
                  this.sync('setStorePaused', { storeId: st.id, paused: true });
                },
              );
            else {
              delete db.paused[st.id];
              this.toast(st.name + ' activated');
              this.sync('setStorePaused', { storeId: st.id, paused: false });
            }
          }),
        },
        listTitle: 'Recent orders',
        list: os.slice(0, 8).map(ordRow),
        hasList: true,
        actions: [
          p.autoPaused && {
            label: 'Reopen store',
            bg: '#F2622E',
            fg: '#fff',
            bd: '#F2622E',
            onClick: () => {
              p.autoPaused = false;
              p.missRow = 0;
              this.toast(st.name + ' reopened');
              this.sync('reopenStore', { storeId: st.id });
            },
          },
          docExp && {
            label: 'Mark ' + docExp.name + ' renewed',
            bg: '#fff',
            fg: '#18181B',
            bd: '#E4E4E7',
            onClick: () => {
              docExp.expired = false;
              docExp.exp = '20 Oct 2027';
              this.toast(docExp.name + ' renewed · orders unblocked');
              this.sync('renewStoreDocument', { storeId: st.id, document: docExp.name, expires: docExp.exp });
            },
          },
          docExp && {
            label: 'Send renewal reminder',
            bg: '#fff',
            fg: '#18181B',
            bd: '#E4E4E7',
            onClick: () => {
              db.notifs.push({
                toL: 'Store',
                who: st.name,
                ch: 'WhatsApp',
                type: 'Document expiring',
                ok: true,
                day: 0,
                min: this.nowMin(),
              });
              this.toast('Reminder sent to ' + st.name);
              this.sync('remindStoreDocument', { storeId: st.id, document: docExp.name });
            },
          },
          p.payout.startsWith('Failed') && {
            label: 'Retry payout',
            bg: '#fff',
            fg: '#18181B',
            bd: '#E4E4E7',
            onClick: () => {
              p.payout = 'Paid · today, ' + this.hm(this.nowMin());
              this.toast('Payout retried via Nova Pay');
              this.sync('retryStorePayout', { storeId: st.id });
            },
          },
        ].filter(Boolean),
      };
    } else if (e.type === 'cust') {
      const i = e.id,
        c = this.CUSTS[i],
        os = db.orders.filter((o) => o.cust === i).sort((a, b) => a.day - b.day || b.min - a.min),
        shots =
          os.filter((o) => o.method === 'Screenshot').length + db.review.filter((r) => r.cust === i).length,
        rx = os.filter((o) => o.rx).length,
        rfs = db.refunds.filter((r) => r.cust === i),
        bl = !!db.blocked[i];
      V.ed = {
        title: c[0],
        sub: '+234 ' + c[1].slice(1),
        chipT: bl ? 'Blocked' : 'Active',
        ...this.chip(bl ? 'red' : 'green'),
        sections: [
          {
            title: 'Summary',
            rows: [
              { k: 'Orders', v: String(os.filter((o) => o.reached >= 3).length) },
              {
                k: 'Total spent',
                v: this.fmt(os.filter((o) => o.reached >= 3).reduce((a, o) => a + o.ours, 0)),
              },
              {
                k: 'Total saved',
                v: this.fmt(os.filter((o) => o.reached >= 3).reduce((a, o) => a + o.platform - o.ours, 0)),
              },
              { k: 'Screenshots submitted', v: String(shots) },
              { k: 'Prescriptions on file', v: String(rx) },
              { k: 'Refunds', v: rfs.length + ' · ' + this.fmt(rfs.reduce((a, r) => a + r.amount, 0)) },
            ],
          },
        ],
        hasToggle: false,
        listTitle: 'Order history',
        list: os.slice(0, 10).map(ordRow),
        hasList: true,
        actions: [
          {
            label: bl ? 'Unblock customer' : 'Block customer',
            bg: '#fff',
            fg: bl ? '#18181B' : '#B91C1C',
            bd: bl ? '#E4E4E7' : '#F8CACA',
            onClick: () => {
              if (bl) {
                delete db.blocked[i];
                this.toast(c[0] + ' unblocked');
                this.sync('setCustomerBlocked', { customerId: this.props.data.catalog.customers[i].id, blocked: false });
              } else
                this.confirm(
                  'Block ' + c[0] + '?',
                  'They will not be able to add carts or pay until unblocked.',
                  'Block customer',
                  () => {
                    db.blocked[i] = true;
                    this.toast(c[0] + ' blocked');
                    this.sync('setCustomerBlocked', { customerId: this.props.data.catalog.customers[i].id, blocked: true });
                  },
                );
            },
          },
        ],
      };
    } else if (e.type === 'txn') {
      const r = this.payRows().find((x) => x.key === e.id) || {},
        o = this.ord(r.orderId);
      V.ed = {
        title: r.ref || '',
        sub: (r.type === 'Payment' ? 'Payment' : 'Refund via Nova Pay') + ' · ' + this.fmt(r.amount || 0),
        chipT: r.status,
        ...this.chip(
          {
            Confirmed: 'green',
            Completed: 'green',
            Pending: 'amber',
            Initiated: 'amber',
            Processing: 'blue',
          }[r.status] || 'red',
        ),
        sections: [
          {
            title: 'Nova Pay',
            rows: [
              { k: 'Reference', v: r.ref },
              { k: 'Virtual account', v: o ? this.acctFmt(o.acct) + ' · Nova Pay' : '—' },
              { k: 'Account name', v: 'Wheez / ' + r.orderId },
              {
                k: r.type === 'Payment' ? 'Time received' : 'Time initiated',
                v: this.dayLabel(r.day || 0, r.min || 0),
              },
              { k: 'Status', v: r.status },
              { k: 'Amount', v: this.fmt(r.amount || 0) },
            ],
          },
        ],
        hasToggle: false,
        listTitle: 'Order',
        list: o ? [ordRow(o)] : [],
        hasList: !!o,
        actions:
          r.rf && r.rf.status === 'Initiated'
            ? [
                {
                  label: 'Approve refund',
                  bg: '#F2622E',
                  fg: '#fff',
                  bd: '#F2622E',
                  onClick: () => {
                    r.rf.status = 'Processing';
                    r.rf.at = Date.now();
                    this.orderEvent(
                      r.orderId,
                      'Refund via Nova Pay: Processing (' + this.fmt(r.amount) + ')',
                      'warn',
                    );
                    this.toast('Refund approved');
                    this.sync('approveRefund', { refundId: r.rf.id, orderId: r.orderId });
                  },
                },
              ]
            : [],
      };
    }
  }
  componentWillUnmount() {
    // Signing out unmounts the dashboard: stop the live simulation and timers.
    clearInterval(window.__wzAdmTick);
    window.__wzAdmTick = null;
    if (window.__wzAdm === this) window.__wzAdm = null;
    clearTimeout(this.tt);
    clearTimeout(this.lt);
  }
  renderVals() {
    if (!this.db) this.seed();
    if (!window.__wzAdmTick)
      window.__wzAdmTick = setInterval(() => window.__wzAdm && window.__wzAdm.tick(), 1000);
    window.__wzAdm = this;
    if (!window.__wzAdmKeys) {
      window.__wzAdmKeys = true;
      window.addEventListener('keydown', (e) => {
        const me = window.__wzAdm;
        if (
          !me ||
          me.state.page !== 'review' ||
          /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) ||
          me.state.dlg
        )
          return;
        const l = me.db.review,
          i = Math.max(
            0,
            l.findIndex((x) => x.id === me.state.rvSel),
          );
        if (e.key === 'a') l[i] && me.rvApprove(l[i].id);
        if (e.key === 'ArrowDown' || e.key === 'j') l[i + 1] && me.setState({ rvSel: l[i + 1].id });
        if (e.key === 'ArrowUp' || e.key === 'k') l[i - 1] && me.setState({ rvSel: l[i - 1].id });
      });
    }
    if (!this.chartBoot) {
      this.chartBoot = true;
      setTimeout(() => this.setState({ chartIn: true }), 300);
    }
    const s = this.state,
      db = this.db,
      P = s.page;
    const fo = db.orders.filter((o) => this.inRange(o) && this.catOk(o.cat));
    const titles = {
      overview: ['Overview', 'Everything happening across wheez right now'],
      live: ['Live orders', 'Every order moving through the pipeline, updating in real time'],
      review: ['Cart review', 'Screenshot and flagged carts waiting for a human check'],
      dispatch: ['Dispatch', 'Rider selection across partner APIs'],
      issues: ['Issues & disputes', 'Item issues stores raise during orders, and refunds stores dispute'],
      orders: ['Orders', 'Full order history'],
      stores: ['Stores', 'Restaurants, supermarkets and pharmacies receiving orders'],
      applications: [
        'Store applications',
        'Vendors who applied on the wheez website. Check their details and documents, then approve to send login access to the vendor app.',
      ],
      customers: ['Customers', 'People using wheez'],
      platforms: ['Platforms', 'Delivery apps customers bring carts from'],
      partners: ['Riders & partners', 'Courier partner connections and bookings'],
      payments: ['Payments · Nova Pay', 'Customer payments and refunds through Nova Pay'],
      notifications: ['Notifications', 'Every message sent to customers and stores'],
      banners: [
        'App banners',
        'Promo banners shown on the customer app home screen. Changes go live instantly.',
      ],
      settings: ['Settings', 'Pricing, review, dispatch and integrations'],
    };
    const V = {
      on: {},
      showKpis: false,
      kpis: [],
      showCards: false,
      showAdd: false,
      cards: [],
      tA: { show: false },
      tB: { show: false },
      pageTitle: titles[P][0],
      pageSub: titles[P][1],
      odOpen: false,
      edOpen: false,
      dHas: false,
      dNone: false,
      rvHas: false,
      rvNone: false,
    };
    Object.keys(titles).forEach((k) => (V.on[k] = P === k));
    if (P === 'overview') this.vOverview(fo, V);
    if (P === 'live') this.vLive(V);
    if (P === 'review') this.vReview(V);
    if (P === 'dispatch') this.vDispatch(V);
    if (P === 'orders') this.vOrders(fo, V);
    if (P === 'stores') this.vStores(fo, V);
    if (P === 'customers') this.vCustomers(V);
    if (P === 'platforms') this.vPlatforms(V);
    if (P === 'partners') this.vPartners(V);
    if (P === 'payments') this.vPayments(V);
    if (P === 'notifications') this.vNotifs(V);
    if (P === 'settings') this.vSettings(V);
    if (P === 'banners') this.vBanners(V);
    if (P === 'issues') this.vIssues(V);
    if (P === 'applications') this.vApps(V);
    this.publish();
    this.vOrderDrawer(V);
    this.vEnt(V);
    const liveN = db.orders.filter((o) => o.day === 0 && o.stage < 9).length,
      rvN = db.review.length,
      dN = db.orders.filter((o) => o.day === 0 && (o.stage === 6 || o.noRider)).length,
      rfN = db.refunds.filter((r) => r.status === 'Initiated').length,
      isN =
        db.orders.filter((o) => o.issue && o.issue.phase === 'wait').length +
        db.disputes.filter((d) => d.status === 'Open').length;
    const NAV = [
      ['overview', 'Overview', 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z'],
      ['live', 'Live Orders', 'M3 12h4l3-8 4 16 3-8h4', liveN, 'grey'],
      [
        'review',
        'Cart Review',
        'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10',
        rvN,
        'orange',
      ],
      [
        'dispatch',
        'Dispatch',
        'M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
        dN,
        'amber',
      ],
      ['issues', 'Issues & Disputes', 'M12 3 2.5 20h19zM12 10v4.5M12 17.5v.01', isN, 'amber'],
      ['orders', 'Orders', 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6'],
      ['stores', 'Stores', 'M3 9l1.5-5h15L21 9M4 9v11h16V9M3 9h18M9 20v-6h6v6'],
      [
        'applications',
        'Applications',
        'M9 3h6v4H9zM7 5H5v16h14V5h-2M9 12h6M9 16h4',
        db.apps.filter((a) => a.status === 'New' || a.status === 'In review').length,
        'orange',
      ],
      [
        'customers',
        'Customers',
        'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c1-4 4-6 7-6s6 2 7 6M17 11a3 3 0 1 0 0-6M22 21c-.6-2.6-2-4.3-4-5',
      ],
      ['platforms', 'Platforms', 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.5 13v7M13 16.5h7'],
      [
        'partners',
        'Riders & Partners',
        'M5 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0M15 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0M9 17h6M3 17V7h11v10M14 10h4l3 4v3h-2',
      ],
      ['payments', 'Payments', 'M3 6h18v12H3zM3 10h18M7 15h3', rfN, 'amber'],
      ['notifications', 'Notifications', 'M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0'],
      [
        'banners',
        'App Banners',
        'M3 5h18v10H3zM7 19h10M12 15v4',
        db.banners.filter((b) => b.active).length,
        'green',
      ],
      [
        'settings',
        'Settings',
        'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4',
      ],
    ];
    V.nav = NAV.map(([k, l, d, b, t]) => {
      const tn = this.chip(t || 'grey');
      return {
        label: l,
        d,
        bg: P === k ? '#FFF4EE' : 'transparent',
        fg: P === k ? '#C2410C' : '#3F3F46',
        w: P === k ? 600 : 400,
        hasBadge: !!b,
        badge: String(b || ''),
        bBg: tn.bg,
        bFg: tn.fg,
        onClick: () => this.go(k),
      };
    });
    V.cats = ['All', ...this.CATS].map((c) => ({
      label: c,
      bg: s.cat === c ? '#fff' : 'transparent',
      fg: s.cat === c ? '#18181B' : '#71717A',
      sh: s.cat === c ? '0 1px 2px rgba(0,0,0,.08)' : 'none',
      onClick: () =>
        this.setState({ cat: c, pages: {}, chartIn: false }, () =>
          setTimeout(() => this.setState({ chartIn: true }), 40),
        ),
    }));
    V.range = s.range;
    V.onRange = (e) => {
      this.setState({ range: e.target.value, pages: {}, chartIn: false });
      setTimeout(() => this.setState({ chartIn: true }), 40);
    };
    V.q = s.q;
    V.onQ = (e) => this.setState({ q: e.target.value, pages: {} });
    V.qFocusOn = () => this.setState({ qFocus: true });
    V.qFocusOff = () => setTimeout(() => this.setState({ qFocus: false }), 150);
    V.clearQ = () => this.setState({ q: '' });
    V.hasQ = !!s.q;
    const ql = s.q.trim().toLowerCase(),
      res = [];
    if (ql.length >= 2) {
      db.orders
        .filter((o) => o.id.toLowerCase().includes(ql) || o.ref.toLowerCase().includes(ql))
        .slice(0, 4)
        .forEach((o) =>
          res.push({
            kind: 'Order',
            label: o.id + ' · ' + this.store(o.store).name,
            sub: this.CUSTS[o.cust][0] + ' · ' + this.stageLabel(o),
            go: () => this.openOrder(o.id),
          }),
        );
      this.CUSTS.forEach((c, i) => {
        if (c[0].toLowerCase().includes(ql) && res.length < 8)
          res.push({
            kind: 'Customer',
            label: c[0],
            sub: c[1],
            go: () => {
              this.go('customers');
              this.openEnt('cust', i);
            },
          });
      });
      this.STORES.forEach((st) => {
        if (st.name.toLowerCase().includes(ql) && res.length < 10)
          res.push({
            kind: 'Store',
            label: st.name,
            sub: st.cat + ' · ' + st.area,
            go: () => {
              this.go('stores');
              this.openEnt('store', st.id);
            },
          });
      });
    }
    V.results = res;
    V.showResults = s.qFocus && ql.length >= 2;
    V.noResults = !res.length;
    const recent = [];
    db.orders
      .filter((o) => o.day === 0)
      .forEach((o) =>
        o.events.forEach((e) => {
          if (e.tone === 'bad' || e.tone === 'warn')
            recent.push({
              text: o.id + ': ' + e.text,
              t: e.t,
              dot: e.tone === 'bad' ? '#DC2626' : '#D97706',
              go: () => this.openOrder(o.id),
            });
        }),
      );
    V.bellItems = recent.slice(-7).reverse();
    V.bellN = String(recent.length > 9 ? '9+' : recent.length);
    V.bellOpen = s.bell;
    V.toggleBell = () => this.setState({ bell: !s.bell });
    V.allNotifs = () => {
      this.setState({ bell: false });
      this.go('notifications');
    };
    const down = this.PARTNERS.filter(
        (p) => db.partners[p.id].enabled && db.partners[p.id].status === 'Error',
      ),
      up = this.PARTNERS.filter((p) => db.partners[p.id].enabled && db.partners[p.id].status !== 'Error');
    V.banner = s.banner && down.length > 0;
    V.bannerText = down.map((p) => p.name).join(', ') + ' API not responding.';
    V.bannerSub = up.length
      ? 'Dispatch falling back to ' + up.map((p) => p.name).join(' and ') + '.'
      : 'No partners available for dispatch.';
    V.closeBanner = () => this.setState({ banner: false });
    V.bannerGo = () => this.go('partners');
    V.menuOpen = !!s.menu || s.bell;
    V.closeMenus = () => this.setState({ menu: null, bell: false });
    V.toast = s.toast || '';
    V.hasToast = !!s.toast;
    V.closeDrawer = () => this.setState({ drawer: null, ent: null });
    const dl = s.dlg || {};
    V.dlgOpen = !!s.dlg;
    V.dlg = {
      title: dl.title || '',
      body: dl.body || '',
      label: dl.label || 'Confirm',
      okBg: dl.danger ? '#DC2626' : '#F2622E',
      isConfirm: dl.kind === 'confirm',
      isRefund: dl.kind === 'refund',
      isReject: dl.kind === 'reject',
      isText: ['request', 'note', 'addPlatform', 'invite', 'apInfo'].includes(dl.kind),
      multi: ['request', 'note', 'apInfo'].includes(dl.kind),
      single: ['addPlatform', 'invite'].includes(dl.kind),
      ph:
        {
          note: 'Visible to the team only',
          addPlatform: 'Platform name, e.g. Jumia Food',
          invite: 'Full name',
        }[dl.kind] || '',
    };
    if (dl.kind === 'refund') {
      const o = this.ord(dl.id),
        max = o.ours - this.refunded(o.id);
      V.dlg.max = this.fmt(max);
      V.dlg.paid = this.fmt(o.ours);
      V.dlg.fullBd = s.dlgMode === 'full' ? '#F2622E' : '#E4E4E7';
      V.dlg.partBd = s.dlgMode === 'partial' ? '#F2622E' : '#E4E4E7';
      V.dlg.isPartial = s.dlgMode === 'partial';
    }
    V.dlg.isApReject = dl.kind === 'apReject';
    V.dlg.isDoc = dl.kind === 'doc';
    V.dlg.doc = dl.doc || {};
    V.dlg.isBanner = dl.kind === 'banner';
    const okDim = s.bW && Math.abs(s.bW / s.bH - 2) < 0.02 && s.bW >= 1080;
    V.bPrev = s.bImg ? 'url(' + s.bImg + ')' : 'none';
    V.bNoImg = !s.bImg;
    V.bDrop = s.bImg ? '#E4E4E7' : '#F2622E';
    V.bDimText = !s.bW
      ? 'Recommended 1080 × 540 px. Other sizes are centre-cropped to 2:1.'
      : okDim
        ? 'Your image: ' + s.bW + ' × ' + s.bH + ' px ✓'
        : 'Your image: ' + s.bW + ' × ' + s.bH + ' px. Cropped to 2:1; use 1080 × 540 for best results.';
    V.bDimC = !s.bW ? '#71717A' : okDim ? '#15803D' : '#92400E';
    V.pickBanner = this.pickBanner;
    V.bName = s.bName || '';
    V.onBName = (e) => this.setState({ bName: e.target.value });
    V.bTarget = s.bTarget || 'home';
    V.onBTarget = (e) => this.setState({ bTarget: e.target.value });
    V.bUrl = s.bUrl || '';
    V.onBUrl = (e) => this.setState({ bUrl: e.target.value });
    V.bIsPage = s.bLink !== 'url';
    V.bIsUrl = s.bLink === 'url';
    V.bPageBg = s.bLink !== 'url' ? '#fff' : 'transparent';
    V.bUrlBg = s.bLink === 'url' ? '#fff' : 'transparent';
    V.setLinkPage = () => this.setState({ bLink: 'page' });
    V.setLinkUrl = () => this.setState({ bLink: 'url' });
    V.dlgText = s.dlgText;
    V.onDlgText = (e) => this.setState({ dlgText: e.target.value });
    V.dlgAmt = s.dlgAmt;
    V.onDlgAmt = (e) => this.setState({ dlgAmt: e.target.value.replace(/[^\d]/g, '') });
    V.setFull = () => this.setState({ dlgMode: 'full' });
    V.setPartial = () => this.setState({ dlgMode: 'partial' });
    V.dlgReason = s.dlgReason;
    V.onReason = (e) => this.setState({ dlgReason: e.target.value });
    V.dlgOk = this.dlgOk;
    V.closeDlg = this.closeDlg;
    // Demo scenario panel from the design; hidden unless VITE_DEMO_TOOLS is on.
    const me = this.me();
    V.me = {
      name: me.name,
      email: me.email,
      role: me.role,
      initials: me.name
        .replace(/^Pharm\.\s+/, '')
        .split(/\s+/)
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase(),
    };
    V.logout = () => this.props.onLogout && this.props.onLogout();
    V.demoOpen = config.demoTools && s.demo;
    V.demoClosed = config.demoTools && !s.demo;
    V.toggleDemo = () => this.setState({ demo: !s.demo });
    V.pauseLabel = s.paused ? 'Resume live simulation' : 'Pause live simulation';
    V.togglePause = () => {
      this.setState({ paused: !s.paused });
      this.toast(s.paused ? 'Simulation resumed' : 'Simulation paused');
    };
    V.liveLabel = s.paused ? 'Paused' : 'Live';
    V.liveDot = s.paused ? '#A1A1AA' : '#16A34A';
    V.reset = () => {
      this.seed();
      this.draft = null;
      this.tplDraft = null;
      this.setState({ ...this.ui(), page: s.page, demo: true, chartIn: true });
      this.toast('Demo data reset');
    };
    V.scen = [
      ['Failed Nova Pay payment', 'fail'],
      ['Store declines', 'decline'],
      ['Store reports missing item', 'issue'],
      ['Store misses an order', 'miss'],
      ['Store disputes a refund', 'dispute'],
      ['Store document expires', 'docs'],
      ['No rider found', 'norider'],
      ['Partner API outage', 'outage'],
      ['Restore partner', 'restore'],
      ['New vendor application', 'app'],
    ].map(([l, k]) => ({ label: l, onClick: () => this.scenario(k) }));
    V.showBannerAgain = () => {
      if (!this.PARTNERS.some((p) => db.partners[p.id].status === 'Error')) this.scenario('outage');
      else this.setState({ banner: true });
    };
    V.simLoading = () => {
      this.setState({ loading: true });
      setTimeout(() => this.setState({ loading: false }), 1600);
    };
    V.simError = () => this.setState({ tableErr: true });
    V.boardFilters = V.boardFilters || [];
    V.board = V.board || [];
    return V;
  }
}
