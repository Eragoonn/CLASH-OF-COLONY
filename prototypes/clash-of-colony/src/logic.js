const Logic = (() => {
  // ---------- sabitler ----------
  const C = {
    N: 7,                                   // kademe sayısı: 1 büyük itici + 6 modül
    DUR: [2.7, 2.5, 2.3, 2.1, 1.95, 1.8, 1.65],   // halkanın boşalma süresi (sn)
    GRACE: .08,                             // halka bitince patlamadan önceki küçük tolerans (sn): dokunma gecikmesi
    ACC: [.72, .68, .7, .74, .78, .82, .88],   // her kademenin hız artışı (km/s²)
    // İyi, harika ve mükemmel halkanın sonundaki bu dar payı bölüşür; halkanın geri kalanı kötüdür.
    WIN: .085, SPLIT: [.4, .33, .27],
    // Kademelerin bedeli: hız (km/s), coin, puan, itici yakıtı ve ayrılma sonrası yalpalama (0 düz, 1 en çok)
    KICK: { perfect: 1.2, great: .8, good: .45, late: 0, early: 0 },
    COIN: { perfect: 18, great: 11, good: 6, late: 0, early: 0 },
    PTS: { perfect: 300, great: 170, good: 90, late: 10, early: 10 },
    SWAY: { perfect: 0, great: .15, good: .45, late: 1, early: 1 },
    SWAY_T: 1.3, SWAY_LOSS: .4,            // yalpalamanın sönme süresi (sn) ve itişten yediği pay
    COMBO_K: .12, COMBO_MAX: 6,             // seri: her ardışık iyi ayırma itişi ve coini artırır
    GAP: .55, COAST: 2.6, LOSS_GAP: .35, LOSS_COAST: .25, ALTK: 40, ORBIT: 8,
    G: 9.81, VT_AX: 90, VT_N: 38, THR: 26, CM: 13,
    H: 380,                                 // atmosfer ölçek yüksekliği (sahne m)
    A_RCS: .35, A_FIN: 1.5, FIN_CAP: 3.2, A_GIM: 1.2, QS: 2600,
    KST: 4.5e-4, KD: .015,
    HK: 3e-5, HCOOL: .1, VHEAT: 110,
    PAD: { x: -210, z: -110, r: 28 },
    SEP_Y: 2300, SEP_V: { x: 60, y: 45, z: 0 },
    BOOM_HOLD: 2,                           // roket patlayınca itici halkaları bu kadar bekler (sn): patlama görünsün
    SLOW: .35,                              // kalkış halkaları sürerken iticinin zamanı ağır akar
    TIP: 12, HS: 5, VS: [3, 5.5, 8],
    FUEL: { perfect: 20, great: 19.3, good: 18.6, late: 17.4, early: 17.4 },
    FUELPTS: 30,
    // iniş halkaları
    BB_MAX: 5.5,                            // geri dönüş yanışı halkası (sn)
    EN_MAX: 5, ENTRY_Y: 900, ENTRY_HEAT: .3, ENTRY_LOOK: 6,             // giriş yanışı halkası ve otomatik ateşleme irtifası
    LB_Z: [1.22, 1.164, 1.118, 1.08],       // iniş halkası: iyi, harika, mükemmel başlangıcı ve bitiş (ideal ateşleme irtifasının katı)
    LB_Y0: 520,                             // iniş halkası bu irtifada (ya da yeterince erken) başlar
    // İticinin iniş yeri: üç halkanın ortalama sapması (m). Pist yarıçapı PAD.r = 28: hep iyi kenara, hep kötü dışarıya iner.
    MISS: { perfect: 0, great: 11, good: 24, early: 56, late: 56 },
    CENTER: .2, EDGE: .65,                  // pist yarıçapının payı: buraya kadar merkez, buradan sonra kenar
    LAND_COIN: { center: 80, edge: 15, out: 4 },   // iniş coini merkezden kenara doğru azalır, pist dışında en azdır
    LB_DEC: 12.5, HOLD_VS: 2.2,                             // erken ateşlenen iniş yanışında tutulan iniş hızı
    // hangar yükseltmeleri ve kargo bunları her seferden önce ayarlar (1 = yükseltmesiz)
    ACCM: 1, ZW: 1, FUELM: 1, HKM: 1
  };
  C.KA = C.G / C.VT_AX ** 2; C.KN = C.G / C.VT_N ** 2;

  const V3 = (x = 0, y = 0, z = 0) => ({ x, y, z });
  const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
  const len = a => Math.hypot(a.x, a.y, a.z);
  const cross = (a, b) => V3(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
  const nrm = a => { const l = len(a) || 1; return V3(a.x / l, a.y / l, a.z / l); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const cp = o => ({ p: { ...o.p }, v: { ...o.v }, b: { ...o.b }, om: { ...o.om }, aim: o.aim, burn: false, q: 0, fin: 0, cmd: 0, cmdDir: V3() });

  // ---------- halka ----------
  // Halka dolu başlar ve boşalır; bar 0..1 boşalan paydır, 1'de halka tamamen siyahtır.
  // Sona yaklaştıkça iyileşir: [0,a) kötü, [a,m) iyi, [m,pa) harika, [pa,1] mükemmel. w: üç dilimin toplam payı.
  const mkZone = w => ({ a: 1 - w, m: 1 - w * (1 - C.SPLIT[0]), pa: 1 - w * C.SPLIT[2] });
  function zones() {
    return mkZone(C.WIN * Math.min(1.8, C.ZW));       // her kademede aynı pay; zorluğu kısalan DUR verir
  }
  function grade(bar, z) { return bar >= z.pa ? 'perfect' : bar >= z.m ? 'great' : bar >= z.a ? 'good' : 'early'; }
  const GOODQ = q => q === 'perfect' || q === 'great' || q === 'good';

  function create(rnd = Math.random) {
    return {
      rnd, phase: 'ready', t: 0, score: 0, coins: 0, combo: 0, best: 0, reason: null, ev: [],
      asc: { i: 0, mode: 'burn', bar: 0, bt: 0, z: zones(), V: 0, A: 0, sway: 0, hits: [], gt: 0, result: null },
      bst: {
        on: false, done: false, ph: 'off', p: V3(), v: V3(), b: V3(0, 1, 0), om: V3(), cmd: 0, cmdDir: V3(),
        heat: 0, maxHeat: 0, q: 0, fin: 0, fuel: 0, fuel0: 1, burn: false, legs: false, result: null, touch: null,
        pts: 0, fpts: 0, bonus: 0, t: 0, ring: null, hits: {}, wait: 0
      }
    };
  }

  // ---------- dönüş ve fizik (v2.6 ile aynı) ----------
  const rho = y => Math.exp(-Math.max(0, y) / C.H);
  function authority(o) {
    const q = rho(o.p.y) * dot(o.v, o.v);
    return C.A_RCS + Math.min(C.FIN_CAP, C.A_FIN * q / C.QS) + (o.burn ? C.A_GIM : 0);
  }
  function rotStep(o, cmd, dt) {
    const k = rho(o.p.y), sp = len(o.v), q = k * sp * sp; o.q = q; o.fin = Math.min(1, q / C.QS);
    const om = o.om || (o.om = V3());
    let ax = 0, ay = 0, az = 0;
    const cm = cmd ? Math.min(1, Math.hypot(cmd.x, cmd.z)) : 0;
    o.cmd = cm > .02 ? cm : 0;
    if (o.cmd) {
      const dx = cmd.x / cm, dz = cmd.z / cm, A = authority(o) * cm;
      o.cmdDir = V3(dx, 0, dz);
      ax += dz * A; az += -dx * A;
    }
    if (sp > .5) {
      const t = cross(o.b, V3(-o.v.x / sp, -o.v.y / sp, -o.v.z / sp)), K = C.KST * q;
      ax += t.x * K; ay += t.y * K; az += t.z * K;
    }
    const kd = C.KD * k * sp;
    om.x += (ax - kd * om.x) * dt; om.y += (ay - kd * om.y) * dt; om.z += (az - kd * om.z) * dt;
    const r = dot(om, o.b); om.x -= o.b.x * r; om.y -= o.b.y * r; om.z -= o.b.z * r;
    const b0 = o.b, c = cross(om, b0);
    const b1 = nrm(V3(b0.x + c.x * dt, b0.y + c.y * dt, b0.z + c.z * dt));
    o.p.x += C.CM * (b0.x - b1.x); o.p.y += C.CM * (b0.y - b1.y); o.p.z += C.CM * (b0.z - b1.z);
    o.b = b1;
  }
  function phys(o, dt, burn) {
    const { p, v, b } = o, va = dot(v, b), k = rho(p.y);
    const vax = V3(b.x * va, b.y * va, b.z * va), vn = V3(v.x - vax.x, v.y - vax.y, v.z - vax.z);
    const la = Math.abs(va), ln = len(vn), KA = C.KA * k, KN = C.KN * k;
    const ax = -KA * la * vax.x - KN * ln * vn.x, ay = -C.G - KA * la * vax.y - KN * ln * vn.y, az = -KA * la * vax.z - KN * ln * vn.z;
    const th = (burn === true ? 1 : +burn || 0) * C.THR;   // burn: true ya da 0..1 kısma
    v.x += (ax + th * b.x) * dt; v.y += (ay + th * b.y) * dt; v.z += (az + th * b.z) * dt;
    p.x += v.x * dt; p.y += v.y * dt; p.z += v.z * dt;
  }
  function heatStep(o, dt) {
    const sp = len(o.v), ov = Math.max(0, sp - C.VHEAT);
    o.heat = Math.max(0, (o.heat || 0) + (C.HK * C.HKM * Math.sqrt(rho(o.p.y)) * ov * ov * ov - C.HCOOL) * dt);
  }

  // ---------- otomatik pilot: hedef yöne PD ile, gerçek kontrol gücüyle döndürür ----------
  // Komut, oyuncunun kolunun verdiği komutun aynısıdır; fizik değişmez, yalnızca kolu pilot tutar.
  function steerCmd(o, bt) {
    const A = authority(o), w = Math.sqrt(A / 1.4);
    const e = cross(o.b, bt), sn = len(e), cs = dot(o.b, bt);
    const ang = Math.atan2(sn, cs), ax = sn > 1e-6 ? V3(e.x / sn, e.y / sn, e.z / sn) : V3();
    const al = V3(w * w * ang * ax.x - 2 * w * o.om.x, 0, w * w * ang * ax.z - 2 * w * o.om.z);
    let cx = -al.z / A, cz = al.x / A; const m = Math.hypot(cx, cz);
    if (m > 1) { cx /= m; cz /= m; }
    return { x: cx, z: cz };
  }
  const aimOf = o => o.aim || C.PAD;          // pilotun hedef noktası: pistin merkezi + halkalardan gelen sapma
  // motor kapalıyken nereye düşeceği (pilot gövdeyi akışa göre tutar)
  function predict(o0, horizon = 70, dt = .1) {
    const o = cp(o0);
    let mh = o0.heat || 0; o.heat = o0.heat || 0;
    let t = 0;
    for (; t < horizon && o.p.y > 0; t += dt) { rotStep(o, steerCmd(o, retroAxis(o)), dt); phys(o, dt, false); heatStep(o, dt); mh = Math.max(mh, o.heat); }
    return { x: o.p.x, z: o.p.z, hit: o.p.y <= 0, heat: mh, t };
  }
  // akışa karşı (motor önde) duruş
  function retroAxis(o) { const sp = len(o.v); return sp > 2 ? V3(-o.v.x / sp, -o.v.y / sp, -o.v.z / sp) : V3(0, 1, 0); }
  // geri dönüş yanışı itiş yönü: düşeceği noktayı piste taşıyacak yatay yön, biraz yukarı
  function bbAxis(o) {
    const pr = quickImpact(o), d = V3(C.PAD.x - pr.x, 0, C.PAD.z - pr.z), l = Math.hypot(d.x, d.z) || 1;
    return nrm(V3(d.x / l, .28, d.z / l));
  }
  // basit balistik düşüş noktası (sürtünmesiz, ince havada yeterli)
  function quickImpact(o) {
    const vy = o.v.y, y = o.p.y, t = (vy + Math.sqrt(vy * vy + 2 * C.G * Math.max(0, y))) / C.G;
    return { x: o.p.x + o.v.x * t * .82, z: o.p.z + o.v.z * t * .82, t };
  }
  // iniş yanışı güdümü: kısılabilir motor. Dikeyde frenleme profilini, yatayda pistin merkezini izler.
  function landGuide(o, full) {
    const vs = -o.v.y, y = Math.max(0, o.p.y);
    const vt = Math.max(C.HOLD_VS, Math.sqrt(2 * C.LB_DEC * Math.max(0, y - 2)));
    let av = full ? C.THR : C.G + (vt > C.HOLD_VS + .2 ? C.LB_DEC * .85 : 0) + 3.5 * (vs - vt);
    const tgo = Math.max(2, y / Math.max(4, vs) * 1.6);
    const dx = aimOf(o).x - o.p.x, dz = aimOf(o).z - o.p.z;
    let ax, az;
    const dd = Math.hypot(dx, dz) || 1, vm = Math.min(dd / tgo * 1.3, (y < 12 ? .07 : .12) * Math.max(0, y - 3), 22);
    ax = 1.6 * (dx / dd * vm - o.v.x); az = 1.6 * (dz / dd * vm - o.v.z);
    const hm = .42 * clamp((y - 6) / 40, .12, 1) * Math.max(av, C.G);
    const h = Math.hypot(ax, az); if (h > hm) { ax *= hm / h; az *= hm / h; }
    av = Math.max(0, av);
    const a = Math.hypot(ax, av, az);
    const thr = clamp(a / C.THR, 0, 1);
    return { axis: a > .1 ? V3(ax / a, av / a, az / a) : V3(0, 1, 0), thr: thr < .3 && !full ? (vs > vt ? .3 : 0) : thr };
  }
  // giriş yanışında itiş yönü: dikey hızı keserken yatay hızı piste varacak değere getirir
  function entryAxis(o, pr) {
    let ex, ez, t;
    if (pr && pr.hit) { ex = aimOf(o).x - pr.x; ez = aimOf(o).z - pr.z; t = Math.max(4, pr.t); }
    else { const q = quickImpact(o); ex = aimOf(o).x - q.x; ez = aimOf(o).z - q.z; t = Math.max(4, q.t * 1.4); }
    const ax = clamp(1.6 * ex / t, -11, 11), az = clamp(1.6 * ez / t, -11, 11);
    return nrm(V3(ax / C.THR, 1, az / C.THR));
  }
  // süzülmede: motor önde, düşeceği noktayı piste doğru kaydıracak şekilde hafif eğik
  function glideAxis(o, pr) {
    const r = retroAxis(o);
    if (!pr) return r;
    const ex = aimOf(o).x - pr.x, ez = aimOf(o).z - pr.z, e = Math.hypot(ex, ez);
    if (e < 2) return r;
    const k = Math.min(.26, e / 400) * C.GLIDE_SIGN;
    return nrm(V3(r.x + ex / e * k, r.y, r.z + ez / e * k));
  }
  C.GLIDE_SIGN = 1;

  // ---------- kalkış ----------
  function ascStep(s, dt, inp) {
    const a = s.asc;
    if (a.mode === 'boom') a.gt += dt;
    if (a.mode === 'boom' || a.mode === 'done') return;
    if (a.mode === 'burn') {
      a.bt += dt; a.bar = Math.min(1, a.bt / C.DUR[a.i]); a.sway *= Math.exp(-dt / C.SWAY_T);
      a.V += C.ACC[a.i] * C.ACCM * (1 - C.SWAY_LOSS * a.sway) * dt;   // yalpalayan roket itişinin bir kısmını kaybeder
      if (inp.tap) {
        inp.tap = false;
        const q = grade(a.bar, a.z);
        s.combo = GOODQ(q) ? Math.min(C.COMBO_MAX, s.combo + 1) : 0;
        const mult = 1 + C.COMBO_K * Math.max(0, s.combo - 1);
        const dv = C.KICK[q] * mult * C.ACCM; a.V += dv; a.sway = Math.max(a.sway, C.SWAY[q]); a.hits.push(q);
        const coin = Math.round(C.COIN[q] * mult); s.coins += coin;
        s.ev.push({ t: 'hit', q, i: a.i, coin, combo: s.combo, ring: 'asc', dv });
        if (a.i === 0) startBooster(s, q);
        s.ev.push({ t: 'sep', i: a.i });
        a.mode = a.i < C.N - 1 ? 'gap' : 'coast'; a.gt = 0;
        return;
      } else if (a.bt >= C.DUR[a.i] + C.GRACE) { a.bar = 1; a.mode = 'boom'; a.gt = 0; s.combo = 0; s.ev.push({ t: 'boom', i: a.i }); return; }
    } else if (a.mode === 'gap') {
      a.gt += dt; a.V = Math.max(0, a.V - C.LOSS_GAP * dt);
      if (a.gt >= C.GAP) { a.i++; a.mode = 'burn'; a.bt = 0; a.bar = 0; a.z = zones(); s.ev.push({ t: 'ign', i: a.i }); }
    } else if (a.mode === 'coast') {
      a.gt += dt; a.sway *= Math.exp(-dt / C.SWAY_T); a.V = Math.max(0, a.V - C.LOSS_COAST * dt);
      if (a.gt >= C.COAST) { a.mode = 'done'; a.result = a.V >= C.ORBIT ? 'orbit' : 'sub'; s.ev.push({ t: 'orbit', ok: a.result === 'orbit' }); }
    }
    a.A += a.V * dt * C.ALTK;
  }
  const ascBusy = s => s.asc.mode === 'burn' || s.asc.mode === 'gap' || (s.asc.mode === 'boom' && s.asc.gt < C.BOOM_HOLD);

  // ---------- itici ----------
  // Sapma sağa ya da sola olur: iticinin geliş yönündeki sapmayı süzülme kendiliğinden kapatıp kademeleri karıştırıyor (ölçüldü).
  const missDir = u => u < .5 ? Math.PI / 2 + u * 1.05 : Math.PI * 4 / 3 + (u - .5) * 1.05;
  function startBooster(s, q) {
    const b = s.bst;
    Object.assign(b, { on: true, ph: 'flip', p: V3(0, C.SEP_Y, 0), v: V3(C.SEP_V.x, C.SEP_V.y, C.SEP_V.z), b: nrm(V3(.12, 1, 0)), om: V3(), cmd: 0, heat: 0, maxHeat: 0, t: 0, wait: 0, ring: null, hold: 0, off: 0, aim: { x: C.PAD.x, z: C.PAD.z }, dir: missDir(s.rnd()) });
    b.fuel = b.fuel0 = C.FUEL[q] * C.FUELM;
  }
  // halka penceresini, aynı pilotla ileriye benzeterek hesaplar (saf ve belirlenimli)
  function planBB(b) {
    const o = cp(b), dt = .1, errs = [];
    for (let t = 0; t <= C.BB_MAX + 1e-6; t += dt) {
      const pr = predict(o, 80, .2);
      errs.push(Math.hypot(pr.x - C.PAD.x, pr.z - C.PAD.z));
      o.burn = true; rotStep(o, steerCmd(o, bbAxis(o)), dt); phys(o, dt, true);
    }
    // En iyi kesme anı tahminden; pencere genişliği sonraki güdümün düzeltebildiği payla (bot taramasıyla ölçüldü).
    // Erken kesmek piste varamamak demek, geç kesmeyi giriş yanışı büyük ölçüde toparlar.
    let bi = 0; errs.forEach((e, i) => { if (e < errs[bi]) bi = i; });
    const T = Math.max(1.2, bi * dt + .3);
    return { T, cut: bi * dt, z: mkZone(.335 / T) };
  }
  function planEN(b) {
    const o = cp(b), dt = .1, hs = []; o.heat = b.heat;
    for (let t = 0; t <= C.EN_MAX + 1e-6; t += dt) {
      const pr = predict(o, 90, .2); hs.push(pr.heat);
      o.burn = true; rotStep(o, steerCmd(o, entryAxis(o)), dt); phys(o, dt, true); heatStep(o, dt);
    }
    // dilimler: ısının güvenle düştüğü andan halkanın sonuna kadar
    let i0 = hs.findIndex(h => h < .55); if (i0 < 0) i0 = hs.length - 1;
    const cut = i0 * dt + .15, T = Math.max(1.2, cut + .4);
    return { T, cut, z: mkZone(.4 / T) };
  }
  function idealIgn(b) {   // iniş yanışını başlatmak için ideal irtifa (sürtünme payıyla)
    const vs = Math.max(0, -b.v.y);
    return vs * vs / (2 * C.LB_DEC) + 8;
  }
  function ringHit(s, kind, q) {
    const b = s.bst;
    s.combo = GOODQ(q) ? Math.min(C.COMBO_MAX, s.combo + 1) : 0;
    const mult = 1 + C.COMBO_K * Math.max(0, s.combo - 1), coin = Math.round(C.COIN[q] * mult);
    s.coins += coin; b.hits[kind] = q;
    // her halka hedefi kademesine göre kaydırır; üçü de mükemmelse hedef tam merkezde kalır
    b.off += C.MISS[q] / 3; b.aim = { x: C.PAD.x + Math.cos(b.dir) * b.off, z: C.PAD.z + Math.sin(b.dir) * b.off };
    s.ev.push({ t: 'hit', q, coin, combo: s.combo, ring: kind, miss: C.MISS[q] / 3 });
  }

  // kaçırılan halka: hangi halka olursa olsun itici patlar
  function missRing(s, kind) { ringHit(s, kind, 'late'); fail(s, 'kacti'); }

  // motor kesme halkası (geri dönüş ve giriş): motor kesildiyse true döner
  function cutRing(s, kind, next, tap, inp, dt) {
    const b = s.bst, r = b.ring;
    if (!r) { b.hold -= dt; if (b.hold > 0 && b.fuel > 0) return false; b.ph = next; return true; }   // erken dokunuşta yanışı pilot tamamlar
    r.t += dt; r.bar = Math.min(1, r.t / r.T);
    if (tap) {
      inp.tap = false; const q = grade(r.bar, r.z); ringHit(s, kind, q); b.ring = null; b.hold = r.cut - r.t; if (b.hold > 0) return false;
    } else if (r.t >= r.T + C.GRACE) { missRing(s, kind); return true; }
    else return false;
    b.ph = next; return true;
  }

  function bstStep(s, dtIn, inp) {
    const b = s.bst;
    if (!b.on || b.done) return;
    const dt = ascBusy(s) ? dtIn * C.SLOW : dtIn;
    b.t += dt;
    let axis = null, burn = false;
    const tap = inp.tap && !ascBusy(s);
    switch (b.ph) {
      case 'flip': {                              // takla: geri dönüş yönüne dön
        axis = bbAxis(b);
        const al = dot(b.b, axis), w = len(b.om);
        b.wait += dt;
        if (!ascBusy(s) && ((al > .97 && w < .12) || b.wait > 9)) {
          b.ph = 'bb'; b.ring = { kind: 'bb', t: 0, bar: 0, ...planBB(b) }; s.ev.push({ t: 'ring', kind: 'bb' });
        }
        break;
      }
      case 'bb': {                                // geri dönüş yanışı: oyuncu doğru anda keser
        axis = bbAxis(b); burn = true;
        if (cutRing(s, 'bb', 'coast2', tap, inp, dt)) burn = false;
        if (b.done) return;
        break;
      }
      case 'coast2': {                            // motor önde, giriş yanışını bekle
        axis = retroAxis(b);
        b.prT = (b.prT || 0) - dt;
        if (b.prT <= 0 && b.v.y < 0) { b.prT = .2; b.pr = predict(b, C.ENTRY_LOOK); }
        if (b.v.y < 0 && ((b.pr && b.pr.heat > C.ENTRY_HEAT) || b.p.y < C.ENTRY_Y)) { b.ph = 'en'; b.ring = { kind: 'en', t: 0, bar: 0, ...planEN(b) }; s.ev.push({ t: 'ring', kind: 'en' }); }
        break;
      }
      case 'en': {                                // giriş yanışı: ısınmayı önleyecek kadar yak, fazlası israf
        b.prT = (b.prT || 0) - dt;
        if (b.prT <= 0) { b.prT = .2; b.pr = predict(b, 80); }
        axis = entryAxis(b, b.pr); burn = true;
        if (cutRing(s, 'en', 'glide', tap, inp, dt)) burn = false;
        if (b.done) return;
        break;
      }
      case 'glide': {                             // ızgara kanatçıklarla süzülme; iniş halkası başlar
        b.prT = (b.prT || 0) - dt;
        if (b.prT <= 0) { b.prT = .25; b.pr = predict(b, 40); }
        axis = glideAxis(b, b.pr);
        const h = idealIgn(b);
        if (b.p.y < Math.max(C.LB_Y0, h * 2.6)) { b.ph = 'lb'; b.ring = { kind: 'lb', y0: b.p.y, bar: 0, z: null }; s.ev.push({ t: 'ring', kind: 'lb' }); }
        break;
      }
      case 'lb': {                                // iniş halkası: ateşleme anı
        b.prT = (b.prT || 0) - dt;
        if (b.prT <= 0) { b.prT = .25; b.pr = predict(b, 40); }
        axis = glideAxis(b, b.pr);
        const r = b.ring, h = idealIgn(b);
        // halka, motorun iticiyi güvenle durdurabildiği son irtifada biter; dokunulmazsa itici patlar
        const f = k => clamp((r.y0 - k * h) / Math.max(1, r.y0 - C.LB_Z[3] * h), 0, 1);
        r.bar = f(b.p.y / h); r.z = { a: f(C.LB_Z[0]), m: f(C.LB_Z[1]), pa: f(C.LB_Z[2]) };
        if (tap) {
          inp.tap = false; ringHit(s, 'lb', grade(r.bar, r.z)); b.ph = 'burn'; b.ring = null; b.lbFull = true;
        } else if (b.p.y < C.LB_Z[3] * h + C.GRACE * b.v.y) return missRing(s, 'lb');
        break;
      }
      case 'burn': {                              // iniş yanışı: önce tam itiş, sonra yavaş iniş tutulur
        const vs = -b.v.y, vt = Math.max(C.HOLD_VS, Math.sqrt(2 * C.LB_DEC * Math.max(0, b.p.y - 2)));
        if (b.lbFull && vs <= vt) b.lbFull = false;
        const g = landGuide(b, b.lbFull); axis = g.axis; burn = g.thr;
        break;
      }
    }
    // klavye ile küçük el müdahalesi (isteğe bağlı): pilotun komutuna eklenir
    let cmd = axis ? steerCmd(b, axis) : null;
    if (inp.tilt && (inp.tilt.x || inp.tilt.z)) cmd = { x: clamp((cmd ? cmd.x : 0) + inp.tilt.x, -1, 1), z: clamp((cmd ? cmd.z : 0) + inp.tilt.z, -1, 1) };
    const thr = b.fuel > 0 ? (burn === true ? 1 : +burn || 0) : 0;
    b.thr = thr; b.burn = thr > 0;
    rotStep(b, cmd, dt);
    if (thr) b.fuel = Math.max(0, b.fuel - dt * thr);
    phys(b, dt, thr);
    heatStep(b, dt); b.maxHeat = Math.max(b.maxHeat, b.heat);
    b.legs = b.p.y < 120;
    if (b.heat >= 1) return fail(s, 'yandi');
    if (b.p.y <= 0) land(s);
  }
  function fail(s, res) {
    const b = s.bst;
    b.done = true; b.burn = false; b.result = res; b.pts = 0; b.bonus = 0; b.fpts = 0; b.touch = null; b.v = V3(); b.ring = null; b.ph = 'end';
    s.ev.push({ t: 'land', r: res });
  }
  function land(s) {
    const b = s.bst;
    b.p.y = 0; b.done = true; b.burn = false; b.ring = null; b.ph = 'end';
    const vs = -b.v.y, hs = Math.hypot(b.v.x, b.v.z), tilt = Math.acos(Math.min(1, b.b.y)) * 180 / Math.PI;
    const r = Math.hypot(b.p.x - C.PAD.x, b.p.z - C.PAD.z);
    b.touch = { vs, hs, tilt, r };
    let res;
    if (vs > C.VS[2]) res = 'kirildi';
    else if (tilt > C.TIP || hs > C.HS) res = 'devrildi';
    else if (r > C.PAD.r) res = 'disari';
    else if (vs > C.VS[1]) res = 'sert';
    else res = r <= C.PAD.r * C.CENTER ? 'kusursuz' : r <= C.PAD.r * C.EDGE ? 'yumusak' : 'kenar';
    b.result = res;
    b.pts = { kusursuz: 1000, yumusak: 750, kenar: 500, sert: 400, disari: 200, kirildi: 0, devrildi: 0 }[res];
    const ok = b.pts > 0;
    b.bonus = ok && r <= C.PAD.r ? Math.round((1 - r / C.PAD.r) * 300) : 0;
    b.fpts = ok ? Math.round(b.fuel * C.FUELPTS) : 0;
    if (ok) { const L = C.LAND_COIN, c = Math.round(r <= C.PAD.r ? L.edge + (L.center - L.edge) * (1 - r / C.PAD.r) : L.out); s.coins += c; s.ev.push({ t: 'landcoin', coin: c }); }
    b.v = V3();
    s.ev.push({ t: 'land', r: res });
  }

  // aktif halka (arayüz için): {kind, bar, z}
  function activeRing(s) {
    if (s.phase !== 'play') return null;
    if (s.asc.mode === 'burn') return { kind: 'asc', bar: s.asc.bar, z: s.asc.z, i: s.asc.i };
    const r = s.bst.on && !s.bst.done && s.bst.ring;
    return r && r.z ? { kind: r.kind, bar: r.bar, z: r.z } : null;
  }

  function step(s, dt, inp = {}) {
    s.ev = [];
    if (s.phase === 'over') return s;
    if (s.phase === 'ready') { if (inp.tap) { inp.tap = false; s.phase = 'play'; s.ev.push({ t: 'go' }); } return s; }
    s.t += dt;
    ascStep(s, dt, inp);
    bstStep(s, dt, inp);
    inp.tap = false;
    const a = s.asc, b = s.bst;
    s.score = Math.round(a.A) + a.hits.reduce((n, q) => n + C.PTS[q], 0) + Object.values(b.hits).reduce((n, q) => n + C.PTS[q], 0) + b.pts + b.bonus + b.fpts;
    if (a.mode === 'boom' && (!b.on || b.done)) { s.phase = 'over'; s.reason = 'boom'; }
    else if (a.mode === 'done' && b.done) { s.phase = 'over'; s.reason = 'end'; }
    return s;
  }
  return { C, zones, grade, create, step, predict, rotStep, phys, rho, authority, cross, activeRing, idealIgn, steerCmd, retroAxis };
})();
if (typeof module !== 'undefined') module.exports = Logic;
