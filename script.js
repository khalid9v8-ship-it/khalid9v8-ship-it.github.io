(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Arabic text (English lives in the HTML) ---------------- */
  var AR = {
    'skip': 'تخطَّ إلى المحتوى',
    'name': 'خالد عواد',
    'nav.projects': 'المشاريع', 'nav.skills': 'المهارات', 'nav.training': 'الشهادات', 'nav.contact': 'التواصل',
    'hero.eyebrow': 'الأمن السيبراني · أمن الشبكات',
    'hero.first': 'خالد', 'hero.last': 'عواد',
    'hero.role': 'طالب علوم الحاسب التطبيقي في جامعة الملك سعود',
    'hero.avail': 'متاح للتدريب التعاوني ستة أشهر من صيف 2027',
    'hero.cta1': 'كيف تعمل مشاريعي', 'hero.cta2': 'تحميل السيرة الذاتية',
    'hero.loc': 'الرياض، السعودية',
    'about.title': 'نبذة',
    'about.lead': 'أبني الشبكات في المعمل، ثم أفتح الحزم في Wireshark لأرى ما يحدث فعلاً على السلك.',
    'about.k1': 'الجامعة', 'about.v1': 'جامعة الملك سعود',
    'about.k2': 'التخصص', 'about.v2': 'بكالوريوس علوم الحاسب التطبيقي',
    'about.k3': 'الدراسة', 'about.v3': '2023 – التخرج المتوقع بداية 2028',
    'about.k4': 'التدريب التعاوني', 'about.v4': 'ستة أشهر من صيف 2027 · مستعد للانتقال لأي مدينة',
    'about.k5': 'الاهتمام', 'about.v5': 'الأمن السيبراني وأمن الشبكات',
    'proj.title': 'المشاريع، وكيف يعمل كل مشروع',
    'p1.course': 'COS370 محاكاة الشبكات · جامعة الملك سعود · خريف 2026',
    'p1.title': 'مشروع Conclusion: شبكة متعددة الخدمات',
    'p1.sum': 'شبكة موجَّهة مبنية في GNS3 وVMware: أربعة راوترات Cisco c7200 تشغّل OSPF في منطقة واحدة، وتسعة أجهزة افتراضية متصلة بأربع شبكات محلية. أربعة منها عملاء Windows 7 وخمسة خوادم لخدمات DNS والويب والبريد وFTP والاتصال الصوتي VoIP.',
    'p1.s1': 'راوترات Cisco', 'p1.s2': 'سويتشات', 'p1.s3': 'أجهزة افتراضية', 'p1.s4': 'خدمات',
    'p1.labTitle': 'اختر عميلاً وخدمة لترى المسار الذي يختاره OSPF',
    'p1.from': 'من', 'p1.to': 'إلى', 'p1.cost': 'مجموع تكلفة الروابط',
    'p1.fine': 'محسوب من تكلفة OSPF المضبوطة على كل رابط (ip ospf cost). المسار الأقل تكلفة هو اللي يُختار.',
    'how': 'كيف بنيته',
    'p1.h1t': 'خطة العناوين', 'p1.h1': 'قسّمت 189.9.0.0/16 إلى شبكات /20: أربع شبكات محلية (N1–N4) وستة روابط بين الراوترات.',
    'p1.h2t': 'التوبولوجي في GNS3', 'p1.h2': 'وضعت أربعة راوترات c7200 وأربعة سويتشات، وربطت كل جهاز VMware عن طريق Cloud في GNS3 على شبكة VMnet خاصة فيه.',
    'p1.h3t': 'التوجيه', 'p1.h3': 'ضبطت الواجهات وOSPF process 1 في area 0 مع تكلفة لكل رابط. وR2 ينشر المسار الافتراضي (default-information originate always).',
    'p1.h4t': 'الخوادم', 'p1.h4': 'منطقة DNS باسم khalid.com فيها سجلات A وMX مع منطقة عكسية، وويب وFTP على IIS، وhMailServer للبريد SMTP/POP3/IMAP، وAsterisk بتحويلات SIP من 6000 إلى 6003.',
    'p1.h5t': 'العملاء', 'p1.h5': 'أربعة عملاء Windows 7 يستخدمون DNS ‎189.9.32.3 والبوابة ‎.1 في شبكتهم، ومعهم Thunderbird وMicroSIP وInternet Explorer وftp.exe.',
    'p1.h6t': 'التوثيق', 'p1.h6': 'كتبت جدول التوجيه المتوقع لكل راوتر وطابقته مع show ip route على R1–R4.',
    'p1.more': 'خطة العناوين والخوادم',
    'p1.t1': 'الشبكات المحلية', 'p1.t2': 'الروابط بين الراوترات', 'p1.t3': 'الخوادم',
    'th.subnet': 'الشبكة', 'th.gw': 'البوابة', 'th.hosts': 'الأجهزة', 'th.link': 'الرابط', 'th.cost': 'تكلفة OSPF',
    'th.role': 'الدور', 'th.sw': 'البرنامج', 'th.if': 'الواجهة', 'th.type': 'النوع', 'th.metric': 'التكلفة',
    'th.field': 'الحقل', 'th.book': 'الكتاب', 'th.cap': 'الالتقاط', 'th.res': 'النتيجة',
    'p1.n1': 'عميل 1، DNS', 'p1.n2': 'عميل 2، ويب', 'p1.n3': 'عميل 3، بريد', 'p1.n4': 'عميل 4، VoIP، FTP',
    'links.repo': 'المشروع على GitHub', 'links.configs': 'إعدادات الراوترات', 'links.report': 'التقرير (PDF)', 'links.pcap': 'ملف الالتقاط',
    'p2.course': 'COS372 محاكاة الشبكات · جامعة الملك سعود · خريف 2026',
    'p2.title': 'إعداد OSPF وتحليل الترويسة',
    'p2.sum': 'أربعة راوترات Cisco في GNS3 تشغّل OSPF في area 0. التقطت حركة OSPF على رابط R1–R2 في Wireshark، وحللت رسائل Hello وLink State Update حقلاً حقلاً، وطابقت القيم مع مخرجات الراوترات نفسها.',
    'p2.s1': 'أنواع رسائل OSPF ظهرت', 'p2.s2': 'بايت الترويسة المشتركة', 'p2.s3': 'روابط في LSA الخاص بـ R1', 'p2.s4': 'ث Hello / Dead',
    'p2.bdr': 'BDR', 'p2.dr': 'DR',
    'p2.tab1': 'الإطار 52 · LS Update', 'p2.tab2': 'الإطاران 85 / 88 · Hello',
    'p2.alld': '(AllDRouters)',
    'p2.hint': 'اضغط على أي حقل من الترويسة المشتركة لـ OSPF (24 بايت)',
    'p2.lsaH': 'ترويسة LSA وRouter-LSA',
    'p2.k1': 'نوع LSA', 'p2.k2': 'Link State ID / الراوتر المُعلِن', 'p2.k3': 'الرقم التسلسلي', 'p2.k4': 'Checksum / الطول',
    'p2.linksCap': 'الروابط الأربعة داخل LSA',
    'p2.transit': '2 · Transit', 'p2.stub': '3 · Stub',
    'p2.calc': 'التحقق من طول LSA: ترويسة 20 بايت، و4 بايت للأعلام وعدد الروابط، و12 بايت لكل رابط من الروابط الأربعة.',
    'p2.f85': 'الإطار 85 (R1)', 'p2.f88': 'الإطار 88 (R2)',
    'p2.r1': 'المصدر ← الوجهة', 'p2.r3': 'قناع الشبكة', 'p2.r4': 'فترة Hello / Dead', 'p2.r5': 'الخيارات / الأولوية', 'p2.r7': 'الجار',
    'p2.h1t': 'شبكة OSPF', 'p2.h1': 'أربعة راوترات في GNS3، وOSPF process 1 في area 0، وشبكات /20 وتكلفة مضبوطة على كل واجهة.',
    'p2.h2t': 'الالتقاط', 'p2.h2': 'شغّلت Wireshark على رابط R1–R2 ‏(189.9.80.0/20) وقت ما كانت الراوترات تبني العلاقة بينها.',
    'p2.h3t': 'أنواع الرسائل', 'p2.h3': 'ظهرت الأنواع الخمسة بالترتيب: Hello وDatabase Description وLS Request وLS Update وLS Acknowledge.',
    'p2.h4t': 'التحليل', 'p2.h4': 'فكّكت الإطار 52 إلى الترويسة المشتركة وترويسة LSA والروابط الأربعة، وقارنت بين إطاري Hello رقم 85 و88.',
    'p2.h5t': 'التحقق على الراوترات', 'p2.h5': 'طابقت الالتقاط مع show ip ospf database router وshow ip ospf neighbor وshow ip ospf interface: نفس الرقم التسلسلي والـ checksum والروابط والتكاليف، وR2 هو DR وR1 هو BDR.',
    'p2.h6t': 'النظري مقابل الالتقاط', 'p2.h6': 'قارنت صيغ الترويسات في الكتاب (Forouzan، الفصل 11) باللي ظهر فعلاً على السلك.',
    'p2.more': 'النظري مقابل الالتقاط',
    'p2.c1': 'حجم الترويسة المشتركة', 'r.same': 'متطابق',
    'p2.c2': 'حقل المصادقة', 'p2.c2b': 'مرسوم 32 بت في الشريحة', 'p2.c2c': '8 بايت أصفار، auth type 0', 'p2.c2r': 'مختلف (رسم الشريحة)',
    'p2.c3': 'نوع الرابط', 'p2.c3b': 'Point-to-point في المثال', 'p2.c3c': '3 × Transit + 1 × Stub', 'p2.c3r': 'مختلف (Ethernet وليس serial)',
    'p2.c4': 'Link ID (transit)', 'p2.c4b': 'عنوان الـ DR', 'p2.c4c': 'عناوين واجهات الـ DR',
    'p2.c5': 'التكلفة (Metric)', 'p2.c5b': 'تكلفة الرابط', 'p2.c5c': '2، 2، 1، 1 = ip ospf cost المضبوطة', 'p2.c5r': 'نفس الفكرة',
    'skills.title': 'المهارات', 'skills.sub': 'كلها بمستوى متوسط',
    'skills.g1': 'الشبكات', 'skills.g2': 'الأنظمة والخدمات', 'skills.g3': 'الأمن والبرمجة',
    'tr.title': 'الشهادات والدورات',
    'tr.d1': 'نوفمبر 2024', 'tr.t1': 'شهادة Google الاحترافية في الأمن السيبراني',
    'tr.p1': 'ثمانية مقررات، منها الشبكات وأمن الشبكات، وLinux وSQL، والكشف والاستجابة، وأتمتة مهام الأمن باستخدام Python.',
    'tr.verify': 'التحقق من الشهادة ↗',
    'tr.d2': 'مارس 2026', 'tr.t2': 'المسار المتقدم في CTF · شهادة حضور',
    'tr.p2': 'الهندسة العكسية، والتحليل الجنائي الرقمي، وOSINT، وأمن الويب، وتحديات Capture The Flag.',
    'tr.d3': '6 أشهر', 'tr.t3': 'دورة اللغة الإنجليزية',
    'mini.lang': 'اللغات', 'mini.langV': 'العربية (اللغة الأم) · الإنجليزية (جيد جداً)',
    'mini.act': 'الأنشطة', 'mini.actV': 'عضو في نادي التقنيات الناشئة',
    'ct.title': 'التواصل',
    'ct.lead': 'متاح للتدريب التعاوني ستة أشهر في الأمن السيبراني أو أمن الشبكات من صيف 2027.',
    'ct.copy': 'نسخ الإيميل',
    'foot.top': 'للأعلى ↑'
  };
  var UI = {
    en: { client: 'Client', copied: 'Copied ✓', copy: 'Copy email', langBtn: 'العربية', title: 'Khalid Awad · Cybersecurity & Network Security',
          sameLan: 'Same LAN: the traffic goes through the switch and never reaches a router.',
          direct: function (a, b, d, via, v) { return 'The direct ' + a + '–' + b + ' link costs ' + d + ', so OSPF goes through ' + via + ' (' + v + ').'; },
          svc: { DNS: 'DNS', Web: 'Web', Mail: 'Mail', FTP: 'FTP', VoIP: 'VoIP' } },
    ar: { client: 'عميل', copied: 'تم النسخ ✓', copy: 'نسخ الإيميل', langBtn: 'English', title: 'خالد عواد · الأمن السيبراني وأمن الشبكات',
          sameLan: 'نفس الشبكة المحلية: الحركة تمر عبر السويتش وما توصل لأي راوتر.',
          direct: function (a, b, d, via, v) { return 'الرابط المباشر <bdi>' + a + '–' + b + '</bdi> تكلفته ' + d + '، فيختار OSPF المرور عبر <bdi>' + via + '</bdi> <bdi dir="ltr">(' + v + ')</bdi>.'; },
          svc: { DNS: 'DNS', Web: 'ويب', Mail: 'بريد', FTP: 'FTP', VoIP: 'VoIP' } }
  };

  var nodes = document.querySelectorAll('[data-i18n]');
  var EN = [];
  nodes.forEach(function (el, i) { EN[i] = el.innerHTML; });
  var lang = localStorage.getItem('lang') || ((navigator.language || '').indexOf('ar') === 0 ? 'ar' : 'en');

  function applyLang(l) {
    lang = l;
    root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
    nodes.forEach(function (el, i) {
      var k = el.getAttribute('data-i18n');
      el.innerHTML = (l === 'ar' && AR[k]) ? AR[k] : EN[i];
    });
    document.getElementById('langBtn').textContent = UI[l].langBtn;
    document.title = UI[l].title;
    document.querySelectorAll('#fromSeg button').forEach(function (b, i) { b.textContent = UI[l].client + ' ' + (i + 1); });
    document.querySelectorAll('#toSeg button').forEach(function (b) { b.textContent = UI[l].svc[b.dataset.to]; });
    localStorage.setItem('lang', l);
    drawTopo(); updatePath(true); showField(selField);
  }

  /* ---------------- theme ---------------- */
  document.getElementById('themeBtn').addEventListener('click', function () {
    var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', t); localStorage.setItem('theme', t);
    document.querySelector('meta[name="theme-color"]').setAttribute('content', t === 'dark' ? '#0e1311' : '#f5f3ee');
  });
  document.getElementById('langBtn').addEventListener('click', function () { applyLang(lang === 'ar' ? 'en' : 'ar'); });

  /* ---------------- sticky bar + active nav ---------------- */
  var bar = document.querySelector('.bar');
  addEventListener('scroll', function () { bar.classList.toggle('scrolled', scrollY > 8); }, { passive: true });
  var navLinks = document.querySelectorAll('.nav a');
  if ('IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['projects', 'skills', 'training', 'contact'].forEach(function (id) { secObs.observe(document.getElementById(id)); });

    var revObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (el, i) {
      el.style.transitionDelay = (el.closest('.hero') ? (0.35 + i * 0.08) : 0) + 's';
      revObs.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------------- terminal ---------------- */
  var termLines = [
    ['R1# ', 'show ip ospf neighbor'],
    ['', '! R2 189.9.144.1 is DR on Fa0/1, R1 is BDR', 'c'],
    ['R1# ', 'show ip ospf interface FastEthernet0/1'],
    ['', '! Hello 10 s, Dead 40 s', 'c'],
    ['R1# ', 'show ip ospf database router 189.9.112.1'],
    ['', '! seq 0x80000004, checksum 0x12AE, length 72, 4 links', 'c']
  ];
  var term = document.getElementById('termOut');
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function renderTerm(upto, partial) {
    var html = '';
    for (var i = 0; i < upto; i++) html += lineHtml(termLines[i], termLines[i][1]) + '\n';
    if (partial != null) html += lineHtml(termLines[upto], partial);
    term.innerHTML = html + '<span class="caret"></span>';
  }
  function lineHtml(l, text) { return (l[0] ? '<span class="k">' + l[0] + '</span>' : '') + (l[2] ? '<span class="c">' + esc(text) + '</span>' : esc(text)); }
  if (reduce) { renderTerm(termLines.length); }
  else {
    var li = 0, ci = 0;
    (function tick() {
      if (li >= termLines.length) { renderTerm(li); return; }
      var l = termLines[li];
      if (l[2]) { renderTerm(li, l[1]); li++; ci = 0; setTimeout(tick, 450); return; }
      ci++; renderTerm(li, l[1].slice(0, ci));
      if (ci >= l[1].length) { li++; ci = 0; setTimeout(tick, 320); } else setTimeout(tick, 34 + Math.random() * 40);
    })();
  }

  /* ---------------- Conclusion topology + path finder ---------------- */
  var SVGNS = 'http://www.w3.org/2000/svg';
  var R = { R1: [240, 160, '189.9.112.1'], R2: [480, 160, '189.9.144.1'], R3: [240, 360, '189.9.160.1'], R4: [480, 360, '189.9.160.2'] };
  var LINKS = [['R1', 'R2', 1, .5], ['R1', 'R3', 2, .5], ['R1', 'R4', 2, .3], ['R2', 'R3', 5, .3], ['R2', 'R4', 7, .5], ['R3', 'R4', 3, .5]];
  var LAN = {
    R1: { n: 'N1', net: '189.9.32.0/20', x: 18, y: 40, hosts: ['client', 'DNS'] },
    R2: { n: 'N2', net: '189.9.64.0/20', x: 562, y: 40, hosts: ['client', 'Web'] },
    R3: { n: 'N3', net: '189.9.16.0/20', x: 18, y: 380, hosts: ['client', 'Mail'] },
    R4: { n: 'N4', net: '189.9.48.0/20', x: 562, y: 366, hosts: ['client', 'VoIP', 'FTP'] }
  };
  var SVC = { DNS: 'R1', Web: 'R2', Mail: 'R3', FTP: 'R4', VoIP: 'R4' };
  var state = { from: 'R1', to: 'Web' };
  var topo = document.getElementById('topo');

  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  var smallMq = matchMedia('(max-width: 560px)');
  function rowH() { return smallMq.matches ? 32 : 19; }
  function lanBox(r) {
    var L = LAN[r], s = smallMq.matches, h = (s ? 50 : 40) + L.hosts.length * rowH();
    var y = L.y < 200 ? (s ? 6 : L.y) : 520 - h - (s ? 6 : 520 - L.y - 40 - L.hosts.length * 19);
    return { x: s ? (L.x < 300 ? 4 : 546) : L.x, y: y, w: s ? 170 : 140, h: h };
  }
  smallMq.addEventListener && smallMq.addEventListener('change', function () { drawTopo(); updatePath(); });
  function lanAnchor(r) { var b = lanBox(r); return [b.x + b.w / 2, b.y + b.h / 2]; }

  function drawTopo() {
    ['lanLinks', 'links', 'lans', 'routers'].forEach(function (id) { document.getElementById(id).innerHTML = ''; });
    var gl = document.getElementById('links'), gll = document.getElementById('lanLinks'), gn = document.getElementById('lans'), gr = document.getElementById('routers');
    LINKS.forEach(function (l) {
      var a = R[l[0]], b = R[l[1]], g = el('g', { 'class': 'lk-g', 'data-k': l[0] + l[1] }, gl);
      el('line', { 'class': 'lk', x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, g);
      var t = l[3], cx = a[0] + (b[0] - a[0]) * t, cy = a[1] + (b[1] - a[1]) * t;
      el('rect', { 'class': 'cost-bg', x: cx - 14, y: cy - 12, width: 28, height: 24, rx: 7 }, g);
      el('text', { 'class': 'cost-t', x: cx, y: cy + 4.5, 'text-anchor': 'middle' }, g, l[2]);
    });
    Object.keys(LAN).forEach(function (r) {
      var L = LAN[r], b = lanBox(r), an = lanAnchor(r);
      el('line', { 'class': 'lan-lk', 'data-r': r, x1: an[0], y1: an[1], x2: R[r][0], y2: R[r][1] }, gll);
      var g = el('g', { 'class': 'lan', 'data-r': r }, gn);
      el('rect', { x: b.x, y: b.y, width: b.w, height: b.h, rx: 12 }, g);
      var s = smallMq.matches;
      el('text', { 'class': 'ln', x: b.x + 12, y: b.y + (s ? 30 : 20) }, g, L.n);
      el('text', { 'class': 'net', x: b.x + 40, y: b.y + 20 }, g, L.net);
      L.hosts.forEach(function (h, i) {
        var label = h === 'client' ? UI[lang].client + ' ' + r.slice(1) : UI[lang].svc[h];
        el('text', { 'class': 'host', 'data-h': h, x: b.x + 12, y: b.y + (s ? 62 : 40) + i * rowH() }, g, '• ' + label);
      });
    });
    Object.keys(R).forEach(function (r) {
      var p = R[r], g = el('g', { 'class': 'rtr', 'data-r': r }, gr);
      el('circle', { cx: p[0], cy: p[1], r: 30 }, g);
      el('text', { 'class': 'rn', x: p[0], y: p[1] + 5.5, 'text-anchor': 'middle' }, g, r);
      el('text', { 'class': 'rid', x: p[0], y: p[1] + (p[1] < 260 ? -40 : 50), 'text-anchor': 'middle' }, g, p[2]);
    });
  }

  function cost(a, b) { for (var i = 0; i < LINKS.length; i++) { var l = LINKS[i]; if ((l[0] === a && l[1] === b) || (l[0] === b && l[1] === a)) return l[2]; } return null; }
  function dijkstra(s, t) {
    var d = {}, prev = {}, Q = Object.keys(R);
    Q.forEach(function (n) { d[n] = Infinity; }); d[s] = 0;
    while (Q.length) {
      Q.sort(function (x, y) { return d[x] - d[y]; });
      var u = Q.shift();
      Q.forEach(function (v) { var c = cost(u, v); if (c != null && d[u] + c < d[v]) { d[v] = d[u] + c; prev[v] = u; } });
    }
    var path = [t]; while (path[0] !== s) path.unshift(prev[path[0]]);
    return { path: path, cost: d[t] };
  }

  var anim = null;
  function updatePath(noRestart) {
    var s = state.from, t = SVC[state.to], res = dijkstra(s, t), u = UI[lang];
    var label = [u.client + ' ' + s.slice(1)].concat(s === t ? [] : res.path, [u.svc[state.to]]);
    document.getElementById('pathText').innerHTML = label.map(function (x) { return '<bdi>' + x + '</bdi>'; }).join(lang === 'ar' ? '  ←  ' : '  →  ');
    document.getElementById('pathCost').textContent = res.cost;
    var note = '';
    if (s === t) note = u.sameLan;
    else if (res.path.length > 2 && cost(s, t) != null) {
      var parts = []; for (var i = 1; i < res.path.length; i++) parts.push(cost(res.path[i - 1], res.path[i]));
      note = u.direct(s, t, cost(s, t), res.path.slice(1, -1).join(' → '), parts.join(' + ') + ' = ' + res.cost);
    }
    document.getElementById('pathNote').innerHTML = note;

    topo.querySelectorAll('.lk-g').forEach(function (g) { g.classList.remove('on'); g.querySelector('.lk').classList.remove('on'); });
    topo.querySelectorAll('.rtr').forEach(function (g) { g.classList.toggle('on', s !== t && res.path.indexOf(g.dataset.r) > -1); });
    topo.querySelectorAll('.lan').forEach(function (g) { g.classList.toggle('src', g.dataset.r === s); g.classList.toggle('dst', g.dataset.r === t); });
    topo.querySelectorAll('.lan-lk').forEach(function (l) { l.classList.toggle('on', s !== t && (l.dataset.r === s || l.dataset.r === t)); });
    topo.querySelectorAll('.host').forEach(function (h) {
      var r = h.parentNode.dataset.r;
      h.classList.toggle('hl', (h.dataset.h === 'client' && r === s) || (h.dataset.h === state.to && r === t));
    });
    for (var i = 1; i < res.path.length; i++) {
      var a = res.path[i - 1], b = res.path[i];
      var g = topo.querySelector('[data-k="' + a + b + '"]') || topo.querySelector('[data-k="' + b + a + '"]');
      if (g) { g.classList.add('on'); g.querySelector('.lk').classList.add('on'); }
    }
    var pts = [lanAnchor(s)];
    if (s !== t) res.path.forEach(function (r) { pts.push([R[r][0], R[r][1]]); });
    pts.push(lanAnchor(t));
    startPacket(pts);
  }

  function startPacket(pts) {
    var pk = document.getElementById('packet');
    if (anim) cancelAnimationFrame(anim);
    if (reduce) { pk.setAttribute('cx', -20); return; }
    var seg = [], total = 0;
    for (var i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); total += d; }
    var speed = 0.22, pause = 700, t0 = null;
    function frame(ts) {
      if (t0 == null) t0 = ts;
      var el = ts - t0, travel = total / speed;
      if (el > travel + pause) { t0 = ts; el = 0; }
      var dist = Math.min(el * speed, total), acc = 0, k = 0;
      while (k < seg.length - 1 && acc + seg[k] < dist) { acc += seg[k]; k++; }
      var f = seg[k] ? (dist - acc) / seg[k] : 0;
      pk.setAttribute('cx', pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f);
      pk.setAttribute('cy', pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f);
      pk.style.opacity = el > travel ? 0 : 1;
      anim = requestAnimationFrame(frame);
    }
    anim = requestAnimationFrame(frame);
  }

  function segBind(id, attr, key) {
    document.getElementById(id).addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      this.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      state[key] = b.dataset[attr]; updatePath();
    });
  }
  segBind('fromSeg', 'from', 'from');
  segBind('toSeg', 'to', 'to');

  /* ---------------- OSPF header ---------------- */
  var FIELDS = [
    { n: 'Version', v: '2', s: 1, en: 'OSPF version 2 (IPv4).', ar: 'الإصدار 2 من OSPF (لـ IPv4).' },
    { n: 'Type', v: '4', s: 1, en: 'Type 4 = Link State Update.', ar: 'النوع 4 = Link State Update.' },
    { n: 'Length', v: '100', s: 2, en: 'OSPF packet length in bytes: 100.', ar: 'طول رسالة OSPF بالبايت: 100.' },
    { n: 'Router ID', v: '189.9.112.1', s: 4, en: 'The sender is R1.', ar: 'المرسل هو R1.' },
    { n: 'Area ID', v: '0.0.0.0', s: 4, en: 'Backbone area 0.', ar: 'المنطقة الرئيسية area 0.' },
    { n: 'Checksum', v: '0x3d1e', s: 2, en: 'Checksum of the OSPF packet.', ar: 'Checksum لرسالة OSPF.' },
    { n: 'AuType', v: '0', s: 2, en: 'Authentication type 0 = Null (no authentication).', ar: 'نوع المصادقة 0 = Null (بدون مصادقة).' },
    { n: 'Authentication', v: '00 00 00 00 00 00 00 00', s: 4, rows: 2, en: '8 bytes, all zeros, because no authentication is used.', ar: '8 بايت كلها أصفار، لأن ما فيه مصادقة.' }
  ];
  var selField = 0;
  var bytesBox = document.getElementById('hdrBytes');
  FIELDS.forEach(function (f, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'byte-f span' + f.s + (i === 0 ? ' sel' : '');
    if (f.rows) b.style.gridRow = 'span ' + f.rows;
    b.innerHTML = '<small>' + f.n + '</small><b>' + f.v + '</b>';
    b.addEventListener('click', function () { selField = i; showField(i); });
    bytesBox.appendChild(b);
  });
  function showField(i) {
    var f = FIELDS[i], bytes = f.n === 'Authentication' ? 8 : f.s;
    bytesBox.querySelectorAll('.byte-f').forEach(function (b, j) { b.classList.toggle('sel', j === i); });
    var unit = lang === 'ar' ? ' بايت' : (bytes === 1 ? ' byte' : ' bytes');
    document.getElementById('fieldInfo').innerHTML = '<bdi><b>' + f.n + '</b></bdi> · <bdi>' + bytes + unit + '</bdi><br>' + (lang === 'ar' ? f.ar : f.en);
  }

  var wire = document.querySelector('.wire');
  wire.classList.add('mode-lsu');
  document.getElementById('frameSeg').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    this.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
    var m = b.dataset.frame;
    document.getElementById('panel-lsu').hidden = m !== 'lsu';
    document.getElementById('panel-hello').hidden = m !== 'hello';
    wire.classList.toggle('mode-lsu', m === 'lsu'); wire.classList.toggle('mode-hello', m === 'hello');
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { wire.classList.toggle('run', e.isIntersecting); }); }).observe(wire);
  } else wire.classList.add('run');

  /* ---------------- copy email ---------------- */
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click', function () {
    var done = function () { copyBtn.textContent = UI[lang].copied; setTimeout(function () { copyBtn.textContent = UI[lang].copy; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText('khalid9v8@gmail.com').then(done, done); else done();
  });

  applyLang(lang);
})();
