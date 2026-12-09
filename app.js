(() => {
  'use strict';
  const KEY = 'madar_workspace_v1';
  const STATUSES = ['جديد', 'تم التواصل', 'مهتم', 'عرض سعر', 'تفاوض', 'عميل حالي', 'غير مهتم'];
  const SECTORS = ['عيادات ومراكز طبية', 'تعليم ومدارس', 'عقارات', 'مطاعم وكافيهات', 'تجزئة وسوبرماركت', 'فنادق وسياحة', 'سياحة وسفر', 'لوجستيات وشحن', 'محاسبة وخدمات مهنية', 'أخرى'];
  const OFFER_STATUSES = ['مسودة', 'مرسل', 'تفاوض', 'مقفول', 'مرفوض'];
  const PLACEHOLDERS = ['{الاسم}', '{المرسل}', '{الشركة}', '{الفرصة}', '{القطاع}', '{المنطقة}'];
  const DEFAULT_CONFIG = {
    company: { name: 'BUILDORA', tagline: 'Software & Programming', phone: '', email: '', address: 'مصر' },
    quote: { validityDays: 14, terms: 'الأسعار بالجنيه المصري.\n٥٠٪ مقدم عند بدء التنفيذ و٥٠٪ عند التسليم.\nالعرض لا يشمل محتوى الصور والنصوص إلا إذا ذُكر في البنود.' },
    packages: [
      { id: 'site', name: 'موقع تعريفي', desc: 'موقع احترافي متجاوب لحد ٥ صفحات مع زر واتساب وخريطة جوجل', price: 8000 },
      { id: 'store', name: 'متجر إلكتروني', desc: 'متجر أونلاين بالمنتجات والسلة والطلبات ولوحة تحكم', price: 18000 },
      { id: 'menu', name: 'منيو QR وطلبات أونلاين', desc: 'منيو رقمي بكود QR واستقبال الطلبات على واتساب', price: 5000 },
      { id: 'pos', name: 'سيستم كاشير ومخزون', desc: 'نقطة بيع وفواتير ومخزون وتقارير مبيعات يومية', price: 15000 },
      { id: 'booking', name: 'سيستم حجز مواعيد', desc: 'حجز أونلاين وتذكير على واتساب ولوحة لإدارة المواعيد', price: 12000 },
      { id: 'custom', name: 'سيستم إدارة مخصص', desc: 'نظام حسب طريقة شغل النشاط مع صلاحيات للموظفين', price: 25000 },
      { id: 'hosting', name: 'دومين واستضافة لمدة سنة', desc: 'دومين واستضافة وشهادة SSL', price: 2500 },
      { id: 'support', name: 'دعم فني شهري', desc: 'صيانة وتحديثات ودعم فني لمدة شهر', price: 1500 }
    ],
    templates: [
      { id: 'default', title: 'تعريف عام', match: '', body: 'أهلًا {الاسم} 👋\nمعاك {المرسل} من {الشركة} لتطوير المواقع والبرامج.\nشايفين إن {الاسم} ممكن يستفيد من: {الفرصة}.\nبنعمل ده بسعر مناسب وتسليم سريع. تحب أبعتلك أمثلة من شغلنا؟' },
      { id: 'food', title: 'مطاعم وكافيهات', match: 'مطاعم,كافيه,عصائر,حلويات,مخابز', body: 'أهلًا {الاسم} 👋\nمعاك {المرسل} من {الشركة}.\nبنعمل للمطاعم والكافيهات منيو QR وموقع لاستقبال الطلبات على واتساب مباشرة، وسيستم كاشير يحسب المبيعات اليومية.\nده بيزوّد الطلبات ويقلل الغلط في الأوردرات. تحب أبعتلك نموذج شغال؟' },
      { id: 'health', title: 'عيادات وعلاج طبيعي', match: 'عيادات,علاج طبيعي,بيطري', body: 'أهلًا {الاسم} 👋\nمعاك {المرسل} من {الشركة}.\nبنعمل موقع للعيادة مع حجز مواعيد أونلاين وتذكير تلقائي للمرضى على واتساب، وملف لكل مريض.\nكده المواعيد بتتنظم والغياب بيقل. يناسبك أبعتلك التفاصيل؟' },
      { id: 'beauty', title: 'تجميل وجيم', match: 'صالونات,تجميل,جيم', body: 'أهلًا {الاسم} 👋\nمعاك {المرسل} من {الشركة}.\nبنعمل سيستم حجز أونلاين وصفحة بالخدمات والأسعار، ومتابعة للاشتراكات والباقات.\nالعميلة تحجز بنفسها من الموبايل في أي وقت. تحب تشوف نموذج؟' },
      { id: 'retail', title: 'براندات ومحلات وصيدليات', match: 'براندات,ملابس,ماركت,أثاث,نظارات,ورد,صيدليات', body: 'أهلًا {الاسم} 👋\nمعاك {المرسل} من {الشركة}.\nبنعمل متاجر إلكترونية وطلبات أونلاين: كتالوج منتجات وسلة وطلبات وتوصيل، وسيستم مخزون وكاشير.\nكده تبيع أونلاين لكل مصر من غير ما تعتمد على الصفحة بس. أبعتلك أمثلة؟' },
      { id: 'services', title: 'خدمات وتعليم', match: 'حضانات,تدريب,قيادة,تصوير,مغاسل,سيارات', body: 'أهلًا {الاسم} 👋\nمعاك {المرسل} من {الشركة}.\nبنعمل موقع وسيستم حجز وتسجيل أونلاين، ومتابعة للعملاء والمدفوعات في مكان واحد.\nفي حالتكم ممكن يفيد في: {الفرصة}. يناسبك أبعتلك التفاصيل؟' },
      { id: 'followup', title: 'متابعة بعد أول رسالة', match: '', body: 'أهلًا {الاسم}، {المرسل} من {الشركة} تاني 🙏\nحبيت أتابع مع حضرتك بخصوص رسالتي اللي فاتت. لو مناسب نعمل مكالمة ١٠ دقايق أوضح فيها الفكرة والأسعار.' }
    ]
  };
  const ROUTES = { overview: 'نظرة عامة', leads: 'العملاء والفرص', pipeline: 'لوحة الصفقات', followups: 'المتابعات', team: 'فريق السيلز', offers: 'العروض والصفقات', projects: 'المشاريع', reports: 'التقارير', settings: 'الإعدادات' };
  const DEFAULT_TEAM = [
    { id: 'owner', name: 'محمد', email: 'mohamed@madar.demo', role: 'المدير', initials: 'م', color: '#4ccfc1', password: '123456' },
    { id: 'sara', name: 'سارة', email: 'sara@madar.demo', role: 'سيلز', initials: 'س', color: '#a78bfa', password: '123456' },
    { id: 'nour', name: 'نور', email: 'nour@madar.demo', role: 'سيلز', initials: 'ن', color: '#64a7ff', password: '123456' },
    { id: 'mariam', name: 'مريم', email: 'mariam@madar.demo', role: 'سيلز', initials: 'م', color: '#f1a978', password: '123456' }
  ];
  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const enc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const fmt = n => new Intl.NumberFormat('ar-EG').format(Number(n || 0));
  const money = n => `${fmt(n)} ج.م`;
  const dayLabel = date => date ? new Date(`${date}T12:00:00`).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }) : '—';
  const defaultState = () => ({ leads: (window.INITIAL_LEADS || []).map(x => ({ ...x, status: 'جديد', owner: '' })), team: DEFAULT_TEAM, activities: [], offers: [], projects: [], target: 250000, banner: true, createdAt: today() });
  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || defaultState(); } catch { state = defaultState(); }
  if (!Array.isArray(state.leads)) state.leads = defaultState().leads;
  if (!Array.isArray(state.team) || !state.team.length) state.team = DEFAULT_TEAM;
  state.team = state.team.map(member => ({ ...member, password: member.password || '123456' }));
  state.activities ||= []; state.offers ||= []; state.projects ||= []; state.target ||= 250000;
  if (!state.config || typeof state.config !== 'object') state.config = {};
  let pipelineLimit = 30; let pipelineQuery = ''; let pipelineOwner = ''; let pipelineSector = ''; let reportRange = '30';
  let currentUser = null; let currentRoute = 'overview'; let leadFilter = ''; let apiMode = false; let setupRequired = false; let registerMode = false;
  let deferredInstallPrompt = null;
  const shell = $('#appShell'), login = $('#loginScreen'), content = $('#content'), modalRoot = $('#modalRoot');

  function setupInstallPrompt() {
    const card = $('#installPrompt');
    const message = $('#installPromptText');
    const installButton = card?.querySelector('[data-action="install-app"]');
    if (!card) return;
    const standalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    const hideCard = () => card.classList.add('hidden');
    const showCard = () => {
      if (standalone() || localStorage.getItem('buildora_install_dismissed_v1') === '1') return;
      card.classList.remove('hidden');
    };
    if (standalone()) { hideCard(); return; }
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua)) message.textContent = 'على iPhone أو iPad: افتح «مشاركة» في Safari ثم اختر «إضافة إلى الشاشة الرئيسية».';
    else if (/Android/i.test(ua)) message.textContent = 'على Android: اضغط تثبيت التطبيق، أو افتح قائمة ⋮ واختر «تثبيت التطبيق».';
    else message.textContent = 'ثبّته على جهازك عشان تفتحه بسرعة من غير ما تدور على اللينك.';
    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault(); deferredInstallPrompt = event;
      if (installButton) installButton.textContent = 'تثبيت التطبيق';
    });
    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null; localStorage.setItem('buildora_install_dismissed_v1', '1'); hideCard();
    });
    setTimeout(showCard, 900);
  }

  async function installApp() {
    if (!deferredInstallPrompt) {
      const message = $('#installPromptText');
      if (/iPhone|iPad|iPod/i.test(navigator.userAgent || '')) {
        if (message) message.textContent = 'في Safari اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».';
      } else if (message) message.textContent = 'افتح قائمة المتصفح (⋮ أو ⋯) واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».';
      return;
    }
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
  }

  function save() {
    if (!apiMode) { localStorage.setItem(KEY, JSON.stringify(state)); return; }
    fetch('/api/state', { method: 'PUT', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(state) })
      .then(async response => { if (!response.ok) { const data = await response.json().catch(() => ({})); throw new Error(data.error || 'تعذر حفظ التغييرات'); } })
      .catch(error => toast(error.message || 'تعذر حفظ التغييرات على الخادم'));
  }
  async function apiRequest(path, options = {}) {
    const response = await fetch(path, { credentials: 'same-origin', ...options, headers: { ...(options.body ? { 'content-type': 'application/json' } : {}), ...(options.headers || {}) } });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'تعذر إكمال الطلب');
    return data;
  }
  async function loadApiState(user = null) {
    const remote = await apiRequest('/api/state');
    state = { ...state, ...remote, config: remote.config && typeof remote.config === 'object' ? remote.config : {}, team: remote.team.map(member => ({ ...member, email: member.username })) };
    currentUser = remote.user ? { ...remote.user, email: remote.user.username } : user; return remote;
  }
  function userById(id) { return state.team.find(p => p.id === id); }
  function visibleLeads() { return currentUser?.role === 'المدير' ? state.leads : state.leads.filter(l => !l.owner || l.owner === currentUser?.id); }
  function shownActivities() { return currentUser?.role === 'المدير' ? state.activities : state.activities.filter(a => a.userId === currentUser?.id); }
  function ownerName(id) { return userById(id)?.name || 'غير مُعيّن'; }
  function statusClass(s) { return `status-${String(s).replaceAll(' ', '-')}`; }
  function initials(name) { return String(name || '?').trim().slice(0, 1); }
  function safePhone(phoneString) { const m = String(phoneString || '').match(/(?:محمول|أرضي|خط ساخن):\s*([+\d][\d\s()-]{4,})|\b(01[0125][\d\s-]{8,}|0\d{1,2}-[\d-]{6,}|1\d{4})/); return (m?.[1] || m?.[2] || '').replace(/[\s()-]/g, ''); }
  function whatsappUrl(lead) {
    const listed = String(lead?.whatsapp || '').match(/(?:phone=|wa\.me\/)(\+?\d{10,15})/i);
    if (listed) return makeWhatsAppLink(listed[1].replace(/\D/g, ''), lead);
    return '';
  }
  function whatsappDigits(value) { return String(value || '').match(/(?:wa\.me\/|phone=)\+?(\d{10,15})/i)?.[1] || ''; }
  function makeWhatsAppLink(international, lead, text = fillTemplate(pickTemplate(lead).body, lead)) {
    return `https://wa.me/${international}?text=${encodeURIComponent(text)}`;
  }
  function cfg() {
    const c = state.config || {};
    return {
      company: { ...DEFAULT_CONFIG.company, ...(c.company || {}) },
      quote: { ...DEFAULT_CONFIG.quote, ...(c.quote || {}) },
      packages: Array.isArray(c.packages) && c.packages.length ? c.packages : DEFAULT_CONFIG.packages,
      templates: Array.isArray(c.templates) && c.templates.length ? c.templates : DEFAULT_CONFIG.templates
    };
  }
  function pickTemplate(lead) {
    const list = cfg().templates; const sector = String(lead?.sector || '');
    return list.find(t => String(t.match || '').split(/[,،]/).map(k => k.trim()).some(k => k && sector.includes(k))) || list.find(t => t.id === 'default') || list[0] || { body: '' };
  }
  function fillTemplate(body, lead) {
    const c = cfg().company;
    const values = { '{الاسم}': lead?.name || '', '{المرسل}': currentUser?.name || '', '{الشركة}': c.name || '', '{الفرصة}': lead?.opportunity || 'موقع أو سيستم يساعد في تنظيم الشغل', '{القطاع}': lead?.sector || '', '{المنطقة}': lead?.address || '' };
    return String(body || '').replace(/\{(الاسم|المرسل|الشركة|الفرصة|القطاع|المنطقة)\}/g, m => values[m] ?? m);
  }
  function canEditLead(lead) { return Boolean(lead) && (currentUser?.role === 'المدير' || lead.owner === currentUser?.id); }
  function setLeadStatus(lead, status, quiet = false) {
    if (!lead || lead.status === status || !STATUSES.includes(status)) return false;
    lead.status = status; addActivity('status', `تغيير حالة ${lead.name}`, `الحالة الجديدة: ${status}`, lead.id);
    save(); render(); if (!quiet) toast(`${lead.name} ← ${status}`); return true;
  }
  function waModal(id) {
    const lead = state.leads.find(l => l.id === id); if (!lead) return;
    const digits = whatsappDigits(lead.whatsapp); if (!digits) return toast('مفيش رقم واتساب صالح للعميل ده');
    const templates = cfg().templates; const chosen = pickTemplate(lead);
    const canLog = canEditLead(lead);
    const body = `<div class="business-cell" style="margin-bottom:6px"><span class="business-logo">${enc(initials(lead.name))}</span><div><b>${enc(lead.name)}</b><small>${enc(lead.sector || '')} · +${enc(digits)}</small></div></div><label class="form-label">القالب</label><select class="field" id="waTemplate">${templates.map((t, i) => `<option value="${i}" ${t === chosen ? 'selected' : ''}>${enc(t.title || `قالب ${i + 1}`)}</option>`).join('')}</select><label class="form-label">الرسالة (تقدر تعدّلها قبل الإرسال)</label><textarea class="field textarea wa-text" id="waText" name="text">${enc(fillTemplate(chosen.body, lead))}</textarea>${canLog ? `<label class="check-row"><input type="checkbox" name="log" checked> سجّل الرسالة كتواصل${lead.status === 'جديد' ? ' وحوّل الحالة لـ «تم التواصل»' : ''}</label><label class="form-label">موعد متابعة (اختياري)</label><input class="field" type="date" name="follow" min="${today()}">` : '<p class="page-subtitle">استلم العميل الأول عشان الرسالة تتسجل في سجل التواصل.</p>'}`;
    openModal(`رسالة واتساب — ${lead.name}`, body, form => {
      const text = String(form.get('text') || '').trim(); if (!text) { toast('اكتب الرسالة الأول'); return false; }
      window.open(makeWhatsAppLink(digits, lead, text), '_blank', 'noopener');
      if (canLog && form.get('log')) {
        const tpl = templates[Number($('#waTemplate')?.value)]?.title || 'رسالة';
        addActivity('contact', `تواصل واتساب مع ${lead.name}`, `رسالة: ${tpl}${form.get('follow') ? ` · متابعة ${form.get('follow')}` : ''}`, lead.id);
        lead.lastContact = today(); if (form.get('follow')) lead.followUp = form.get('follow');
        if (lead.status === 'جديد') lead.status = 'تم التواصل';
        save(); render(); toast('اتفتح واتساب واتسجل التواصل');
      }
    }, '◉ فتح واتساب وإرسال');
    $('#waTemplate').addEventListener('change', e => { $('#waText').value = fillTemplate(templates[Number(e.target.value)]?.body, lead); });
  }
  function avatar(member, extra = '') { return `<span class="avatar ${extra}" style="background:linear-gradient(145deg,${enc(member?.color || '#304d65')}66,#29314f);color:#e4f6fa">${enc(member?.initials || initials(member?.name))}</span>`; }
  function pageHead(title, subtitle, actions = '') { return `<div class="page-title-row"><div><div class="eyebrow">مساحة العمل / ${enc(title)}</div><h1 class="page-title">${enc(title)}</h1><p class="page-subtitle">${enc(subtitle)}</p></div><div class="title-actions">${actions}</div></div>`; }
  function toast(message) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = message; $('#toastStack').append(t); setTimeout(() => t.remove(), 2900); }
  function addActivity(kind, title, detail, leadId = '', userId = currentUser?.id) { state.activities.unshift({ id: crypto.randomUUID?.() || String(Date.now() + Math.random()), kind, title, detail, leadId, userId, at: new Date().toISOString() }); if (state.activities.length > 500) state.activities.length = 500; }
  function loginScreen() {
    const serverFields = setupRequired
      ? `<div class="eyebrow">إعداد أول مرة · الحساب ده للمالك</div><h1>أنشئ حساب المدير.</h1><p>اختار اسم مستخدم وكلمة مرور خاصة بيك. بعد الدخول تقدر تعمل حسابًا منفصلًا لكل فرد من السيلز.</p><label class="form-label">اسمك</label><input class="field" name="name" required autocomplete="name" placeholder="محمد"><label class="form-label">اسم المستخدم</label><input class="field" name="username" required minlength="3" autocomplete="username" placeholder="mohamed"><label class="form-label">كلمة المرور الخاصة بيك</label><input class="field" name="password" required minlength="12" type="password" autocomplete="new-password" placeholder="١٢ حرفًا على الأقل">`
      : registerMode
        ? `<div class="eyebrow">طلب انضمام لفريق السيلز</div><h1>أنشئ حسابك.</h1><p>اكتب بياناتك. المدير هيراجع الطلب، والحساب مش هيفتح غير بعد الموافقة.</p><label class="form-label">اسمك</label><input class="field" name="name" required minlength="2" maxlength="80" autocomplete="name" placeholder="اسمك بالكامل"><label class="form-label">اسم المستخدم</label><input class="field" name="username" required minlength="3" maxlength="48" autocomplete="username" placeholder="اسم تستخدمه للدخول"><label class="form-label">كلمة المرور</label><input class="field" name="password" required minlength="12" maxlength="256" type="password" autocomplete="new-password" placeholder="١٢ حرفًا على الأقل">`
      : `<div class="eyebrow">تسجيل دخول آمن</div><h1>أهلًا بيك في BUILDORA.</h1><p>ادخل باسم المستخدم وكلمة المرور الخاصة بحسابك.</p><label class="form-label">اسم المستخدم</label><input class="field" name="username" required autocomplete="username" placeholder="اسم المستخدم"><label class="form-label">كلمة المرور</label><input class="field" name="password" required type="password" autocomplete="current-password" placeholder="كلمة المرور">`;
    const localFields = `<div class="eyebrow">نسخة العرض المحلية</div><h1>كل شغلك مع BUILDORA.</h1><p>سجّل دخولك للوحة الفريق وتابع العملاء والفرص وحركة الشغل اليومية.</p><label class="form-label" for="loginEmail">حساب الفريق</label><select class="field" id="loginEmail">${state.team.map(u => `<option value="${enc(u.email)}">${enc(u.name)} — ${enc(u.role)}</option>`).join('')}</select><label class="form-label" for="loginPassword">كلمة المرور التجريبية</label><input class="field" id="loginPassword" type="password" placeholder="كلمة مرور العرض" value="123456" autocomplete="current-password"><div class="demo-hint">كلمة مرور العرض الموحدة 123456. افتح نسخة الخادم باستخدام run-madar.bat لإنشاء حسابات حقيقية.</div>`;
    login.innerHTML = `<div class="login-visual"><img class="brand-showcase" src="/buildora-brand.jpg" alt="BUILDORA — Software &amp; Programming"></div><div class="login-panel"><form class="login-box" id="loginForm"><div class="brand-lockup"><img class="brand-mark" src="/buildora-mark.jpg" alt="BUILDORA"><div><b>BUILDORA</b><small>SOFTWARE &amp; PROGRAMMING</small></div></div>${apiMode ? serverFields : localFields}<button class="btn btn-primary" type="submit">${apiMode && setupRequired ? 'إنشاء حساب المدير' : apiMode && registerMode ? 'إرسال طلب التسجيل' : 'دخول لمساحة العمل'} <span>←</span></button>${apiMode && !setupRequired ? `<button class="text-link" type="button" data-action="toggle-auth">${registerMode ? 'عندك حساب؟ سجّل الدخول' : 'سيلز جديد؟ اطلب إنشاء حساب'}</button>` : ''}${apiMode ? '<div class="demo-hint">الحسابات تُدار من الخادم. كلمة المرور لا تظهر لباقي أعضاء الفريق.</div>' : ''}</form></div>`;
    $('#loginForm').addEventListener('submit', async e => {
      e.preventDefault();
      if (apiMode) {
        const form = new FormData(e.currentTarget); const path = setupRequired ? '/api/setup' : registerMode ? '/api/register' : '/api/login';
        try {
          const result = await apiRequest(path, { method: 'POST', body: JSON.stringify({ name: form.get('name'), username: form.get('username'), password: form.get('password') }) });
          if (registerMode && !setupRequired) { registerMode = false; loginScreen(); toast('طلبك وصل للمدير. هتقدر تدخل بعد الموافقة.'); return; }
          await loadApiState(result.user); setupRequired = false; enterApp();
        }
        catch (error) { toast(error.message); }
        return;
      }
      const account = $('#loginEmail').value; const pass = $('#loginPassword').value; const member = state.team.find(p => p.email === account);
      if (!member || member.password !== pass) return toast('بيانات الدخول غير صحيحة'); currentUser = member; sessionStorage.setItem('madar_user', member.id); enterApp();
    });
  }
  function enterApp() {
    login.classList.add('hidden'); shell.classList.remove('hidden');
    const p = currentUser; $('#profileMini').innerHTML = `${avatar(p)}<div><strong>${enc(p.name)}</strong><small>${enc(p.role)}</small></div><button id="logoutBtn" title="خروج">↪</button>`;
    $('#topAvatar').textContent = p.initials || initials(p.name); $('#leadBadge').textContent = fmt(visibleLeads().length);
    $('#logoutBtn').onclick = logout;
    $$('[data-route="settings"]').forEach(el => el.classList.remove('hidden'));
    $('.demo-banner').querySelector('span:nth-child(2)').textContent = apiMode
      ? 'حسابات منفصلة متصلة بخادم BUILDORA. كلمات المرور لا تظهر لباقي أعضاء الفريق.'
      : 'نسخة تجريبية — البيانات محفوظة على هذا الجهاز فقط. الحسابات هنا للعرض وليست تسجيل دخول آمنًا.';
    if (state.banner) $('.demo-banner').classList.remove('hidden'); else $('.demo-banner').classList.add('hidden');
    $('.footer span:last-child').innerHTML = apiMode ? 'متصل بالخادم <i></i>' : 'نسخة عرض محلية <i></i>';
    render();
  }
  async function logout() { if (apiMode) { try { await apiRequest('/api/logout', { method: 'POST' }); } catch {} } currentUser = null; sessionStorage.removeItem('madar_user'); shell.classList.add('hidden'); login.classList.remove('hidden'); loginScreen(); }
  function setRoute(route) { if (!ROUTES[route]) return; currentRoute = route; $('#sidebar').classList.remove('open'); $$('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.route === route)); $('#crumbName').textContent = ROUTES[route]; render(); }
  function render() { $('#leadBadge').textContent = fmt(visibleLeads().length); const dueCount = visibleLeads().filter(l => l.followUp && l.followUp <= today() && (currentUser?.role === 'المدير' || l.owner === currentUser?.id)).length; const followupBadge = $('#followupBadge'); if (followupBadge) { followupBadge.textContent = fmt(dueCount); followupBadge.classList.toggle('hidden', !dueCount); } $('#notifyBtn i')?.classList.toggle('has-due', dueCount > 0); ({ overview: renderOverview, leads: renderLeads, pipeline: renderPipeline, followups: renderFollowups, team: renderTeam, offers: renderOffers, projects: renderProjects, reports: renderActualReports, settings: renderSettings }[currentRoute] || renderOverview)(); }

  function renderOverview() {
    const leads = visibleLeads(), acts = shownActivities(), won = leads.filter(l => l.status === 'عميل حالي').length;
    const open = leads.filter(l => !['عميل حالي', 'غير مهتم'].includes(l.status)).length;
    const touchCount = acts.filter(a => a.kind === 'contact').length;
    const wonValue = state.offers.filter(o => o.status === 'مقفول' && (currentUser.role === 'المدير' || o.owner === currentUser.id)).reduce((s, o) => s + Number(o.value || 0), 0);
    const targetPct = Math.min(100, state.target ? Math.round(wonValue / state.target * 100) : 0);
    const day = new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
    const stages = ['جديد', 'تم التواصل', 'مهتم', 'عرض سعر']; const colors = ['#5c708c', '#55c5dc', '#a78bfa', '#efc46d'];
    const sums = stages.map(s => leads.filter(l => l.status === s).length); const totalStages = Math.max(1, sums.reduce((a, b) => a + b, 0));
    const latest = [...leads].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 6);
    const activityRows = acts.slice(0, 5).map(a => `<div class="activity-row"><span class="activity-symbol">${a.kind === 'contact' ? '↗' : a.kind === 'status' ? '◉' : '✦'}</span><div><b>${enc(a.title)}</b><small>${enc(a.detail)}</small></div><span class="activity-time">${dayLabel(a.at?.slice(0, 10))}</span></div>`).join('') || `<div class="empty-state">لسه مفيش نشاط متسجل. ابدأ بتسجيل أول تواصل مع عميل.</div>`;
    const sellers = state.team.filter(x => x.role === 'سيلز').map(s => { const mine = state.leads.filter(l => l.owner === s.id); const contacted = state.activities.filter(a => a.userId === s.id && a.kind === 'contact').length; return { ...s, n: mine.length, contacted, won: mine.filter(l => l.status === 'عميل حالي').length }; }).sort((a, b) => b.contacted - a.contacted).slice(0, 4);
    content.innerHTML = `${pageHead('نظرة عامة', 'متابعة سريعة لحركة العملاء والفريق والصفقات.', `${currentUser.role === 'المدير' ? '<button class="btn btn-quiet" data-action="import">⇧ استيراد قاعدة العملاء</button>' : ''}<button class="btn btn-primary" data-action="new-lead">＋ عميل جديد</button>`)}
      <div class="hero-card"><div class="hero-content"><div class="hero-date">${enc(day)} · مساحة شغلك جاهزة</div><h2>أهلًا يا <span>${enc(currentUser.name)}</span> 👋</h2><p>عندك ${fmt(open)} فرصة مفتوحة. ابدأ بالمتابعات الأقرب، وكل خطوة هتفضل متسجلة لفريقك.</p></div><div class="hero-metric"><strong>${fmt(won)}</strong><small>عميل حالي</small></div></div>
      <div class="kpi-grid"><div class="kpi-card"><div class="kpi-head">إجمالي العملاء <span class="kpi-icon">◎</span></div><div class="kpi-value">${fmt(leads.length)} <small>في قاعدة البيانات</small></div><div class="kpi-foot">سجلات ظاهرة حسب صلاحية حسابك</div></div><div class="kpi-card"><div class="kpi-head">فرص مفتوحة <span class="kpi-icon" style="color:var(--blue);background:#5a9cff17">↗</span></div><div class="kpi-value">${fmt(open)} <small>محتاجين متابعة</small></div><div class="kpi-foot">العملاء الحاليون وغير المناسبين مستبعدين</div></div><div class="kpi-card"><div class="kpi-head">تواصلات مسجلة <span class="kpi-icon" style="color:var(--violet);background:#a78bfa17">◷</span></div><div class="kpi-value">${fmt(touchCount)} <small>تواصل</small></div><div class="kpi-foot">إجمالي النشاط المسجل لحسابك</div></div><div class="kpi-card"><div class="kpi-head">قيمة الصفقات المقفولة <span class="kpi-icon" style="color:var(--amber);background:#f5bd6217">◇</span></div><div class="kpi-value" style="font-size:17px">${money(wonValue)}</div><div class="kpi-foot">من العروض المسجلة كصفقات مقفولة</div></div></div>
      <div class="dashboard-grid"><div class="panel"><div class="panel-head"><div><div class="panel-title">مسار الفرص</div><div class="panel-caption">شوف العملاء واقفين فين في رحلة البيع</div></div><button class="text-link" data-route="leads">عرض العملاء ←</button></div><div class="pipeline-stats"><div class="pipeline-total"><strong>${fmt(leads.length)}</strong><small>عميل في المسار</small></div><div class="pipeline-delta">${fmt(won)} صفقة حالية</div></div><div class="pipeline-bar">${sums.map((x, i) => `<span style="width:${x / totalStages * 100}%;background:${colors[i]}"></span>`).join('')}</div><div class="pipeline-legend">${stages.map((s, i) => `<div class="legend-item"><i class="legend-dot" style="background:${colors[i]}"></i><div>${enc(s)}<strong>${fmt(sums[i])}</strong></div></div>`).join('')}</div></div>
      <div class="panel"><div class="panel-head"><div><div class="panel-title">هدف الإيرادات</div><div class="panel-caption">الصفقات المقفولة مقابل الهدف</div></div><button class="text-link" data-route="offers">العروض ←</button></div><div class="target-wrap"><div class="ring" style="--progress:${targetPct}%"><span>${fmt(targetPct)}%<small>من الهدف</small></span></div><div class="target-info"><b>${money(wonValue)} محقق</b><p>الهدف الحالي ${money(state.target)}. حدّثه من الإعدادات حسب خطتك.</p><strong>${money(Math.max(0, state.target - wonValue))} متبقي</strong></div></div></div></div>
      <div class="dashboard-grid"><div class="panel table-panel"><div class="panel-head"><div><div class="panel-title">آخر العملاء</div><div class="panel-caption">أحدث السجلات في قاعدة البيانات</div></div><button class="text-link" data-route="leads">كل العملاء ←</button></div>${leadsTable(latest, false)}</div><div class="panel"><div class="panel-head"><div><div class="panel-title">نشاط الفريق</div><div class="panel-caption">آخر التحديثات المسجلة</div></div><button class="text-link" data-route="reports">التقارير ←</button></div><div class="activity-list">${activityRows}</div></div></div>
      <div class="panel"><div class="panel-head"><div><div class="panel-title">حركة فريق السيلز</div><div class="panel-caption">الأرقام من النشاط المسجل داخل النظام</div></div><button class="text-link" data-route="team">صفحة الفريق ←</button></div><div class="seller-list">${sellers.map(s => `<div class="seller-row">${avatar(s)}<div><div class="seller-name">${enc(s.name)}</div><div class="seller-meta">${fmt(s.n)} عميل · ${fmt(s.contacted)} تواصل مسجل</div><div class="seller-meter"><i style="width:${Math.min(100, s.contacted * 10)}%"></i></div></div><div class="seller-score"><b>${fmt(s.won)}</b><small>صفقات</small></div></div>`).join('') || '<div class="empty-state">أضف أفراد السيلز لبدء متابعة الأداء.</div>'}</div></div>`;
  }

  function leadsTable(items, showOwner = true) {
    if (!items.length) return `<div class="empty-state">مفيش عملاء مطابقين. جرّب تغيّر البحث أو الفلاتر.</div>`;
    return `<div class="table-wrap"><table><thead><tr><th>النشاط</th><th>القطاع</th><th>التليفون</th>${showOwner ? '<th>المسؤول</th>' : ''}<th>الحالة</th><th>إجراء</th></tr></thead><tbody>${items.map(l => `<tr><td><div class="business-cell"><span class="business-logo">${enc(initials(l.name))}</span><div><b>${enc(l.name)}</b><small>${enc(l.address || 'مفيش عنوان مسجل')}</small></div></div></td><td>${enc(l.sector || '—')}</td><td>${enc(l.phones || '—')}</td>${showOwner ? `<td><label class="owner-cell">${ownerControl(l)}</label></td>` : ''}<td>${currentUser.role === 'سيلز' && !l.owner ? '<span class="panel-caption">استلم العميل الأول</span>' : `<select class="mini-select status-select" data-id="${enc(l.id)}">${STATUSES.map(s => `<option ${s === l.status ? 'selected' : ''}>${enc(s)}</option>`).join('')}</select>`}</td><td><div class="row-actions">${whatsappDigits(l.whatsapp) ? `<button class="wa-btn" title="رسالة واتساب جاهزة" data-action="wa-message" data-id="${enc(l.id)}">◉ واتساب</button>` : ''}<button class="text-link" data-action="view-lead" data-id="${enc(l.id)}">فتح التفاصيل</button></div></td></tr>`).join('')}</tbody></table></div>`;
  }
  function ownerControl(lead) {
    if (currentUser.role !== 'المدير') return lead.owner === currentUser.id ? `${avatar(userById(lead.owner), 'small-avatar')}<span>${enc(ownerName(lead.owner))}</span>` : `<button class="btn btn-primary claim-btn" data-action="claim-lead" data-id="${enc(lead.id)}">استلم العميل</button>`;
    return `<select class="mini-select owner-select" data-id="${enc(lead.id)}"><option value="">غير مُعيّن</option>${state.team.filter(m => m.role === 'سيلز').map(m => `<option value="${enc(m.id)}" ${lead.owner === m.id ? 'selected' : ''}>${enc(m.name)}</option>`).join('')}</select>`;
  }
  function renderLeads() {
    const all = visibleLeads(); const sectorOptions = [...new Set(all.map(l => l.sector).filter(Boolean))].sort();
    content.innerHTML = `${pageHead('العملاء والفرص', `${fmt(all.length)} نشاط متاح لك. استلم العميل غير المعيّن ليبقى ضمن قائمتك وحدك.`, `${currentUser.role === 'المدير' ? '<button class="btn btn-quiet" data-action="import">⇧ استيراد CSV</button>' : ''}<button class="btn btn-primary" data-action="new-lead">＋ عميل جديد</button>`)}<div class="filter-bar"><input class="filter-search" id="leadSearch" placeholder="ابحث بالاسم أو التليفون أو المنطقة" value="${enc(leadFilter)}"><select id="statusFilter" class="mini-select"><option value="">كل الحالات</option>${STATUSES.map(s => `<option>${enc(s)}</option>`).join('')}</select><select id="sectorFilter" class="mini-select"><option value="">كل القطاعات</option>${sectorOptions.map(s => `<option>${enc(s)}</option>`).join('')}</select><select id="ownerFilter" class="mini-select"><option value="">كل المسؤولين</option><option value="__unassigned">غير مُعيّن</option>${state.team.filter(m => m.role === 'سيلز').map(m => `<option value="${enc(m.id)}">${enc(m.name)}</option>`).join('')}</select><button class="btn btn-quiet" data-action="export-csv">↓ تصدير</button></div><div class="panel table-panel" id="leadsTablePanel"></div>`;
    const updateTable = () => { const q = $('#leadSearch').value.trim().toLocaleLowerCase(); leadFilter = $('#leadSearch').value; const st = $('#statusFilter').value, sector = $('#sectorFilter').value, owner = $('#ownerFilter').value; const filtered = all.filter(l => (!q || [l.name, l.phones, l.address, l.sector].join(' ').toLocaleLowerCase().includes(q)) && (!st || l.status === st) && (!sector || l.sector === sector) && (!owner || (owner === '__unassigned' ? !l.owner : l.owner === owner))); $('#leadsTablePanel').innerHTML = `<div class="panel-head"><div><div class="panel-title">كل السجلات</div><div class="panel-caption">${fmt(filtered.length)} نتيجة ظاهرة</div></div><span class="panel-caption">${currentUser.role === 'سيلز' ? 'استلم عميلًا غير معيّن لربطه بحسابك' : 'اضغط على الحالة لتحديثها مباشرة'}</span></div>${leadsTable(filtered, true)}`; };
    ['#leadSearch', '#statusFilter', '#sectorFilter', '#ownerFilter'].forEach(sel => $(sel).addEventListener(sel === '#leadSearch' ? 'input' : 'change', updateTable)); updateTable();
  }
  function leadOfferValue(leadId) { return state.offers.filter(o => o.leadId === leadId && o.status !== 'مرفوض').reduce((s, o) => s + Number(o.value || 0), 0); }
  function renderPipeline() {
    const manager = currentUser.role === 'المدير';
    const pool = manager ? visibleLeads() : visibleLeads().filter(l => l.owner === currentUser.id);
    const sectors = [...new Set(pool.map(l => l.sector).filter(Boolean))].sort();
    const q = pipelineQuery.trim().toLocaleLowerCase();
    const leads = pool.filter(l => (!q || [l.name, l.address, l.sector].join(' ').toLocaleLowerCase().includes(q)) && (!pipelineSector || l.sector === pipelineSector) && (!pipelineOwner || (pipelineOwner === '__unassigned' ? !l.owner : l.owner === pipelineOwner)));
    const card = l => { const value = leadOfferValue(l.id); const owner = userById(l.owner); return `<article class="kanban-card" draggable="true" data-lead="${enc(l.id)}"><div class="kanban-card-top"><b>${enc(l.name)}</b>${owner ? avatar(owner, 'small-avatar') : ''}</div><small>${enc(l.sector || 'قطاع غير محدد')}</small>${l.address ? `<small class="kanban-addr" dir="auto">${enc(l.address)}</small>` : ''}<div class="kanban-meta">${value ? `<span class="kanban-value">${money(value)}</span>` : ''}${l.followUp ? `<span class="kanban-follow ${l.followUp < today() ? 'is-late' : ''}">◷ ${dayLabel(l.followUp)}</span>` : ''}</div><div class="kanban-actions">${whatsappDigits(l.whatsapp) ? `<button class="wa-btn" type="button" data-action="wa-message" data-id="${enc(l.id)}">◉</button>` : ''}<button class="text-link" type="button" data-action="view-lead" data-id="${enc(l.id)}">تفاصيل</button><select class="mini-select status-select kanban-move" data-id="${enc(l.id)}" aria-label="نقل لمرحلة">${STATUSES.map(s => `<option ${s === l.status ? 'selected' : ''}>${enc(s)}</option>`).join('')}</select></div></article>`; };
    const cols = STATUSES.map(s => { const items = leads.filter(l => (l.status || 'جديد') === s); const value = items.reduce((sum, l) => sum + leadOfferValue(l.id), 0); return `<section class="kanban-col" data-status="${enc(s)}"><header class="kanban-head"><span class="status-pill ${statusClass(s)}">${enc(s)}</span><b>${fmt(items.length)}</b>${value ? `<small>${money(value)}</small>` : ''}</header><div class="kanban-list">${items.slice(0, pipelineLimit).map(card).join('') || '<div class="kanban-empty">اسحب عميل هنا</div>'}${items.length > pipelineLimit ? `<button class="btn btn-quiet kanban-more" type="button" data-action="pipeline-more">عرض ${fmt(Math.min(30, items.length - pipelineLimit))} كمان من ${fmt(items.length - pipelineLimit)}</button>` : ''}</div></section>`; }).join('');
    const openValue = state.offers.filter(o => !['مقفول', 'مرفوض'].includes(o.status) && (manager || o.owner === currentUser.id)).reduce((s, o) => s + Number(o.value || 0), 0);
    content.innerHTML = `${pageHead('لوحة الصفقات', manager ? 'كل العملاء مقسمين حسب مرحلة البيع. اسحب الكارت لمرحلة تانية عشان تحدّث حالته.' : 'العملاء اللي استلمتهم مقسمين حسب مرحلة البيع. اسحب الكارت عشان تحدّث حالته.', '<button class="btn btn-primary" data-action="new-offer">＋ عرض سعر</button>')}
      <div class="filter-bar"><input class="filter-search" id="pipeSearch" placeholder="ابحث في اللوحة" value="${enc(pipelineQuery)}"><select id="pipeSector" class="mini-select"><option value="">كل القطاعات</option>${sectors.map(s => `<option ${s === pipelineSector ? 'selected' : ''}>${enc(s)}</option>`).join('')}</select>${manager ? `<select id="pipeOwner" class="mini-select"><option value="">كل المسؤولين</option><option value="__unassigned" ${pipelineOwner === '__unassigned' ? 'selected' : ''}>غير مُعيّن</option>${state.team.filter(m => m.role === 'سيلز').map(m => `<option value="${enc(m.id)}" ${pipelineOwner === m.id ? 'selected' : ''}>${enc(m.name)}</option>`).join('')}</select>` : ''}<span class="panel-caption">${fmt(leads.length)} عميل · عروض مفتوحة ${money(openValue)}</span></div>
      ${!manager && !pool.length ? '<div class="panel"><div class="empty-state">لسه ما استلمتش عملاء. روح «العملاء والفرص» واستلم عملاء عشان يظهروا هنا.</div></div>' : `<div class="kanban">${cols}</div>`}`;
    $('#pipeSearch').addEventListener('input', e => { pipelineQuery = e.target.value; const pos = e.target.selectionStart; renderPipeline(); const el = $('#pipeSearch'); el.focus(); el.setSelectionRange(pos, pos); });
    $('#pipeSector').addEventListener('change', e => { pipelineSector = e.target.value; pipelineLimit = 30; renderPipeline(); });
    $('#pipeOwner')?.addEventListener('change', e => { pipelineOwner = e.target.value; pipelineLimit = 30; renderPipeline(); });
  }
  function renderFollowups() {
    const all = visibleLeads().filter(l => l.followUp && (currentUser.role === 'المدير' || l.owner === currentUser.id)).sort((a, b) => a.followUp.localeCompare(b.followUp));
    const late = all.filter(l => l.followUp < today()), due = all.filter(l => l.followUp === today()), upcoming = all.filter(l => l.followUp > today());
    const row = lead => `<div class="followup-row"><div class="followup-date ${lead.followUp < today() ? 'is-late' : lead.followUp === today() ? 'is-today' : ''}"><b>${dayLabel(lead.followUp)}</b><small>${lead.followUp < today() ? 'متأخرة' : lead.followUp === today() ? 'اليوم' : 'قادمة'}</small></div><div class="followup-lead"><b>${enc(lead.name)}</b><small>${enc(lead.sector || 'قطاع غير محدد')} · ${enc(ownerName(lead.owner))}</small><span>${enc(lead.phones || '')}</span></div><div class="followup-actions"><button class="btn btn-quiet" data-action="view-lead" data-id="${enc(lead.id)}">تفاصيل</button><button class="btn btn-quiet" data-action="reschedule-followup" data-id="${enc(lead.id)}">تأجيل</button><button class="btn btn-primary" data-action="complete-followup" data-id="${enc(lead.id)}">تمت المتابعة</button></div></div>`;
    const section = (title, items, empty) => `<div class="panel followup-panel"><div class="panel-head"><div><div class="panel-title">${title}</div><div class="panel-caption">${fmt(items.length)} متابعة</div></div></div>${items.length ? items.map(row).join('') : `<div class="empty-state">${empty}</div>`}</div>`;
    content.innerHTML = `${pageHead('المتابعات', 'رتّب مكالماتك ورسائلك حسب موعدها. المتابعات تخصك أنت أو تظهر للمدير.', '<button class="btn btn-quiet" data-route="leads">العملاء ←</button>')}<div class="kpi-grid"><div class="kpi-card"><div class="kpi-head">متأخرة <span class="kpi-icon" style="color:var(--red,#ff7d87)">!</span></div><div class="kpi-value">${fmt(late.length)}</div><div class="kpi-foot">تحتاج إجراء اليوم</div></div><div class="kpi-card"><div class="kpi-head">مستحقة اليوم <span class="kpi-icon" style="color:var(--amber)">◷</span></div><div class="kpi-value">${fmt(due.length)}</div><div class="kpi-foot">موعدها اليوم</div></div><div class="kpi-card"><div class="kpi-head">قادمة <span class="kpi-icon" style="color:var(--blue)">↗</span></div><div class="kpi-value">${fmt(upcoming.length)}</div><div class="kpi-foot">مواعيد الأيام القادمة</div></div></div>${section('متأخرة', late, 'مفيش متابعات متأخرة.')} ${section('مستحقة اليوم', due, 'مفيش متابعة محددة لليوم.')} ${section('قادمة', upcoming, 'مفيش مواعيد متابعة قادمة مسجلة.')}`;
  }

  function renderTeam() {
    const team = state.team.filter(m => currentUser.role === 'المدير' ? m.approved !== false : m.id === currentUser.id);
    const managed = currentUser.role === 'المدير'; const scopeLeads = managed ? state.leads : visibleLeads(); const scopeActs = managed ? state.activities : state.activities.filter(a => a.userId === currentUser.id);
    const pending = managed && apiMode ? state.team.filter(m => m.role === 'سيلز' && m.approved === false) : [];
    content.innerHTML = `${pageHead('فريق السيلز', 'اعرف توزيع العملاء وحركة المتابعة لكل فرد من الفريق.', managed ? '<button class="btn btn-primary" data-action="new-member">＋ إضافة عضو</button>' : '')}${pending.length ? `<div class="panel table-panel"><div class="panel-head"><div><div class="panel-title">طلبات انضمام في انتظارك</div><div class="panel-caption">الحسابات دي مش هتقدر تدخل قبل موافقتك</div></div><b>${fmt(pending.length)} طلب</b></div><div class="team-grid">${pending.map(m => `<div class="team-card"><div class="team-person">${avatar(m)}<div><b>${enc(m.name)}</b><small>${enc(m.username)}</small></div></div><div class="team-actions"><button class="btn btn-primary" data-action="approve-member" data-id="${enc(m.id)}">موافقة</button><button class="btn btn-quiet" data-action="reject-member" data-id="${enc(m.id)}">رفض</button></div></div>`).join('')}</div></div>` : ''}<div class="kpi-grid"><div class="kpi-card"><div class="kpi-head">${managed ? 'أفراد السيلز' : 'عملائي'} <span class="kpi-icon">♧</span></div><div class="kpi-value">${fmt(managed ? state.team.filter(m => m.role === 'سيلز' && m.approved !== false).length : scopeLeads.filter(l => l.owner === currentUser.id).length)} <small>${managed ? 'عضو' : 'عميل'}</small></div><div class="kpi-foot">${managed ? 'لكل عضو مساحة متابعة خاصة' : 'العملاء اللي استلمتهم'}</div></div><div class="kpi-card"><div class="kpi-head">${managed ? 'عملاء غير موزعين' : 'فرصي المفتوحة'} <span class="kpi-icon" style="color:var(--amber)">◎</span></div><div class="kpi-value">${fmt(managed ? state.leads.filter(l => !l.owner).length : scopeLeads.filter(l => !['عميل حالي', 'غير مهتم'].includes(l.status)).length)}</div><div class="kpi-foot">${managed ? 'متاحين للاستلام أو التوزيع' : 'من العملاء اللي استلمتهم'}</div></div><div class="kpi-card"><div class="kpi-head">تواصلات مسجلة <span class="kpi-icon" style="color:var(--violet)">↗</span></div><div class="kpi-value">${fmt(scopeActs.filter(a => a.kind === 'contact').length)}</div><div class="kpi-foot">من سجل الأنشطة</div></div><div class="kpi-card"><div class="kpi-head">صفقات حالية <span class="kpi-icon" style="color:var(--green)">✦</span></div><div class="kpi-value">${fmt(scopeLeads.filter(l => l.status === 'عميل حالي').length)}</div><div class="kpi-foot">عملاء تم إغلاقهم كصفقات</div></div></div><div class="team-grid">${team.map(m => { const theirs = state.leads.filter(l => l.owner === m.id); const calls = state.activities.filter(a => a.userId === m.id && a.kind === 'contact').length; const deals = theirs.filter(l => l.status === 'عميل حالي').length; const offers = state.offers.filter(o => o.owner === m.id && o.status === 'مقفول').reduce((n, o) => n + Number(o.value || 0), 0); return `<div class="team-card"><div class="team-person">${avatar(m)}<div><b>${enc(m.name)}</b><small>${enc(m.role)} · ${enc(m.username || m.email)}</small></div></div><div class="team-stats"><div><strong>${fmt(theirs.length)}</strong><small>عملاء</small></div><div><strong>${fmt(calls)}</strong><small>تواصلات</small></div><div><strong>${fmt(deals)}</strong><small>صفقات</small></div></div><div class="settings-row" style="font-size:8px"><span>إيرادات مقفولة</span><b style="color:var(--cyan)">${money(offers)}</b></div>${managed && m.role === 'سيلز' ? `<button class="btn btn-quiet" data-action="remove-member" data-id="${enc(m.id)}">إيقاف الحساب</button>` : ''}</div>`; }).join('')}</div>`;
  }
  function renderOffers() {
    const offers = state.offers.filter(o => currentUser.role === 'المدير' || o.owner === currentUser.id);
    const total = offers.reduce((s, o) => s + Number(o.value || 0), 0); const closed = offers.filter(o => o.status === 'مقفول').reduce((s, o) => s + Number(o.value || 0), 0);
    content.innerHTML = `${pageHead('العروض والصفقات', 'سجّل عروض الأسعار وقيمة الفرص وتابعها لحد ما تتقفل.', '<button class="btn btn-primary" data-action="new-offer">＋ عرض سعر جديد</button>')}<div class="kpi-grid"><div class="kpi-card"><div class="kpi-head">عدد العروض <span class="kpi-icon">▤</span></div><div class="kpi-value">${fmt(offers.length)}</div><div class="kpi-foot">عرض مسجل</div></div><div class="kpi-card"><div class="kpi-head">إجمالي قيمة العروض <span class="kpi-icon" style="color:var(--blue)">◇</span></div><div class="kpi-value" style="font-size:17px">${money(total)}</div><div class="kpi-foot">كل الحالات</div></div><div class="kpi-card"><div class="kpi-head">صفقات مقفولة <span class="kpi-icon" style="color:var(--green)">✦</span></div><div class="kpi-value" style="font-size:17px">${money(closed)}</div><div class="kpi-foot">قيمة مؤكدة في السجل</div></div><div class="kpi-card"><div class="kpi-head">تحتاج متابعة <span class="kpi-icon" style="color:var(--amber)">◷</span></div><div class="kpi-value">${fmt(offers.filter(o => o.status !== 'مقفول' && o.status !== 'مرفوض').length)}</div><div class="kpi-foot">عروض مفتوحة</div></div></div><div class="panel table-panel"><div class="panel-head"><div><div class="panel-title">سجل العروض</div><div class="panel-caption">${fmt(offers.length)} عرض</div></div></div>${offers.length ? `<div class="table-wrap"><table><thead><tr><th>رقم العرض</th><th>العميل</th><th>الخدمة</th><th>القيمة</th><th>المسؤول</th><th>الحالة</th><th>تاريخ الإنشاء</th><th>إجراء</th></tr></thead><tbody>${offers.map(o => `<tr><td><b>${enc(o.number || '—')}</b></td><td>${enc(state.leads.find(l => l.id === o.leadId)?.name || o.customer || '—')}</td><td>${enc(o.service)}</td><td>${money(o.value)}</td><td>${enc(ownerName(o.owner))}</td><td><select class="mini-select offer-status" data-id="${enc(o.id)}">${OFFER_STATUSES.map(s => `<option ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></td><td>${dayLabel(o.date)}</td><td><div class="row-actions"><button class="btn btn-quiet btn-sm" data-action="print-quote" data-id="${enc(o.id)}">⎙ PDF</button><button class="wa-btn" data-action="wa-quote" data-id="${enc(o.id)}" title="إرسال ملخص العرض على واتساب">◉ واتساب</button><button class="text-link" data-action="edit-offer" data-id="${enc(o.id)}">تعديل</button></div></td></tr>`).join('')}</tbody></table></div>` : '<div class="empty-state">لسه مفيش عروض مسجلة. أضف أول عرض عشان تتابع قيمته وقرار العميل.</div>'}</div>`;
  }
  function renderProjects() {
    const projects = state.projects.filter(p => currentUser.role === 'المدير' || p.owner === currentUser.id);
    content.innerHTML = `${pageHead('المشاريع', 'تابع التنفيذ والتسليمات بعد ما الصفقة تتحول لشغل.', '<button class="btn btn-primary" data-action="new-project">＋ مشروع جديد</button>')}<div class="kpi-grid"><div class="kpi-card"><div class="kpi-head">مشاريع مفتوحة <span class="kpi-icon">▦</span></div><div class="kpi-value">${fmt(projects.filter(p => p.status !== 'تم التسليم').length)}</div><div class="kpi-foot">محتاجة متابعة تنفيذ</div></div><div class="kpi-card"><div class="kpi-head">تم التسليم <span class="kpi-icon" style="color:var(--green)">✓</span></div><div class="kpi-value">${fmt(projects.filter(p => p.status === 'تم التسليم').length)}</div><div class="kpi-foot">مشاريع مكتملة</div></div><div class="kpi-card"><div class="kpi-head">قيمة المشاريع <span class="kpi-icon" style="color:var(--amber)">◇</span></div><div class="kpi-value" style="font-size:17px">${money(projects.reduce((s, p) => s + Number(p.value || 0), 0))}</div><div class="kpi-foot">قيمة مسجلة للمشاريع</div></div><div class="kpi-card"><div class="kpi-head">المسؤول عن التنفيذ <span class="kpi-icon" style="color:var(--violet)">♧</span></div><div class="kpi-value">${fmt(new Set(projects.map(p => p.owner).filter(Boolean)).size)}</div><div class="kpi-foot">أعضاء عليهم مشاريع</div></div></div><div class="panel table-panel"><div class="panel-head"><div><div class="panel-title">لوحة المشاريع</div><div class="panel-caption">حوّل الاتفاقات لمهام ومواعيد تسليم واضحة</div></div></div>${projects.length ? `<div class="table-wrap"><table><thead><tr><th>المشروع</th><th>العميل</th><th>المسؤول</th><th>قيمة المشروع</th><th>تاريخ التسليم</th><th>الحالة</th></tr></thead><tbody>${projects.map(p => `<tr><td><b>${enc(p.name)}</b><small style="display:block;color:#8492a4;margin-top:4px">${enc(p.service)}</small></td><td>${enc(p.customer)}</td><td>${enc(ownerName(p.owner))}</td><td>${money(p.value)}</td><td>${dayLabel(p.due)}</td><td><select class="mini-select project-status" data-id="${enc(p.id)}">${['جديد', 'جاري التنفيذ', 'مراجعة', 'تم التسليم', 'متوقف'].map(s => `<option ${p.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div>` : '<div class="empty-state">لا توجد مشاريع حتى الآن. أضف مشروعًا بعد تأكيد أول صفقة.</div>'}</div>`;
  }
  function renderActualReports() {
    const manager = currentUser.role === 'المدير';
    const leads = visibleLeads(), acts = shownActivities();
    const days = reportRange === 'all' ? null : Number(reportRange);
    const since = days ? (() => { const d = new Date(); d.setDate(d.getDate() - days + 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })() : '';
    const inRange = date => !since || String(date || '').slice(0, 10) >= since;
    const localDay = iso => { if (!iso) return ''; const d = new Date(iso); return Number.isNaN(d.getTime()) ? String(iso).slice(0, 10) : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
    const periodActs = acts.filter(a => inRange(localDay(a.at)));
    const contacts = periodActs.filter(a => a.kind === 'contact');
    const waCount = contacts.filter(a => /واتساب/.test(a.title || '')).length;
    const offers = state.offers.filter(o => manager || o.owner === currentUser.id);
    const periodOffers = offers.filter(o => inRange(o.date));
    const wonOffers = offers.filter(o => o.status === 'مقفول' && inRange(o.closedAt || o.date));
    const wonValue = wonOffers.reduce((s, o) => s + Number(o.value || 0), 0);
    const openValue = offers.filter(o => !['مقفول', 'مرفوض'].includes(o.status)).reduce((s, o) => s + Number(o.value || 0), 0);
    const rangeLabel = { '7': 'آخر ٧ أيام', '30': 'آخر ٣٠ يوم', '90': 'آخر ٩٠ يوم', all: 'كل الفترات' }[reportRange];

    const order = ['جديد', 'تم التواصل', 'مهتم', 'عرض سعر', 'تفاوض', 'عميل حالي'];
    const scoped = manager ? leads : leads.filter(l => l.owner === currentUser.id);
    const rank = l => order.indexOf(l.status || 'جديد');
    const funnel = order.map((s, i) => ({ s, n: scoped.filter(l => rank(l) >= i).length }));
    const lost = scoped.filter(l => l.status === 'غير مهتم').length;
    const base = Math.max(1, funnel[0].n + lost);
    const funnelHtml = funnel.map((f, i) => { const pct = Math.round(f.n / base * 100); const step = i ? Math.round(f.n / Math.max(1, funnel[i - 1].n) * 100) : 100; return `<div class="funnel-row" title="${enc(f.s)}: ${fmt(f.n)} عميل (${fmt(pct)}٪ من الإجمالي)"><span class="funnel-label">${i ? 'وصل لـ ' : ''}${enc(f.s)}</span><div class="funnel-track"><i style="width:${Math.max(f.n ? 2 : 0, pct)}%"></i></div><b>${fmt(f.n)}</b><small>${i ? `${fmt(step)}٪ من اللي قبلها` : 'كل العملاء'}</small></div>`; }).join('') + `<div class="funnel-row is-lost"><span class="funnel-label">غير مهتم</span><div class="funnel-track"><i style="width:${Math.round(lost / base * 100)}%"></i></div><b>${fmt(lost)}</b><small>${fmt(Math.round(lost / base * 100))}٪</small></div>`;

    const chartDays = Math.min(days || 30, 30);
    const dayList = Array.from({ length: chartDays }, (_, i) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - chartDays + 1 + i); const key = localDay(d.toISOString()); return { key, label: d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }), n: acts.filter(a => a.kind === 'contact' && localDay(a.at) === key).length }; });
    const peak = Math.max(1, ...dayList.map(d => d.n));
    const dailyTotal = dayList.reduce((s, d) => s + d.n, 0);
    const dailyHtml = `<div class="day-bars">${dayList.map((d, i) => `<div class="day-col" title="${enc(d.label)}: ${fmt(d.n)} تواصل"><i style="height:${d.n ? Math.max(4, d.n / peak * 100) : 0}%"></i>${d.n === peak && d.n ? `<em>${fmt(d.n)}</em>` : ''}${i % Math.ceil(chartDays / 7) === 0 || i === chartDays - 1 ? `<span>${enc(d.label)}</span>` : ''}</div>`).join('')}</div>`;

    const sellers = state.team.filter(m => m.role === 'سيلز' && m.approved !== false && (manager || m.id === currentUser.id));
    const sellerRows = sellers.map(m => {
      const mine = state.leads.filter(l => l.owner === m.id);
      const mineActs = state.activities.filter(a => a.userId === m.id && inRange(localDay(a.at)));
      const c = mineActs.filter(a => a.kind === 'contact').length, wa = mineActs.filter(a => a.kind === 'contact' && /واتساب/.test(a.title || '')).length;
      const hot = mine.filter(l => ['مهتم', 'عرض سعر', 'تفاوض'].includes(l.status)).length;
      const theirOffers = state.offers.filter(o => o.owner === m.id);
      const sent = theirOffers.filter(o => inRange(o.date)).length;
      const won = theirOffers.filter(o => o.status === 'مقفول' && inRange(o.closedAt || o.date));
      const wonV = won.reduce((s, o) => s + Number(o.value || 0), 0);
      const clients = mine.filter(l => l.status === 'عميل حالي').length;
      const conv = mine.length ? Math.round(clients / mine.length * 100) : 0;
      return { m, leads: mine.length, c, wa, hot, sent, won: won.length, wonV, conv };
    }).sort((a, b) => b.wonV - a.wonV || b.c - a.c);
    const maxC = Math.max(1, ...sellerRows.map(r => r.c));
    const teamHtml = sellerRows.length ? `<div class="table-wrap"><table class="report-table"><thead><tr><th>#</th><th>العضو</th><th>عملاء</th><th>تواصلات</th><th>منها واتساب</th><th>مهتمين</th><th>عروض</th><th>صفقات</th><th>قيمة المقفول</th><th>نسبة التحويل</th></tr></thead><tbody>${sellerRows.map((r, i) => `<tr><td>${fmt(i + 1)}</td><td><div class="business-cell">${avatar(r.m, 'small-avatar')}<b>${enc(r.m.name)}</b></div></td><td>${fmt(r.leads)}</td><td><div class="inline-bar"><i style="width:${r.c / maxC * 100}%"></i><span>${fmt(r.c)}</span></div></td><td>${fmt(r.wa)}</td><td>${fmt(r.hot)}</td><td>${fmt(r.sent)}</td><td>${fmt(r.won)}</td><td><b>${money(r.wonV)}</b></td><td>${fmt(r.conv)}٪</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty-state">أضف أعضاء للفريق عشان تتابع أداءهم.</div>';

    const sectorMap = new Map();
    scoped.forEach(l => { const k = l.sector || 'غير محدد'; const r = sectorMap.get(k) || { total: 0, touched: 0, hot: 0, won: 0 }; r.total++; if ((l.status || 'جديد') !== 'جديد') r.touched++; if (['مهتم', 'عرض سعر', 'تفاوض'].includes(l.status)) r.hot++; if (l.status === 'عميل حالي') r.won++; sectorMap.set(k, r); });
    const sectorRows = [...sectorMap.entries()].sort((a, b) => b[1].won - a[1].won || b[1].hot - a[1].hot || b[1].total - a[1].total);
    const sectorHtml = sectorRows.length ? `<div class="table-wrap"><table class="report-table"><thead><tr><th>القطاع</th><th>العملاء</th><th>اتواصلنا معاهم</th><th>مهتمين</th><th>اتقفلوا</th></tr></thead><tbody>${sectorRows.map(([k, r]) => `<tr><td><b>${enc(k)}</b></td><td>${fmt(r.total)}</td><td><div class="inline-bar"><i style="width:${r.touched / r.total * 100}%"></i><span>${fmt(r.touched)} · ${fmt(Math.round(r.touched / r.total * 100))}٪</span></div></td><td>${fmt(r.hot)}</td><td>${fmt(r.won)}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty-state">مفيش عملاء لسه.</div>';

    const activityHtml = periodActs.slice(0, 25).map(a => `<tr><td>${enc(a.title)}</td><td>${enc(a.detail)}</td><td>${enc(ownerName(a.userId))}</td><td>${dayLabel(localDay(a.at))}</td></tr>`).join('');
    const kpi = (label, value, foot, small = false) => `<div class="kpi-card"><div class="kpi-head">${label}</div><div class="kpi-value" ${small ? 'style="font-size:17px"' : ''}>${value}</div><div class="kpi-foot">${foot}</div></div>`;
    content.innerHTML = `${pageHead('التقارير', 'أداء الفريق ورحلة العملاء محسوبين من اللي اتسجل في السيستم.', `<div class="range-tabs" role="tablist">${['7', '30', '90', 'all'].map(r => `<button type="button" class="${reportRange === r ? 'active' : ''}" data-range="${r}">${{ '7': '٧ أيام', '30': '٣٠ يوم', '90': '٩٠ يوم', all: 'الكل' }[r]}</button>`).join('')}</div><button class="btn btn-quiet" data-action="export-csv">↓ تصدير العملاء</button>`)}
      <div class="kpi-grid">${kpi('تواصلات', fmt(contacts.length), `${rangeLabel} · منها ${fmt(waCount)} واتساب`)}${kpi('عروض أسعار اتعملت', fmt(periodOffers.length), `بقيمة ${money(periodOffers.reduce((s, o) => s + Number(o.value || 0), 0))}`)}${kpi('صفقات مقفولة', money(wonValue), `${fmt(wonOffers.length)} صفقة · ${rangeLabel}`, true)}${kpi('عروض مفتوحة', money(openValue), 'مستنية قرار العميل', true)}</div>
      <div class="dashboard-grid"><div class="panel"><div class="panel-head"><div><div class="panel-title">رحلة العملاء</div><div class="panel-caption">كام عميل وصل لكل مرحلة — الحالة الحالية لكل العملاء${manager ? '' : ' اللي معاك'}</div></div></div><div class="funnel">${funnelHtml}</div></div>
      <div class="panel"><div class="panel-head"><div><div class="panel-title">التواصلات اليومية</div><div class="panel-caption">آخر ${fmt(chartDays)} يوم · ${fmt(dailyTotal)} تواصل</div></div></div>${dailyHtml}</div></div>
      <div class="panel table-panel"><div class="panel-head"><div><div class="panel-title">ترتيب الفريق</div><div class="panel-caption">${rangeLabel} · مترتبين بقيمة الصفقات المقفولة ثم التواصلات. «عملاء» و«مهتمين» و«نسبة التحويل» بالحالة الحالية.</div></div></div>${teamHtml}</div>
      <div class="panel table-panel"><div class="panel-head"><div><div class="panel-title">أداء القطاعات</div><div class="panel-caption">أنهي نوع نشاط بيستجيب أكتر — ركّز عليه</div></div></div>${sectorHtml}</div>
      <div class="panel table-panel"><div class="panel-head"><div><div class="panel-title">آخر النشاط</div><div class="panel-caption">${fmt(periodActs.length)} نشاط · ${rangeLabel}</div></div></div>${activityHtml ? `<div class="table-wrap"><table><thead><tr><th>النشاط</th><th>التفاصيل</th><th>العضو</th><th>التاريخ</th></tr></thead><tbody>${activityHtml}</tbody></table></div>` : '<div class="empty-state">مفيش نشاط في الفترة دي.</div>'}</div>`;
    $$('[data-range]').forEach(b => b.addEventListener('click', () => { reportRange = b.dataset.range; renderActualReports(); }));
  }

  function renderSettings() {
    const manager = currentUser.role === 'المدير';
    const conf = cfg();
    const salesPanel = manager ? `<div class="panel"><div class="panel-head"><div><div class="panel-title">أدوات المبيعات</div><div class="panel-caption">بتتطبق على الفريق كله</div></div></div><div class="settings-row"><div><b>قوالب رسائل واتساب</b><small>${fmt(conf.templates.length)} قالب · بيتختار تلقائيًا حسب قطاع العميل</small></div><button class="btn btn-quiet btn-sm" data-action="edit-templates">تعديل</button></div><div class="settings-row"><div><b>باقات الخدمات والأسعار</b><small>${fmt(conf.packages.length)} باقة تظهر في عروض الأسعار</small></div><button class="btn btn-quiet btn-sm" data-action="edit-packages">تعديل</button></div><div class="settings-row"><div><b>بيانات الشركة وشروط العرض</b><small>${enc(conf.company.name)}${conf.company.phone ? ` · ${enc(conf.company.phone)}` : ' · ضيف رقم تليفون الشركة'}</small></div><button class="btn btn-quiet btn-sm" data-action="edit-company">تعديل</button></div></div>` : '';
    const managerPanel = manager ? `${salesPanel}<div class="panel"><div class="panel-head"><div><div class="panel-title">هدف الإيرادات الشهري</div><div class="panel-caption">يظهر في لوحة المتابعة الرئيسية</div></div></div><label class="form-label">الهدف بالجنيه المصري</label><input id="targetInput" class="field" type="number" min="0" value="${Number(state.target)}"><div class="settings-row"><span>أعضاء السيلز</span><b>${fmt(state.team.filter(m => m.role === 'سيلز').length)} أعضاء</b></div><div class="settings-row"><span>إدارة الحسابات</span><b>من صفحة فريق السيلز</b></div></div><div class="panel"><div class="panel-head"><div><div class="panel-title">إدارة العملاء</div><div class="panel-caption">استيراد قاعدة العملاء أو تصدير نسخة منها</div></div></div><button class="btn" data-action="import">⇧ استيراد ملف CSV للعملاء</button> <button class="btn" data-action="export-csv">↓ تنزيل العملاء CSV</button><div class="settings-row"><div><b>تخزين البيانات</b><small>${apiMode ? 'قاعدة بيانات محفوظة على الخادم' : 'محفوظة محليًا في المتصفح'}</small></div><span class="status-pill">${apiMode ? 'خادم' : 'محلي'}</span></div></div>` : `<div class="panel"><div class="panel-head"><div><div class="panel-title">مساحة حسابك</div><div class="panel-caption">العملاء والتحديثات المرتبطة بحسابك</div></div></div><div class="settings-row"><span>اسم المستخدم</span><b>${enc(currentUser.username || currentUser.email)}</b></div><div class="settings-row"><span>الصلاحية</span><b>${enc(currentUser.role)}</b></div></div>`;
    content.innerHTML = `${pageHead('الإعدادات', 'إدارة حسابك ومساحة العمل.', manager ? '<button class="btn btn-primary" data-action="save-target">حفظ الهدف</button>' : '')}<div class="view-grid"><div class="panel"><div class="panel-head"><div><div class="panel-title">حسابك الشخصي</div><div class="panel-caption">بيانات دخول منفصلة لكل عضو</div></div></div><div class="settings-row"><span>اسم الحساب</span><b>${enc(currentUser.name)}</b></div><div class="settings-row"><span>اسم المستخدم</span><b>${enc(currentUser.username || currentUser.email)}</b></div><div class="settings-row"><span>نوع الحساب</span><b>${enc(currentUser.role)}</b></div><button class="btn btn-primary" style="margin-top:13px" data-action="change-password">تغيير كلمة المرور</button></div>${managerPanel}<div class="panel"><div class="panel-head"><div><div class="panel-title">جلسة آمنة</div><div class="panel-caption">${apiMode ? 'تسجيل دخول من الخادم' : 'نسخة العرض المحلية'}</div></div></div><div class="settings-row"><div><b>صلاحيات الحساب</b><small>${manager ? 'مدير مساحة العمل' : 'سيلز — تظهر لك العملاء المسندة لك والمتاحة للاستلام'}</small></div><span class="status-pill">${apiMode ? 'مفعّل' : 'عرض'}</span></div><div style="margin-top:12px;color:#9daab9;font-size:8px;line-height:2">${apiMode ? 'كلمة المرور لا تظهر لباقي الأعضاء، ويُسمح بتغييرها من هنا.' : 'في نسخة العرض، كلمات المرور محلية وغير مناسبة لحسابات فعلية. شغّل الخادم لإنشاء حسابات الفريق.'}</div></div></div>`;
  }

  function openModal(title, body, onSave, saveLabel = 'حفظ') {
    modalRoot.innerHTML = `<div class="modal-backdrop"><form class="modal" id="modalForm"><div class="modal-head"><h3>${enc(title)}</h3><button type="button" class="modal-close" aria-label="إغلاق">×</button></div><div class="modal-body">${body}</div><div class="modal-actions"><button class="btn btn-primary" type="submit">${enc(saveLabel)}</button><button class="btn btn-quiet" type="button" data-cancel>إلغاء</button></div></form></div>`;
    $('.modal-close').onclick = closeModal; $('[data-cancel]').onclick = closeModal;
    $('.modal-backdrop').addEventListener('click', e => { if (e.target.classList.contains('modal-backdrop')) closeModal(); });
    $('#modalForm').addEventListener('submit', e => {
      e.preventDefault();
      try {
        const result = onSave(new FormData(e.currentTarget));
        if (result && typeof result.then === 'function') result.then(value => { if (value !== false) closeModal(); }).catch(error => toast(error.message || 'تعذر حفظ البيانات'));
        else if (result !== false) closeModal();
      } catch (error) { toast(error.message || 'تعذر حفظ البيانات'); }
    });
  }
  function closeModal() { modalRoot.innerHTML = ''; }
  function leadModal(lead = null) {
    const managers = state.team.filter(m => m.role === 'سيلز');
    const body = `<div class="form-grid"><div><label class="form-label">اسم النشاط *</label><input required name="name" class="field" value="${enc(lead?.name || '')}" placeholder="مثال: مطعم أو شركة"></div><div><label class="form-label">القطاع</label><select name="sector" class="field">${SECTORS.map(s => `<option ${lead?.sector === s ? 'selected' : ''}>${enc(s)}</option>`).join('')}</select></div><div class="full"><label class="form-label">رابط واتساب المنشور للنشاط *</label><input required name="whatsapp" type="url" class="field" value="${enc(lead?.whatsapp || '')}" placeholder="https://wa.me/201... أو رابط WhatsApp منشور"><small class="page-subtitle">هنضيف النشاط فقط لما يكون رابط واتساب متاحًا ومنشورًا.</small></div><div><label class="form-label">رقم النشاط المنشور</label><input name="phones" class="field" value="${enc(lead?.phones || '')}" placeholder="رقم منشور للنشاط"></div><div><label class="form-label">المسؤول</label><select name="owner" class="field"><option value="">غير مُعيّن</option>${managers.map(m => `<option value="${enc(m.id)}" ${(lead?.owner || (currentUser.role === 'سيلز' ? currentUser.id : '')) === m.id ? 'selected' : ''}>${enc(m.name)}</option>`).join('')}</select></div><div class="full"><label class="form-label">المنطقة / العنوان</label><input name="address" class="field" value="${enc(lead?.address || '')}" placeholder="المدينة والمنطقة"></div><div class="full"><label class="form-label">ملاحظات</label><textarea name="note" class="field textarea" placeholder="احتياج النشاط أو تفاصيل مهمة">${enc(lead?.note || '')}</textarea></div></div>`;
    openModal(lead ? 'تعديل بيانات النشاط' : 'إضافة عميل جديد', body, form => {
      const name = form.get('name')?.trim(); if (!name) return false;
      const whatsapp = form.get('whatsapp')?.trim(); if (!/(?:wa\.me\/|phone=)\+?\d{10,15}/i.test(whatsapp || '')) { toast('أدخل رابط واتساب منشورًا يحتوي على رقم صحيح'); return false; }
      const phones = `واتساب: +${whatsappDigits(whatsapp)}`;
      if (lead) { Object.assign(lead, { name, sector: form.get('sector'), phones, whatsapp, owner: currentUser.role === 'المدير' ? form.get('owner') : currentUser.id, address: form.get('address'), note: form.get('note') }); addActivity('update', 'تحديث بيانات عميل', name, lead.id); }
      else { const item = { id: `MAD-${Date.now()}`, name, sector: form.get('sector'), phones, whatsapp, owner: currentUser.role === 'المدير' ? form.get('owner') : currentUser.id, address: form.get('address'), note: form.get('note'), status: 'جديد', createdAt: today(), source: '', email: '', website: '', opportunity: '' }; state.leads.unshift(item); addActivity('lead', 'إضافة عميل جديد', name, item.id); }
      save(); render(); toast(lead ? 'تم تحديث بيانات النشاط' : 'العميل اتضاف بنجاح');
    });
  }
  function viewLead(id) {
    const lead = state.leads.find(l => l.id === id); if (!lead) return;
    const phone = safePhone(lead.phones); const wa = whatsappUrl(lead); const activity = state.activities.filter(a => a.leadId === id).slice(0, 6);
    const unclaimed = currentUser.role === 'سيلز' && !lead.owner;
    const canEdit = currentUser.role === 'المدير' || lead.owner === currentUser.id;
    const body = `<div class="business-cell" style="margin-bottom:14px"><span class="business-logo" style="width:38px;height:38px">${enc(initials(lead.name))}</span><div><b>${enc(lead.name)}</b><small>${enc(lead.sector || 'قطاع غير محدد')}</small></div></div><div class="view-grid"><div><label class="form-label">رقم واتساب المنشور</label><div class="settings-row">${enc(lead.phones || `+${whatsappDigits(lead.whatsapp)}`)}</div></div><div><label class="form-label">مسؤول المتابعة</label><div class="settings-row">${enc(ownerName(lead.owner))}</div></div><div><label class="form-label">المنطقة</label><div class="settings-row">${enc(lead.address || 'غير مسجلة')}</div></div><div><label class="form-label">حالة الفرصة</label><div class="settings-row"><span class="status-pill ${statusClass(lead.status)}">${enc(lead.status)}</span></div></div></div><div class="panel" style="margin-top:12px"><div class="panel-title">فرصة برمجية محتملة</div><p class="page-subtitle">${enc(lead.opportunity || 'اسأل عن احتياج النشاط الأول، ثم اقترح حلًا مناسبًا.')}</p></div>${lead.note ? `<p class="page-subtitle">${enc(lead.note)}</p>` : ''}<div class="panel" style="margin-top:12px"><div class="panel-title">سجل التواصل</div><div class="activity-list" style="margin-top:10px">${activity.map(a => `<div class="activity-row"><span class="activity-symbol">${a.kind === 'contact' ? '↗' : '◉'}</span><div><b>${enc(a.title)}</b><small>${enc(a.detail)}</small></div><span class="activity-time">${dayLabel(a.at?.slice(0, 10))}</span></div>`).join('') || '<div class="empty-state" style="padding:16px">مفيش تواصل مسجل لحد دلوقتي.</div>'}</div></div><div class="modal-actions" style="padding:14px 0 0;border:0;justify-content:flex-start">${wa ? `<button class="btn btn-primary" type="button" data-action="wa-message" data-id="${enc(id)}">◉ رسالة واتساب جاهزة</button>` : ''}${canEdit ? `<button class="btn" type="button" data-action="new-offer" data-id="${enc(id)}">▤ عرض سعر</button>` : ''}${unclaimed ? `<button class="btn btn-primary" type="button" data-action="claim-lead" data-id="${enc(id)}">استلم العميل</button>` : `<button class="btn" type="button" data-action="log-contact" data-id="${enc(id)}">＋ تسجيل تواصل</button>`}${canEdit ? `<button class="btn" type="button" data-action="edit-lead" data-id="${enc(id)}">✎ تعديل</button><button class="btn btn-quiet" type="button" data-action="delete-lead" data-id="${enc(id)}">حذف العميل</button>` : ''}</div>`;
    openModal('تفاصيل العميل', body, () => {} , 'إغلاق');
    $('#modalForm').addEventListener('submit', e => { e.preventDefault(); closeModal(); });
  }
  function contactModal(id) {
    const lead = state.leads.find(l => l.id === id); if (!lead) return;
    const body = `<div class="form-grid"><div><label class="form-label">طريقة التواصل</label><select class="field" name="method"><option>مكالمة</option><option>واتساب</option><option>رسالة</option><option>اجتماع</option></select></div><div><label class="form-label">النتيجة</label><select class="field" name="result"><option>لم يرد</option><option>تم التواصل</option><option>مهتم</option><option>طلب عرض سعر</option><option>متابعة لاحقًا</option><option>غير مهتم</option></select></div><div class="full"><label class="form-label">ملخص المكالمة / الرسالة</label><textarea class="field textarea" name="detail" placeholder="اكتب أهم نقطة اتقالت"></textarea></div><div><label class="form-label">موعد المتابعة القادم</label><input class="field" name="follow" type="date"></div></div>`;
    openModal(`تسجيل تواصل — ${lead.name}`, body, form => {
      const method = form.get('method'), result = form.get('result'), detail = form.get('detail')?.trim() || result;
      addActivity('contact', `تواصل ${method} مع ${lead.name}`, `${result}${detail && detail !== result ? ` · ${detail}` : ''}${form.get('follow') ? ` · متابعة ${form.get('follow')}` : ''}`, id);
      lead.lastContact = today(); lead.followUp = form.get('follow') || ''; const statusMap = { 'تم التواصل': 'تم التواصل', 'مهتم': 'مهتم', 'طلب عرض سعر': 'عرض سعر', 'غير مهتم': 'غير مهتم' }; if (statusMap[result]) lead.status = statusMap[result];
      save(); render(); toast('تم تسجيل التواصل والمتابعة');
    }, 'تسجيل التواصل');
  }
  function rescheduleFollowup(id) {
    const lead = state.leads.find(l => l.id === id); if (!lead) return;
    const body = `<div><label class="form-label">موعد المتابعة الجديد *</label><input required class="field" type="date" name="follow" min="${today()}" value="${enc(lead.followUp || today())}"></div><p class="page-subtitle">سيظهر الموعد في مركز المتابعات لك وللمدير.</p>`;
    openModal(`تأجيل متابعة — ${lead.name}`, body, form => {
      const date = form.get('follow'); if (!date) return false;
      lead.followUp = date; addActivity('update', `تأجيل متابعة ${lead.name}`, `الموعد الجديد: ${date}`, lead.id);
      save(); render(); toast('تم تحديث موعد المتابعة');
    }, 'حفظ الموعد');
  }
  function offerItems(offer) {
    if (Array.isArray(offer?.items) && offer.items.length) return offer.items;
    return [{ name: offer?.service || 'خدمة', desc: '', qty: 1, price: Number(offer?.value || 0) }];
  }
  function offerTotals(items, discount) {
    const subtotal = items.reduce((s, it) => s + Number(it.price || 0) * Number(it.qty || 1), 0);
    const off = Math.round(subtotal * Math.min(100, Math.max(0, Number(discount || 0))) / 100);
    return { subtotal, off, total: subtotal - off };
  }
  function nextQuoteNumber() {
    const year = new Date().getFullYear(); const prefix = `Q-${year}-`;
    const max = state.offers.map(o => String(o.number || '')).filter(n => n.startsWith(prefix)).reduce((m, n) => Math.max(m, Number(n.slice(prefix.length)) || 0), 0);
    return `${prefix}${String(max + 1).padStart(3, '0')}`;
  }
  function offerModal(leadId = null, offerId = null) {
    const existing = offerId ? state.offers.find(o => o.id === offerId) : null;
    if (offerId && !existing) return;
    const available = visibleLeads().filter(l => currentUser.role === 'المدير' || l.owner === currentUser.id);
    if (!available.length) return toast('استلم عميل الأول عشان تعمل له عرض سعر');
    const selectedLead = existing?.leadId || leadId || '';
    const packages = cfg().packages; const quote = cfg().quote;
    const existingItems = existing ? offerItems(existing) : [];
    const pkgRow = (p, i) => { const used = existingItems.find(it => it.pkg === p.id || it.name === p.name); return `<label class="quote-pkg"><input type="checkbox" name="pkg_${i}" ${used ? 'checked' : ''}><span><b>${enc(p.name)}</b><small>${enc(p.desc || '')}</small></span><input class="field quote-qty" type="number" min="1" name="qty_${i}" value="${Number(used?.qty || 1)}" title="الكمية"><input class="field quote-price" type="number" min="0" name="price_${i}" value="${Number(used?.price ?? p.price ?? 0)}" title="السعر"></label>`; };
    const extras = existingItems.filter(it => !packages.some(p => p.id === it.pkg || p.name === it.name));
    const customRow = (it, i) => `<div class="quote-custom"><input class="field" name="cname_${i}" placeholder="بند إضافي (اختياري)" value="${enc(it?.name || '')}"><input class="field quote-qty" type="number" min="1" name="cqty_${i}" value="${Number(it?.qty || 1)}"><input class="field quote-price" type="number" min="0" name="cprice_${i}" placeholder="السعر" value="${it ? Number(it.price || 0) : ''}"></div>`;
    const customCount = Math.max(2, extras.length + 1);
    const validity = existing?.validUntil || (() => { const d = new Date(); d.setDate(d.getDate() + Number(quote.validityDays || 14)); return d.toISOString().slice(0, 10); })();
    const body = `<div class="form-grid"><div class="full"><label class="form-label">العميل *</label><select required name="lead" class="field">${available.map(l => `<option value="${enc(l.id)}" ${l.id === selectedLead ? 'selected' : ''}>${enc(l.name)}</option>`).join('')}</select></div><div class="full"><label class="form-label">عنوان العرض</label><input name="service" class="field" placeholder="مثال: موقع ومنيو أونلاين" value="${enc(existing?.service || '')}"></div></div>
      <label class="form-label">اختار الباقات (تقدر تعدّل الكمية والسعر)</label><div class="quote-head"><span>البند</span><span>الكمية</span><span>السعر</span></div><div class="quote-pkgs">${packages.map(pkgRow).join('')}</div>
      <label class="form-label">بنود إضافية</label>${Array.from({ length: customCount }, (_, i) => customRow(extras[i], i)).join('')}
      <div class="form-grid"><div><label class="form-label">خصم %</label><input name="discount" type="number" min="0" max="100" class="field" value="${Number(existing?.discount || 0)}"></div><div><label class="form-label">العرض ساري لحد</label><input name="validUntil" type="date" class="field" value="${enc(validity)}"></div><div><label class="form-label">الحالة</label><select name="status" class="field">${OFFER_STATUSES.map(s => `<option ${(existing?.status || 'مسودة') === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div><div><label class="form-label">موعد قرار متوقع</label><input name="due" type="date" class="field" value="${enc(existing?.due || '')}"></div><div class="full"><label class="form-label">ملاحظات تظهر في العرض</label><textarea name="notes" class="field textarea" placeholder="مدة التنفيذ، طريقة الدفع، أي تفاصيل للعميل">${enc(existing?.notes || '')}</textarea></div></div>
      <div class="quote-total" id="quoteTotal"></div>`;
    const collect = form => {
      const items = [];
      packages.forEach((p, i) => { if (form.get(`pkg_${i}`)) items.push({ pkg: p.id, name: p.name, desc: p.desc || '', qty: Math.max(1, Number(form.get(`qty_${i}`) || 1)), price: Math.max(0, Number(form.get(`price_${i}`) || 0)) }); });
      for (let i = 0; i < customCount; i++) { const name = String(form.get(`cname_${i}`) || '').trim(); if (name) items.push({ name, desc: '', qty: Math.max(1, Number(form.get(`cqty_${i}`) || 1)), price: Math.max(0, Number(form.get(`cprice_${i}`) || 0)) }); }
      return items;
    };
    openModal(existing ? `تعديل عرض ${existing.number || ''}` : 'عرض سعر جديد', body, form => {
      const lead = state.leads.find(l => l.id === form.get('lead')); if (!lead) return false;
      const items = collect(form); if (!items.length) { toast('اختار باقة أو اكتب بند واحد على الأقل'); return false; }
      const discount = Math.min(100, Math.max(0, Number(form.get('discount') || 0))); const totals = offerTotals(items, discount);
      const service = String(form.get('service') || '').trim() || items.map(it => it.name).join(' + ');
      const status = form.get('status');
      const data = { leadId: lead.id, service, items, discount, value: totals.total, status, due: form.get('due'), validUntil: form.get('validUntil'), notes: String(form.get('notes') || '').trim() };
      if (existing) {
        const wasClosed = existing.status === 'مقفول'; Object.assign(existing, data); if (status === 'مقفول' && !wasClosed) existing.closedAt = today();
        if (status === 'مقفول') lead.status = 'عميل حالي';
        addActivity('offer', `تعديل عرض ${existing.number || ''}`, `${lead.name} · ${money(existing.value)}`, lead.id); save(); render(); toast('تم تحديث عرض السعر'); return true;
      }
      const offer = { id: `O-${Date.now()}`, number: nextQuoteNumber(), ...data, owner: currentUser.role === 'سيلز' ? currentUser.id : lead.owner, date: today(), ...(status === 'مقفول' ? { closedAt: today() } : {}) };
      state.offers.unshift(offer);
      if (status === 'مقفول') lead.status = 'عميل حالي'; else if (['جديد', 'تم التواصل', 'مهتم'].includes(lead.status)) lead.status = 'عرض سعر';
      addActivity('offer', `عرض سعر ${offer.number}`, `${lead.name} · ${offer.service} · ${money(offer.value)}`, lead.id); save(); render();
      toast(`تم حفظ العرض ${offer.number} — تقدر تطبعه PDF من صفحة العروض`); return true;
    }, existing ? 'حفظ التعديل' : 'حفظ العرض');
    $('.modal').classList.add('modal-wide');
    const update = () => { const form = new FormData($('#modalForm')); const t = offerTotals(collect(form), form.get('discount')); $('#quoteTotal').innerHTML = `<span>الإجمالي قبل الخصم <b>${money(t.subtotal)}</b></span>${t.off ? `<span>الخصم <b>- ${money(t.off)}</b></span>` : ''}<span class="quote-grand">الإجمالي <b>${money(t.total)}</b></span>`; };
    $('#modalForm').addEventListener('input', update); $('#modalForm').addEventListener('change', update); update();
  }
  function quoteHtml(offer) {
    const c = cfg().company; const q = cfg().quote; const lead = state.leads.find(l => l.id === offer.leadId) || {};
    const items = offerItems(offer); const t = offerTotals(items, offer.discount); const seller = userById(offer.owner) || currentUser;
    const origin = location.origin && location.origin !== 'null' ? location.origin : '';
    const lines = text => enc(text).replace(/\n/g, '<br>');
    return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>عرض سعر ${enc(offer.number || '')} — ${enc(lead.name || '')}</title><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet"><style>
      @page{size:A4;margin:16mm 14mm}*{box-sizing:border-box}body{margin:0;font:400 12.5px/1.75 'IBM Plex Sans Arabic',Tahoma,sans-serif;color:#1b2533;-webkit-print-color-adjust:exact;print-color-adjust:exact}
      .head{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #164e63;padding-bottom:14px}.brand{display:flex;gap:12px;align-items:center}.brand img{width:54px;height:54px;border-radius:12px}.brand b{font-size:22px;letter-spacing:.5px;display:block}.brand small{color:#5c6b7d}
      .meta{text-align:left;font-size:12px;color:#425166}.meta h1{margin:0 0 4px;font-size:22px;color:#164e63}.meta div{direction:rtl}
      .parties{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:18px 0}.box{background:#f2f6f9;border-radius:10px;padding:12px 14px}.box h3{margin:0 0 4px;font-size:11px;color:#5c6b7d;font-weight:500}.box b{font-size:14px}
      .title{font-size:15px;font-weight:600;margin:6px 0 10px}table{width:100%;border-collapse:collapse}th{background:#164e63;color:#fff;font-weight:500;padding:9px 10px;text-align:right;font-size:12px}th:first-child{border-radius:0 8px 0 0}th:last-child{border-radius:8px 0 0 0}
      td{padding:10px;border-bottom:1px solid #e1e8ee;vertical-align:top}td small{display:block;color:#6a788a;font-size:11px}.num{text-align:left;white-space:nowrap}
      .totals{margin-top:12px;margin-right:auto;width:300px}.totals div{display:flex;justify-content:space-between;padding:6px 10px}.totals .grand{background:#164e63;color:#fff;border-radius:8px;font-size:15px;font-weight:700}
      .notes{margin-top:18px;display:grid;grid-template-columns:1fr 1fr;gap:14px}.notes .box{background:#fff;border:1px solid #e1e8ee}.foot{margin-top:26px;border-top:1px solid #e1e8ee;padding-top:10px;color:#6a788a;font-size:11px;display:flex;justify-content:space-between}
    </style></head><body>
      <div class="head"><div class="brand">${origin ? `<img src="${origin}/buildora-mark.jpg" alt="" onerror="this.remove()">` : ''}<div><b>${enc(c.name)}</b><small>${enc(c.tagline || '')}</small></div></div><div class="meta"><h1>عرض سعر</h1><div>رقم: <b>${enc(offer.number || offer.id)}</b></div><div>التاريخ: ${enc(offer.date || today())}</div>${offer.validUntil ? `<div>ساري حتى: ${enc(offer.validUntil)}</div>` : ''}</div></div>
      <div class="parties"><div class="box"><h3>مقدم إلى</h3><b><bdi>${enc(lead.name || '—')}</bdi></b>${lead.address ? `<div><bdi>${enc(lead.address)}</bdi></div>` : ''}${whatsappDigits(lead.whatsapp) ? `<div dir="ltr" style="text-align:right">+${enc(whatsappDigits(lead.whatsapp))}</div>` : ''}</div><div class="box"><h3>من</h3><b>${enc(c.name)}</b>${seller?.name ? `<div>مسؤول الحساب: ${enc(seller.name)}</div>` : ''}${c.phone ? `<div dir="ltr" style="text-align:right">${enc(c.phone)}</div>` : ''}${c.email ? `<div>${enc(c.email)}</div>` : ''}${c.address ? `<div>${enc(c.address)}</div>` : ''}</div></div>
      <div class="title">${enc(offer.service || 'تفاصيل العرض')}</div>
      <table><thead><tr><th style="width:42px">#</th><th>البند</th><th class="num" style="width:70px">الكمية</th><th class="num" style="width:120px">السعر</th><th class="num" style="width:130px">الإجمالي</th></tr></thead><tbody>${items.map((it, i) => `<tr><td>${i + 1}</td><td><b>${enc(it.name)}</b>${it.desc ? `<small>${enc(it.desc)}</small>` : ''}</td><td class="num">${fmt(it.qty || 1)}</td><td class="num"><bdi>${money(it.price)}</bdi></td><td class="num"><bdi>${money(Number(it.price || 0) * Number(it.qty || 1))}</bdi></td></tr>`).join('')}</tbody></table>
      <div class="totals"><div><span>الإجمالي</span><b><bdi>${money(t.subtotal)}</bdi></b></div>${t.off ? `<div><span>خصم ${fmt(offer.discount)}٪</span><b><bdi>${money(t.off)}</bdi></b></div>` : ''}<div class="grand"><span>المطلوب</span><span><bdi>${money(t.total)}</bdi></span></div></div>
      <div class="notes">${offer.notes ? `<div class="box"><h3>ملاحظات</h3>${lines(offer.notes)}</div>` : '<div></div>'}${q.terms ? `<div class="box"><h3>الشروط</h3>${lines(q.terms)}</div>` : ''}</div>
      <div class="foot"><span>${enc(c.name)} — ${enc(c.tagline || '')}</span><span>شكرًا لثقتكم</span></div>
    </body></html>`;
  }
  function printQuote(id) {
    const offer = state.offers.find(o => o.id === id); if (!offer) return;
    $('#quoteFrame')?.remove();
    const frame = document.createElement('iframe'); frame.id = 'quoteFrame'; frame.title = 'عرض السعر'; frame.style.cssText = 'position:fixed;width:0;height:0;border:0;left:-9999px;top:0';
    document.body.append(frame);
    const doc = frame.contentDocument; doc.open(); doc.write(quoteHtml(offer)); doc.close();
    const go = async () => { try { await Promise.race([doc.fonts?.ready, new Promise(r => setTimeout(r, 1500))]); } catch {} frame.contentWindow.focus(); frame.contentWindow.print(); };
    if (doc.readyState === 'complete') go(); else frame.addEventListener('load', go, { once: true });
    toast('اختار «حفظ كـ PDF» من نافذة الطباعة');
  }
  function waQuote(id) {
    const offer = state.offers.find(o => o.id === id); if (!offer) return;
    const lead = state.leads.find(l => l.id === offer.leadId); const digits = whatsappDigits(lead?.whatsapp);
    if (!digits) return toast('مفيش رقم واتساب للعميل ده');
    const items = offerItems(offer); const t = offerTotals(items, offer.discount); const c = cfg().company;
    const text = `أهلًا ${lead.name} 👋\nده ملخص عرض السعر رقم ${offer.number || ''} من ${c.name}:\n${items.map(it => `• ${it.name}${Number(it.qty) > 1 ? ` × ${it.qty}` : ''}: ${money(Number(it.price || 0) * Number(it.qty || 1))}`).join('\n')}${t.off ? `\nخصم ${offer.discount}%: - ${money(t.off)}` : ''}\nالإجمالي: ${money(t.total)}${offer.validUntil ? `\nالعرض ساري حتى ${offer.validUntil}` : ''}\nهبعتلك ملف العرض PDF كامل حالًا.`;
    window.open(makeWhatsAppLink(digits, lead, text), '_blank', 'noopener');
    if (offer.status === 'مسودة' && canEditLead(lead)) { offer.status = 'مرسل'; addActivity('contact', `تواصل واتساب مع ${lead.name}`, `إرسال عرض السعر ${offer.number || ''}`, lead.id); save(); render(); }
    toast('اتفتح واتساب بملخص العرض — ابعت ملف الـ PDF في نفس المحادثة');
  }
  function saveConfig(patch, message) {
    state.config = { ...cfg(), ...patch }; addActivity('settings', 'تحديث إعدادات المبيعات', message); save(); render(); toast(message); return true;
  }
  function templatesModal() {
    if (currentUser.role !== 'المدير') return;
    const list = [...cfg().templates, { id: '', title: '', match: '', body: '' }];
    const block = (t, i) => `<div class="tpl-block"><div class="form-grid"><div><label class="form-label">اسم القالب</label><input class="field" name="title_${i}" value="${enc(t.title)}" placeholder="${t.id ? '' : 'قالب جديد (اختياري)'}"></div><div><label class="form-label">يتختار تلقائيًا للقطاعات اللي فيها</label><input class="field" name="match_${i}" value="${enc(t.match)}" placeholder="مثال: مطاعم,كافيه"></div></div><label class="form-label">نص الرسالة ${t.id ? '(امسح النص عشان تحذف القالب)' : ''}</label><textarea class="field textarea" name="body_${i}">${enc(t.body)}</textarea><input type="hidden" name="id_${i}" value="${enc(t.id)}"></div>`;
    openModal('قوالب رسائل واتساب', `<p class="page-subtitle">استخدم المتغيرات دي جوه الرسالة وهتتبدل تلقائيًا: ${PLACEHOLDERS.map(p => `<code>${enc(p)}</code>`).join(' ')}. القالب اللي ملوش قطاعات بيظهر في القائمة بس، والقالب «تعريف عام» هو الافتراضي.</p>${list.map(block).join('')}<button type="button" class="text-link" id="resetTemplates">رجّع القوالب الأصلية</button>`, form => {
      const templates = list.map((_, i) => ({ id: form.get(`id_${i}`) || `t-${Date.now()}-${i}`, title: String(form.get(`title_${i}`) || '').trim() || `قالب ${i + 1}`, match: String(form.get(`match_${i}`) || '').trim(), body: String(form.get(`body_${i}`) || '').trim() })).filter(t => t.body);
      if (!templates.length) { toast('لازم قالب واحد على الأقل'); return false; }
      return saveConfig({ templates }, 'تم حفظ قوالب واتساب');
    }, 'حفظ القوالب');
    $('.modal').classList.add('modal-wide');
    $('#resetTemplates').onclick = () => { if (confirm('ترجع القوالب الأصلية وتمسح تعديلاتك؟')) { closeModal(); saveConfig({ templates: DEFAULT_CONFIG.templates }, 'رجعت القوالب الأصلية'); } };
  }
  function packagesModal() {
    if (currentUser.role !== 'المدير') return;
    const list = [...cfg().packages, { id: '', name: '', desc: '', price: '' }, { id: '', name: '', desc: '', price: '' }];
    const row = (p, i) => `<div class="pkg-edit"><input class="field" name="name_${i}" value="${enc(p.name)}" placeholder="اسم باقة جديدة (اختياري)"><input class="field quote-price" type="number" min="0" name="price_${i}" value="${enc(p.price)}" placeholder="السعر"><input class="field pkg-desc" name="desc_${i}" value="${enc(p.desc)}" placeholder="وصف قصير يظهر في عرض السعر"><input type="hidden" name="id_${i}" value="${enc(p.id)}"></div>`;
    openModal('باقات الخدمات والأسعار', `<p class="page-subtitle">الباقات دي بتظهر في عرض السعر. امسح اسم الباقة عشان تحذفها.</p>${list.map(row).join('')}`, form => {
      const packages = list.map((_, i) => ({ id: form.get(`id_${i}`) || `p-${Date.now()}-${i}`, name: String(form.get(`name_${i}`) || '').trim(), desc: String(form.get(`desc_${i}`) || '').trim(), price: Math.max(0, Number(form.get(`price_${i}`) || 0)) })).filter(p => p.name);
      if (!packages.length) { toast('لازم باقة واحدة على الأقل'); return false; }
      return saveConfig({ packages }, 'تم حفظ الباقات');
    }, 'حفظ الباقات');
    $('.modal').classList.add('modal-wide');
  }
  function companyModal() {
    if (currentUser.role !== 'المدير') return;
    const { company: c, quote: q } = cfg();
    const body = `<div class="form-grid"><div><label class="form-label">اسم الشركة</label><input class="field" name="name" value="${enc(c.name)}"></div><div><label class="form-label">الشعار المختصر</label><input class="field" name="tagline" value="${enc(c.tagline)}"></div><div><label class="form-label">تليفون الشركة</label><input class="field" name="phone" value="${enc(c.phone)}" placeholder="يظهر في عرض السعر"></div><div><label class="form-label">الإيميل</label><input class="field" name="email" value="${enc(c.email)}"></div><div class="full"><label class="form-label">العنوان</label><input class="field" name="address" value="${enc(c.address)}"></div><div><label class="form-label">صلاحية العرض الافتراضية (أيام)</label><input class="field" type="number" min="1" name="validityDays" value="${Number(q.validityDays || 14)}"></div><div class="full"><label class="form-label">شروط عرض السعر</label><textarea class="field textarea" name="terms">${enc(q.terms)}</textarea></div></div>`;
    openModal('بيانات الشركة في عروض الأسعار', body, form => {
      const pick = k => String(form.get(k) || '').trim();
      return saveConfig({ company: { name: pick('name') || 'BUILDORA', tagline: pick('tagline'), phone: pick('phone'), email: pick('email'), address: pick('address') }, quote: { validityDays: Math.max(1, Number(form.get('validityDays') || 14)), terms: pick('terms') } }, 'تم حفظ بيانات الشركة');
    });
  }
  function projectModal() {
    const leads = visibleLeads().filter(l => l.status === 'عميل حالي');
    const body = `<div class="form-grid"><div><label class="form-label">اسم المشروع *</label><input name="name" required class="field" placeholder="اسم واضح للمشروع"></div><div><label class="form-label">العميل</label><select name="lead" class="field"><option value="">اختيار عميل</option>${leads.map(l => `<option value="${enc(l.id)}">${enc(l.name)}</option>`).join('')}</select></div><div><label class="form-label">الخدمة / نطاق الشغل</label><input name="service" class="field" placeholder="المتفق عليه"></div><div><label class="form-label">قيمة المشروع</label><input name="value" type="number" class="field" min="0"></div><div><label class="form-label">موعد التسليم</label><input name="due" type="date" class="field"></div><div><label class="form-label">الحالة</label><select name="status" class="field"><option>جديد</option><option>جاري التنفيذ</option><option>مراجعة</option><option>تم التسليم</option><option>متوقف</option></select></div></div>`;
    openModal('إضافة مشروع', body, form => { const l = state.leads.find(x => x.id === form.get('lead')); const project = { id: `P-${Date.now()}`, name: form.get('name').trim(), customer: l?.name || 'عميل جديد', leadId: l?.id || '', service: form.get('service'), value: Number(form.get('value') || 0), due: form.get('due'), status: form.get('status'), owner: currentUser.role === 'سيلز' ? currentUser.id : l?.owner || currentUser.id }; state.projects.unshift(project); addActivity('project', 'إضافة مشروع', project.name, project.leadId); save(); render(); toast('المشروع اتضاف'); });
  }
  function memberModal() {
    if (currentUser.role !== 'المدير') return;
    const body = `<div class="form-grid"><div><label class="form-label">اسم عضو الفريق *</label><input name="name" required class="field" placeholder="الاسم"></div><div><label class="form-label">اسم المستخدم *</label><input name="username" required minlength="3" class="field" placeholder="مثال: sara.sales"></div><div class="full"><label class="form-label">كلمة مرور خاصة بالعضو *</label><input name="password" required minlength="12" type="password" class="field" placeholder="١٢ حرفًا على الأقل"></div></div><p class="page-subtitle">كل فرد هيكون له اسم مستخدم وكلمة مرور مختلفة. شارك بيانات الدخول مع صاحب الحساب فقط.</p>`;
    openModal('إنشاء حساب سيلز', body, async form => {
      const name = form.get('name').trim(), username = form.get('username').trim().toLowerCase(), password = form.get('password');
      if (password.length < 12) { toast('اكتب كلمة مرور ١٢ حرفًا على الأقل'); return false; }
      if (apiMode) {
        const result = await apiRequest('/api/users', { method: 'POST', body: JSON.stringify({ name, username, password }) });
        state.team.push({ ...result.user, email: result.user.username }); addActivity('team', 'إضافة عضو للفريق', name); save(); render(); toast(`تم إنشاء حساب ${name}`); return true;
      }
      if (state.team.some(m => m.email?.toLowerCase() === username || m.username?.toLowerCase() === username)) { toast('اسم المستخدم مستخدم بالفعل'); return false; }
      const member = { id: `sales-${Date.now()}`, name, username, email: username, role: 'سيلز', initials: initials(name), color: ['#58d6a3', '#a78bfa', '#64a7ff', '#f1a978'][state.team.length % 4], password };
      state.team.push(member); addActivity('team', 'إضافة عضو للفريق', name); save(); render(); toast('تمت إضافة حساب سيلز'); return true;
    }, 'إنشاء الحساب');
  }

  function passwordModal() {
    if (!apiMode) return toast('تغيير كلمة المرور متاح بعد تشغيل نسخة الخادم');
    const body = `<div><label class="form-label">كلمة المرور الحالية *</label><input required name="currentPassword" type="password" class="field" autocomplete="current-password"></div><div><label class="form-label">كلمة المرور الجديدة *</label><input required name="newPassword" type="password" minlength="12" class="field" autocomplete="new-password" placeholder="١٢ حرفًا على الأقل"></div><div><label class="form-label">تأكيد كلمة المرور الجديدة *</label><input required name="confirmPassword" type="password" minlength="12" class="field" autocomplete="new-password"></div>`;
    openModal('تغيير كلمة المرور', body, async form => {
      const next = form.get('newPassword'); if (next !== form.get('confirmPassword')) { toast('تأكيد كلمة المرور غير مطابق'); return false; }
      if (next.length < 12) { toast('كلمة المرور الجديدة لازم تكون ١٢ حرفًا على الأقل'); return false; }
      await apiRequest('/api/password', { method: 'POST', body: JSON.stringify({ currentPassword: form.get('currentPassword'), newPassword: next }) });
      toast('تم تغيير كلمة المرور بنجاح'); return true;
    }, 'تحديث كلمة المرور');
  }

  function parseCsv(text) {
    const rows = []; let row = [], cell = '', quoted = false;
    for (let i = 0; i < text.length; i++) { const c = text[i]; if (quoted) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c; } else if (c === '"') quoted = true; else if (c === ',') { row.push(cell); cell = ''; } else if (c === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; } else cell += c; }
    if (cell || row.length) { row.push(cell.replace(/\r$/, '')); rows.push(row); } return rows.filter(r => r.some(v => v.trim()));
  }
  function importCsv() {
    if (currentUser.role !== 'المدير') return toast('استيراد قاعدة العملاء متاح للمدير فقط');
    const input = document.createElement('input'); input.type = 'file'; input.accept = '.csv,text/csv'; input.onchange = () => { const file = input.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { try { const table = parseCsv(String(reader.result).replace(/^\uFEFF+/, '')); const headers = table.shift(); const pick = name => headers.findIndex(h => h.replace(/^\uFEFF+/, '').trim() === name); const ix = { id: pick('معرّف الدليل'), name: pick('اسم النشاط كما نشره الدليل'), sector: pick('القطاع'), address: pick('العنوان والمنطقة كما نشرها الدليل'), phones: pick('أرقام النشاط المنشورة'), email: pick('البريد الإلكتروني المنشور'), website: pick('الموقع الإلكتروني المنشور'), whatsapp: pick('واتساب المنشور'), source: pick('رابط المصدر'), opportunity: pick('فرصة برمجية محتملة'), note: pick('ملاحظات') }; if (ix.name < 0) throw new Error('مش لاقي عمود اسم النشاط في الملف.'); let added = 0, updated = 0, skipped = 0; for (const row of table) { const name = row[ix.name]?.trim(); if (!name) continue; const whatsapp = ix.whatsapp >= 0 ? row[ix.whatsapp]?.trim() : ''; if (!/(?:wa\.me\/|phone=)\+?\d{10,15}/i.test(whatsapp)) { skipped++; continue; } const id = ix.id >= 0 ? row[ix.id] : ''; const existing = state.leads.find(l => (id && l.id === id) || (l.name.toLocaleLowerCase() === name.toLocaleLowerCase() && l.address === (row[ix.address] || ''))); const data = { id: id || `MAD-${Date.now()}-${added}`, name, sector: ix.sector >= 0 ? row[ix.sector] : '', address: ix.address >= 0 ? row[ix.address] : '', phones: `واتساب: +${whatsappDigits(whatsapp)}`, email: ix.email >= 0 ? row[ix.email] : '', website: ix.website >= 0 ? row[ix.website] : '', whatsapp, source: ix.source >= 0 ? row[ix.source] : '', opportunity: ix.opportunity >= 0 ? row[ix.opportunity] : '', note: ix.note >= 0 ? row[ix.note] : '', status: existing?.status || 'جديد', owner: existing?.owner || (currentUser.role === 'سيلز' ? currentUser.id : ''), createdAt: existing?.createdAt || today() }; if (existing) { Object.assign(existing, data); updated++; } else { state.leads.push(data); added++; } } addActivity('import', 'استيراد قاعدة عملاء', `تمت إضافة ${added} وتحديث ${updated} سجل واستبعاد ${skipped} بلا واتساب منشور`); save(); render(); toast(`جديد ${fmt(added)} · تحديث ${fmt(updated)} · استبعاد ${fmt(skipped)} بلا واتساب`); } catch (error) { toast(error.message || 'حصلت مشكلة في قراءة الملف'); } }; reader.readAsText(file, 'utf-8'); }; input.click();
  }
  function downloadCsv() {
    const data = visibleLeads(); const headers = ['معرّف الدليل', 'اسم النشاط كما نشره الدليل', 'القطاع', 'العنوان والمنطقة كما نشرها الدليل', 'أرقام النشاط المنشورة', 'البريد الإلكتروني المنشور', 'الموقع الإلكتروني المنشور', 'واتساب المنشور', 'رابط المصدر', 'حالة التواصل', 'مسؤول المتابعة', 'ملاحظات'];
    const quote = v => `"${String(v ?? '').replaceAll('"', '""')}"`; const rows = [headers, ...data.map(l => [l.id, l.name, l.sector, l.address, l.phones, l.email, l.website, l.whatsapp, l.source, l.status, ownerName(l.owner), l.note])];
    const blob = new Blob(['\uFEFF' + rows.map(r => r.map(quote).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'madar-customers.csv'; a.click(); URL.revokeObjectURL(a.href); toast('بدأ تنزيل ملف العملاء');
  }
  function onAction(action, id) {
    if (action === 'install-app') installApp();
    else if (action === 'dismiss-install') { $('#installPrompt').classList.add('hidden'); localStorage.setItem('buildora_install_dismissed_v1', '1'); }
    else if (action === 'toggle-auth') { registerMode = !registerMode; loginScreen(); }
    else if (action === 'approve-member') reviewMember(id, true);
    else if (action === 'reject-member') reviewMember(id, false);
    else if (action === 'wa-message') { closeModal(); waModal(id); }
    else if (action === 'print-quote') printQuote(id);
    else if (action === 'edit-offer') offerModal(null, id);
    else if (action === 'wa-quote') waQuote(id);
    else if (action === 'pipeline-more') { pipelineLimit += 30; render(); }
    else if (action === 'edit-templates') templatesModal();
    else if (action === 'edit-packages') packagesModal();
    else if (action === 'edit-company') companyModal();
    else if (action === 'new-lead') leadModal(); else if (action === 'edit-lead') { const l = state.leads.find(x => x.id === id); if (l && (currentUser.role === 'المدير' || l.owner === currentUser.id)) { closeModal(); leadModal(l); } } else if (action === 'view-lead') viewLead(id); else if (action === 'claim-lead') claimLead(id); else if (action === 'delete-lead') deleteLead(id); else if (action === 'remove-member') removeMember(id); else if (action === 'log-contact') { closeModal(); contactModal(id); } else if (action === 'reschedule-followup') rescheduleFollowup(id); else if (action === 'complete-followup') { const lead = state.leads.find(l => l.id === id); if (lead && (currentUser.role === 'المدير' || lead.owner === currentUser.id)) { lead.lastContact = today(); lead.followUp = ''; if (lead.status === 'جديد') lead.status = 'تم التواصل'; addActivity('contact', `إتمام متابعة ${lead.name}`, 'تم تسجيل إنجاز المتابعة المجدولة.', lead.id); save(); render(); toast('تم تسجيل المتابعة وإغلاق موعدها'); } } else if (action === 'new-offer') { closeModal(); offerModal(id || null); } else if (action === 'new-project') projectModal(); else if (action === 'new-member') memberModal(); else if (action === 'change-password') passwordModal(); else if (action === 'import') importCsv(); else if (action === 'export-csv') downloadCsv(); else if (action === 'save-target' && currentUser.role === 'المدير') { state.target = Number($('#targetInput')?.value || 0); save(); render(); toast('تم تحديث الهدف'); }
  }

  async function reviewMember(id, approve) {
    if (currentUser?.role !== 'المدير') return;
    const member = state.team.find(item => item.id === id && item.role === 'سيلز' && !item.approved);
    if (!member) return;
    try {
      await apiRequest('/api/users', { method: 'POST', body: JSON.stringify({ action: approve ? 'approve' : 'reject', id }) });
      await loadApiState(currentUser); render(); toast(approve ? `تمت الموافقة على ${member.name}` : `تم رفض طلب ${member.name}`);
    } catch (error) { toast(error.message || 'تعذر تحديث طلب التسجيل'); }
  }

  async function deleteLead(id) {
    const lead = state.leads.find(x => x.id === id); if (!lead) return;
    if (!confirm(`تحذف ${lead.name} من قاعدة العملاء؟`)) return;
    try { if (apiMode) await apiRequest(`/api/leads/${encodeURIComponent(id)}`, { method: 'DELETE' }); state.leads = state.leads.filter(x => x.id !== id); closeModal(); save(); render(); toast('تم حذف العميل'); }
    catch (error) { toast(error.message || 'تعذر حذف العميل'); }
  }
  async function removeMember(id) {
    const member = state.team.find(x => x.id === id); if (!member || currentUser.role !== 'المدير') return;
    if (!confirm(`إيقاف حساب ${member.name}؟ ستظل بياناته محفوظة، وستصبح عملاؤه غير معيّنين.`)) return;
    try { if (apiMode) await apiRequest(`/api/users/${encodeURIComponent(id)}`, { method: 'DELETE' }); state.team = state.team.filter(x => x.id !== id); state.leads.forEach(l => { if (l.owner === id) l.owner = ''; }); save(); render(); toast('تم إيقاف الحساب وإلغاء تعيين عملائه'); }
    catch (error) { toast(error.message || 'تعذر إيقاف الحساب'); }
  }

  async function claimLead(id) {
    if (currentUser?.role !== 'سيلز') return toast('استلام العملاء متاح لحسابات السيلز فقط');
    const lead = state.leads.find(item => item.id === id); if (!lead) return;
    if (lead.owner && lead.owner !== currentUser.id) return toast(`العميل اتسند بالفعل لـ ${ownerName(lead.owner)}`);
    if (lead.owner === currentUser.id) return toast('العميل بالفعل ضمن قائمتك');
    if (apiMode) {
      try { await apiRequest('/api/leads/claim', { method: 'POST', body: JSON.stringify({ id }) }); await loadApiState(currentUser); closeModal(); render(); toast(`تم استلام ${lead.name} وأصبح ضمن قائمتك`); }
      catch (error) { if (error.message.includes('استلمه فرد آخر')) { await loadApiState(currentUser); render(); } toast(error.message); }
      return;
    }
    lead.owner = currentUser.id; addActivity('assign', `استلام عميل: ${lead.name}`, `أصبح العميل ضمن متابعة ${currentUser.name}`, lead.id);
    save(); closeModal(); render(); toast(`تم استلام ${lead.name} وأصبح ضمن قائمتك`);
  }

  document.addEventListener('click', e => {
    const route = e.target.closest('[data-route]'); if (route) { setRoute(route.dataset.route); return; }
    const action = e.target.closest('[data-action]'); if (action) { onAction(action.dataset.action, action.dataset.id); return; }
    if (e.target.closest('#mobileMenu')) $('#sidebar').classList.toggle('open');
    if (e.target.closest('#dismissBanner')) { state.banner = false; save(); $('.demo-banner').classList.add('hidden'); }
    if (e.target.closest('#notifyBtn')) { setRoute('followups'); }
  });
  document.addEventListener('change', e => {
    if (e.target.matches('.status-select')) { const l = state.leads.find(x => x.id === e.target.dataset.id); if (canEditLead(l)) setLeadStatus(l, e.target.value); }
    if (e.target.matches('.owner-select')) { const l = state.leads.find(x => x.id === e.target.dataset.id); if (l) { l.owner = e.target.value; addActivity('assign', `توزيع عميل: ${l.name}`, `المسؤول: ${ownerName(l.owner)}`, l.id); save(); render(); toast('تم توزيع العميل'); } }
    if (e.target.matches('.offer-status')) { const o = state.offers.find(x => x.id === e.target.dataset.id); if (o) { o.status = e.target.value; if (o.status === 'مقفول' && !o.closedAt) o.closedAt = today(); const l = state.leads.find(x => x.id === o.leadId); if (l && o.status === 'مقفول') l.status = 'عميل حالي'; addActivity('offer', `تحديث عرض ${l?.name || ''}`, `الحالة: ${o.status}`, o.leadId); save(); render(); toast('تم تحديث العرض'); } }
    if (e.target.matches('.project-status')) { const p = state.projects.find(x => x.id === e.target.dataset.id); if (p) { p.status = e.target.value; addActivity('project', `تحديث مشروع ${p.name}`, `الحالة: ${p.status}`, p.leadId); save(); render(); toast('تم تحديث المشروع'); } }
  });
  let draggedLead = '';
  document.addEventListener('dragstart', e => { const card = e.target.closest?.('.kanban-card'); if (!card) return; draggedLead = card.dataset.lead; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', draggedLead); card.classList.add('is-dragging'); });
  document.addEventListener('dragend', e => { e.target.closest?.('.kanban-card')?.classList.remove('is-dragging'); $$('.kanban-col.is-over').forEach(c => c.classList.remove('is-over')); });
  document.addEventListener('dragover', e => { const col = e.target.closest?.('.kanban-col'); if (!col || !draggedLead) return; e.preventDefault(); e.dataTransfer.dropEffect = 'move'; $$('.kanban-col.is-over').forEach(c => c !== col && c.classList.remove('is-over')); col.classList.add('is-over'); });
  document.addEventListener('drop', e => { const col = e.target.closest?.('.kanban-col'); if (!col || !draggedLead) return; e.preventDefault(); const lead = state.leads.find(l => l.id === draggedLead); draggedLead = ''; col.classList.remove('is-over'); if (!canEditLead(lead)) return toast('استلم العميل الأول عشان تحرّكه'); setLeadStatus(lead, col.dataset.status); });
  $('#globalSearch').addEventListener('keydown', e => { if (e.key === 'Enter') { leadFilter = e.target.value; setRoute('leads'); setTimeout(() => { const input = $('#leadSearch'); if (input) { input.value = leadFilter; input.dispatchEvent(new Event('input')); } }, 0); } });
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#globalSearch').focus(); } if (e.key === 'Escape') { closeModal(); $('#sidebar').classList.remove('open'); } if ((e.ctrlKey || e.metaKey) && /^[1-6]$/.test(e.key)) { const map = { '1': 'overview', '2': 'leads', '3': 'pipeline', '4': 'offers', '5': 'projects', '6': 'reports' }; setRoute(map[e.key]); } });
  async function boot() {
    setupInstallPrompt();
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      try {
        const bootInfo = await apiRequest('/api/bootstrap'); apiMode = true; setupRequired = bootInfo.setupRequired;
        if (!setupRequired) {
          try { const session = await apiRequest('/api/session'); await loadApiState(session.user); enterApp(); return; } catch {}
        }
      } catch {
        apiMode = true;
        login.innerHTML = `<div class="login-panel"><div class="login-box"><div class="brand-lockup"><img class="brand-mark" src="/buildora-mark.jpg" alt="BUILDORA"><div><b>BUILDORA</b><small>SOFTWARE &amp; PROGRAMMING</small></div></div><h1>النظام مش قادر يوصل لقاعدة البيانات.</h1><p>راجع إعداد DATABASE_URL وSESSION_SECRET في إعدادات Vercel، وبعدها حدّث الصفحة.</p></div></div>`;
        return;
      }
    }
    loginScreen();
    if (!apiMode) { const remembered = sessionStorage.getItem('madar_user'); const member = state.team.find(x => x.id === remembered); if (member) { currentUser = member; enterApp(); } }
  }
  boot();
})();
