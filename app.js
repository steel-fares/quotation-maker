// Bilingual System Constants & Translation Dictionary
const translations = {
  en: {
    tagline: "QUSOOR TECH | Creative Agency",
    nav_create: "Create Quotation",
    nav_catalog: "Services Catalog",
    nav_history: "Quotations History",
    nav_clients: "Client Database",
    nav_settings: "System Settings",
    user_role: "Creative Agency Director",
    title_create: "Quotation Dashboard",
    title_catalog: "Services Database Manager",
    title_history: "Saved Quotations History",
    title_clients: "Client Relationship Database",
    title_settings: "System Configuration & Branding",
    currency_lbl: "Currency:",
    tmpl_title: "Preloaded Quotation Templates",
    tmpl_design: "Graphic Design Bundle",
    tmpl_video: "Video Production Package",
    tmpl_marketing: "Digital Marketing Campaign",
    tmpl_web: "Web Design & Development",
    client_card_title: "Client & Project Information",
    lbl_client_name: "Client Name *",
    lbl_client_company: "Company Name",
    lbl_client_phone: "Contact Phone Number",
    lbl_client_email: "Contact Email Address",
    lbl_quotation_no: "Quotation Number",
    lbl_quotation_date: "Quotation Date",
    lbl_project_name: "Project Title *",
    lbl_project_desc: "Scope & Project Description",
    services_add_title: "Add Services & Line Items",
    lbl_cat_filter: "Filter by Category",
    lbl_srv_filter: "Choose Service Item",
    opt_all_cats: "-- All Categories --",
    opt_select_srv: "-- Choose Service Item --",
    btn_custom_srv: "Add Custom Service Row",
    lbl_vat_rate: "VAT / Tax Rate",
    math_subtotal: "Subtotal:",
    math_discount: "Total Discount:",
    math_vat: "VAT Amount:",
    math_grand: "Grand Total:",
    notes_terms_title: "Notes & Terms & Conditions",
    lbl_invoice_notes: "Notes to Client",
    lbl_invoice_terms: "Terms & Conditions",
    btn_save_draft: "Save to History",
    btn_save_tmpl: "Save as Custom Template",
    btn_clear_form: "Reset Editor Form",
    preview_lang_lbl: "Preview Language:",
    btn_pdf: "Export A4 PDF",
    btn_png: "Download PNG",
    btn_print: "Print / Save PDF",
    cat_title_main: "Service Pricing Database",
    btn_add_new_service: "Add Catalog Item",
    hist_title: "Quotation History Log",
    opt_status_all: "All Quotations",
    opt_status_active: "Active Drafts",
    opt_status_archived: "Archived Files",
    th_quote_no: "Quotation No.",
    th_client: "Client Name",
    th_project: "Project Title",
    th_date: "Date",
    th_amount: "Grand Total",
    th_status: "Status",
    th_actions: "Actions",
    clients_title: "Client Contact Database",
    th_client_name: "Client Name",
    th_client_company: "Company",
    th_client_phone: "Phone",
    th_client_email: "Email Address",
    th_client_quotes: "Total Quotations",
    th_client_total: "Business Value",
    settings_title: "Company Identity & Defaults",
    sett_company_en: "Company Name (English)",
    sett_company_ar: "Company Name (Arabic)",
    sett_owner_en: "Owner / Representative (English)",
    sett_owner_ar: "Owner / Representative (Arabic)",
    sett_phone: "Official Telephone Number",
    sett_email: "Official Email Address",
    sett_logo: "Company Brand Logo",
    btn_upload_logo: "Upload Custom Logo",
    btn_reset_logo: "Restore Default Logo",
    sett_terms_en: "Default Terms & Conditions (English)",
    sett_terms_ar: "Default Terms & Conditions (Arabic)",
    btn_save_settings: "Save Application Settings",
    btn_reset_settings: "Load System Defaults",
    btn_export_catalog: "Download services.json File",
    btn_full_backup: "Download Dashboard Backup",
    btn_restore_backup: "Restore Dashboard Backup",
    mob_edit: "Edit Form",
    mob_preview: "Live Preview",
    toast_saved_success: "Quotation saved successfully!",
    toast_settings_saved: "Settings updated successfully!",
    toast_settings_reset: "Settings restored to system defaults.",
    toast_service_saved: "Service item saved successfully!",
    toast_service_deleted: "Service item deleted from catalog.",
    toast_form_reset: "Form inputs cleared.",
    toast_template_applied: "Template applied successfully!",
    toast_template_saved: "Template saved for future use!",
    toast_delete_confirm: "Are you sure you want to delete this quotation?",
    toast_service_delete_confirm: "Are you sure you want to delete this service?",
    toast_import_success: "Quotation imported successfully!",
    toast_import_fail: "Failed to parse imported file. Please upload a valid quotation JSON."
  },
  ar: {
    tagline: "قصور تك | وكالة إبداعية للتقنية",
    nav_create: "إنشاء عرض سعر",
    nav_catalog: "كتالوج الخدمات",
    nav_history: "سجل عروض الأسعار",
    nav_clients: "قاعدة بيانات العملاء",
    nav_settings: "إعدادات النظام",
    user_role: "مدير الوكالة الإبداعية",
    title_create: "لوحة التحكم وإنشاء عروض الأسعار",
    title_catalog: "إدارة كتالوج وأسعار الخدمات",
    title_history: "سجل عروض الأسعار المحفوظة",
    title_clients: "بيانات جهات اتصال العملاء",
    title_settings: "الهوية التجارية وإعدادات النظام",
    currency_lbl: "العملة:",
    tmpl_title: "قوالب عروض أسعار جاهزة",
    tmpl_design: "باقة التصميم الجرافيكي",
    tmpl_video: "باقة إنتاج الفيديو والمونتاج",
    tmpl_marketing: "حملة التسويق الرقمي الإعلانية",
    tmpl_web: "تصميم وتطوير مواقع الويب",
    client_card_title: "بيانات العميل وتفاصيل المشروع",
    lbl_client_name: "اسم العميل *",
    lbl_client_company: "اسم الشركة",
    lbl_client_phone: "رقم هاتف التواصل",
    lbl_client_email: "البريد الإلكتروني للعميل",
    lbl_quotation_no: "رقم عرض السعر",
    lbl_quotation_date: "التاريخ",
    lbl_project_name: "اسم المشروع *",
    lbl_project_desc: "نطاق العمل وتفاصيل المشروع",
    services_add_title: "إضافة الخدمات والبنود لعرض السعر",
    lbl_cat_filter: "تصفية حسب القسم",
    lbl_srv_filter: "اختر الخدمة من الكتالوج",
    opt_all_cats: "-- جميع الأقسام --",
    opt_select_srv: "-- اختر الخدمة --",
    btn_custom_srv: "إضافة بند خدمة مخصص",
    lbl_vat_rate: "نسبة ضريبة القيمة المضافة",
    math_subtotal: "المجموع الفرعي:",
    math_discount: "إجمالي الخصم:",
    math_vat: "قيمة الضريبة:",
    math_grand: "المجموع الكلي النهائي:",
    notes_terms_title: "ملاحظات وشروط وأحكام العمل",
    lbl_invoice_notes: "ملاحظات موجهة للعميل",
    lbl_invoice_terms: "الشروط والأحكام الخاصة بالمشروع",
    btn_save_draft: "حفظ في السجل المحلى",
    btn_save_tmpl: "حفظ كقالب مخصص",
    btn_clear_form: "إعادة تعيين تفريغ النموذج",
    preview_lang_lbl: "لغة وثيقة عرض السعر:",
    btn_pdf: "تصدير كملف PDF A4",
    btn_png: "تحميل كصورة PNG",
    btn_print: "طباعة وحفظ كـ PDF",
    cat_title_main: "قاعدة بيانات أسعار الخدمات",
    btn_add_new_service: "إضافة خدمة جديدة",
    hist_title: "سجل عروض الأسعار المحفوظة",
    opt_status_all: "جميع الحالات",
    opt_status_active: "المسودات النشطة",
    opt_status_archived: "المؤرشفة",
    th_quote_no: "رقم العرض",
    th_client: "اسم العميل",
    th_project: "المشروع",
    th_date: "التاريخ",
    th_amount: "الإجمالي النهائي",
    th_status: "الحالة",
    th_actions: "العمليات",
    clients_title: "قاعدة بيانات العملاء المتفاعلين",
    th_client_name: "اسم العميل",
    th_client_company: "الشركة",
    th_client_phone: "الهاتف",
    th_client_email: "البريد الإلكتروني",
    th_client_quotes: "عدد العروض",
    th_client_total: "القيمة الإجمالية للتعاملات",
    settings_title: "بيانات الهوية الافتراضية للشركة",
    sett_company_en: "اسم الشركة (بالإنكليزية)",
    sett_company_ar: "اسم الشركة (بالعربية)",
    sett_owner_en: "اسم الممثل/المالك (بالإنكليزية)",
    sett_owner_ar: "اسم الممثل/المالك (بالعربية)",
    sett_phone: "رقم هاتف التواصل الرسمي",
    sett_email: "البريد الإلكتروني الرسمي للشركة",
    sett_logo: "شعار الهوية التجارية",
    btn_upload_logo: "تحميل شعار مخصص",
    btn_reset_logo: "إعادة الشعار الافتراضي",
    sett_terms_en: "الشروط والأحكام الافتراضية (بالإنكليزية)",
    sett_terms_ar: "الشروط والأحكام الافتراضية (بالعربية)",
    btn_save_settings: "حفظ تفضيلات النظام",
    btn_reset_settings: "تحميل القيم الافتراضية",
    btn_export_catalog: "تحميل ملف services.json المحدث",
    btn_full_backup: "تحميل نسخة احتياطية للوحة التحكم",
    btn_restore_backup: "استعادة نسخة احتياطية",
    mob_edit: "تعديل النموذج",
    mob_preview: "معاينة العرض",
    toast_saved_success: "تم حفظ عرض السعر بنجاح في السجل!",
    toast_settings_saved: "تم تحديث وحفظ الإعدادات بنجاح!",
    toast_settings_reset: "تمت إعادة الإعدادات إلى القيم الافتراضية للنظام.",
    toast_service_saved: "تم حفظ الخدمة الجديدة في الكتالوج بنجاح!",
    toast_service_deleted: "تم حذف الخدمة من كتالوج الخدمات.",
    toast_form_reset: "تمت إعادة تهيئة وتفريغ مدخلات النموذج.",
    toast_template_applied: "تم تطبيق بنود القالب بنجاح!",
    toast_template_saved: "تم حفظ عرض السعر الحالي كقالب مخصص بنجاح!",
    toast_delete_confirm: "هل أنت متأكد من رغبتك بحذف عرض السعر هذا نهائياً؟",
    toast_service_delete_confirm: "هل أنت متأكد من رغبتك بحذف هذه الخدمة من الكتالوج؟",
    toast_import_success: "تم استيراد عرض السعر بنجاح!",
    toast_import_fail: "فشل استيراد الملف. الرجاء التأكد من رفع ملف بصيغة JSON صحيحة."
  }
};

// System App State
let state = {
  lang: 'en',               // Dashboard language ('en' | 'ar')
  invoiceLang: 'bilingual', // Generated quotation A4 preview format ('en' | 'ar' | 'bilingual')
  theme: 'light',           // Theme mode ('light' | 'dark')
  zoom: 1.0,                // Canvas A4 preview zoom factor
  currency: 'OMR',          // Selected quotation currency
  services: {},             // Category -> [ServiceItems]
  quotationItems: [],       // Active items in current quotation builder
  history: [],              // Saved quotation objects
  clients: [],              // Extracted clients database list
  customTemplates: [],      // User-defined custom quotation templates
  settings: {
    companyNameEn: "QUSOOR TECH",
    companyNameAr: "قصور تك",
    ownerEn: "Fares Mahmoud",
    ownerAr: "فارس محمود",
    phone: "+968 71732337",
    email: "info@qusoor.tech",
    logoBase64: "", // Store custom logo image base64 if uploaded
    defaultTermsEn: "1. Validity: This quotation is valid for 30 days from the date of issue.\n2. Payment Terms: 50% advance upon confirmation, 50% upon final delivery/sign-off.\n3. Deliverables: Source files will be provided upon full payment clearance.\n4. Revision Policy: Includes up to 3 rounds of revisions. Additional revisions charged separately.\n5. Timeline: Project execution begins immediately after receipt of the advance payment and assets.",
    defaultTermsAr: "1. الصلاحية: هذا العرض صالح لمدة 30 يوماً من تاريخ الإصدار.\n2. شروط الدفع: دفعة مقدمة بنسبة 50% عند التأكيد، والـ 50% المتبقية عند التسليم النهائي للمشروع.\n3. التسليمات: سيتم تسليم كافة الملفات المصدرية والنهائية بعد تسوية كامل المستحقات المالية.\n4. سياسة التعديل: يشمل العرض حتى 3 جولات من التعديلات، وأي تعديل إضافي يخضع لرسوم مستقلة.\n5. الجدول الزمني: يبدأ العمل فور استلام الدفعة المقدمة وكافة المواد والمحتوى المطلوب من العميل."
  }
};

// Currency Mapping symbols in EN and AR
const currencySymbols = {
  OMR: { en: "OMR", ar: "ر.ع.", bilingual: "OMR (ر.ع.)" },
  SAR: { en: "SAR", ar: "ر.س.", bilingual: "SAR (ر.س.)" },
  AED: { en: "AED", ar: "د.إ.", bilingual: "AED (د.إ.)" },
  USD: { en: "$", ar: "$", bilingual: "USD ($)" },
  EGP: { en: "EGP", ar: "ج.م.", bilingual: "EGP (ج.م.)" }
};

// Application Default Brand Logo (Scalable high-quality inline SVG representing QUSOOR Q)
const defaultLogoSvgBase64 = `data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyNTYzZWIiIC8+CiAgICAgIDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzdjM2FlZCIgLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgogIDxwYXRoIGQ9Ik01MCAxNUMzMC42NyAxNSAxNSAzMC42NyAxNSA1MEMxNSA2OS4zMyAzMC42NyA4NSA1MCA4NUM1Ny42NSA4NSA2NC43NSA4Mi41NSA3MC41IDc4LjRMNzkgODYuOUM4MC40IDg4LjMgODIuNiA4OC4zIDg0IDg2LjlDODUuNCA4NS41IDg1LjQgODMuMyA4NCA4MS45TDc1LjYgNzMuNUM4MS41IDY3LjIgODUgNTkgODUgNTBDODUgMzAuNjcgNjkuMzMgMTUgNTAgMTVaTTUwIDczQzM3LjMgNzMgMjcgNjIuNyAyNyA1MEMyNyAzNy4zIDM3LjMgMjcgNTAgMjdDNjIuNyAyNyA3MyAzNy4zIDczIDUwQzczIDU1LjQgNzEuMSA2MC40IDY4IDY0LjRMNjQuNCA2MC48QzY1LjQgNTcuNiA2NiA1NCA2NiA1MEM2NiA0MS4yIDU4LjggMzQgNTAgMzRDNDEuMiAzNCAzNCA0MS4yIDM0IDUwQzM0IDU4LjggNDEuMiA2NiA1MCA2NkM1NC40IDY2IDU4LjMgNjQuMiA2MS4yIDYxLjNMNjUuNCA2NS41QzYxLjQgNzAuMiA1NiA3MyA1MCA3M1oiIGZpbGw9InVybCgjZykiLz4KICA8Y2lyY2xlIGN4PSI4MS41IiBjeT0iODQiIHI9IjUiIGZpbGw9InVybCgjZykiLz4KPC9zdmc+`;

// Initialize App
window.addEventListener('DOMContentLoaded', () => {
  // 1. Load configuration settings from LocalStorage
  loadLocalStorageSettings();
  
  // 2. Fetch default service list
  fetchServicesCatalog();
  
  // 3. Set standard defaults for the editor form
  generateAutoNumber();
  document.getElementById('quotation-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('invoice-notes').value = "";
  
  // 4. Load history logs
  loadHistoryFromStorage();
  
  // 5. Initialize Theme and Lang
  applyTheme(state.theme);
  applyAppLanguage(state.lang);
  
  // 6. Hook live events to auto update preview
  setupFormChangeListeners();
});

// Setup input listeners to trigger automatic A4 redraws on change
function setupFormChangeListeners() {
  const formIds = [
    'client-name', 'client-company', 'client-phone', 'client-email',
    'quotation-no', 'quotation-date', 'project-name', 'project-desc',
    'invoice-notes', 'invoice-terms'
  ];
  
  formIds.forEach(id => {
    document.getElementById(id).addEventListener('input', () => {
      calculateQuotation();
    });
  });

  // Global triggers
  document.getElementById('invoice-lang-selector').addEventListener('change', (e) => {
    state.invoiceLang = e.target.value;
    calculateQuotation();
  });
}

// Load configurations from storage
function loadLocalStorageSettings() {
  const storedSettings = localStorage.getItem('qusoor_settings');
  if (storedSettings) {
    state.settings = { ...state.settings, ...JSON.parse(storedSettings) };
  }
  
  const storedLang = localStorage.getItem('qusoor_app_lang');
  if (storedLang) state.lang = storedLang;
  
  const storedTheme = localStorage.getItem('qusoor_app_theme');
  if (storedTheme) state.theme = storedTheme;
  
  const storedTemplates = localStorage.getItem('qusoor_custom_templates');
  if (storedTemplates) state.customTemplates = JSON.parse(storedTemplates);

  // Set Default terms in fields
  document.getElementById('invoice-terms').value = state.lang === 'ar' ? state.settings.defaultTermsAr : state.settings.defaultTermsEn;
}

// Save configuration preferences
function saveSystemSettings() {
  state.settings.companyNameEn = document.getElementById('sett-company-name-en').value;
  state.settings.companyNameAr = document.getElementById('sett-company-name-ar').value;
  state.settings.ownerEn = document.getElementById('sett-owner-name-en').value;
  state.settings.ownerAr = document.getElementById('sett-owner-name-ar').value;
  state.settings.phone = document.getElementById('sett-phone-number').value;
  state.settings.email = document.getElementById('sett-company-email').value;
  state.settings.defaultTermsEn = document.getElementById('sett-terms-en').value;
  state.settings.defaultTermsAr = document.getElementById('sett-terms-ar').value;
  
  localStorage.setItem('qusoor_settings', JSON.stringify(state.settings));
  showToast(getTranslation('toast_settings_saved'), 'success');
  calculateQuotation();
}

// Reset Settings
function resetSystemSettings() {
  if (confirm(state.lang === 'ar' ? 'هل أنت متأكد من رغبتك بإعادة تعيين الإعدادات للافتراضية؟' : 'Are you sure you want to load system defaults?')) {
    state.settings = {
      companyNameEn: "QUSOOR TECH",
      companyNameAr: "قصور تك",
      ownerEn: "Fares Mahmoud",
      ownerAr: "فارس محمود",
      phone: "+968 71732337",
      email: "info@qusoor.tech",
      logoBase64: "",
      defaultTermsEn: "1. Validity: This quotation is valid for 30 days from the date of issue.\n2. Payment Terms: 50% advance upon confirmation, 50% upon final delivery/sign-off.\n3. Deliverables: Source files will be provided upon full payment clearance.\n4. Revision Policy: Includes up to 3 rounds of revisions. Additional revisions charged separately.\n5. Timeline: Project execution begins immediately after receipt of the advance payment and assets.",
      defaultTermsAr: "1. الصلاحية: هذا العرض صالح لمدة 30 يوماً من تاريخ الإصدار.\n2. شروط الدفع: دفعة مقدمة بنسبة 50% عند التأكيد، والـ 50% المتبقية عند التسليم النهائي للمشروع.\n3. التسليمات: سيتم تسليم كافة الملفات المصدرية والنهائية بعد تسوية كامل المستحقات المالية.\n4. سياسة التعديل: يشمل العرض حتى 3 جولات من التعديلات، وأي تعديل إضافي يخضع لرسوم مستقلة.\n5. الجدول الزمني: يبدأ العمل فور استلام الدفعة المقدمة وكافة المواد والمحتوى المطلوب من العميل."
    };
    localStorage.setItem('qusoor_settings', JSON.stringify(state.settings));
    populateSettingsInputs();
    showToast(getTranslation('toast_settings_reset'), 'warning');
    calculateQuotation();
  }
}

// Fill settings inputs in dashboard UI
function populateSettingsInputs() {
  document.getElementById('sett-company-name-en').value = state.settings.companyNameEn;
  document.getElementById('sett-company-name-ar').value = state.settings.companyNameAr;
  document.getElementById('sett-owner-name-en').value = state.settings.ownerEn;
  document.getElementById('sett-owner-name-ar').value = state.settings.ownerAr;
  document.getElementById('sett-phone-number').value = state.settings.phone;
  document.getElementById('sett-company-email').value = state.settings.email;
  document.getElementById('sett-terms-en').value = state.settings.defaultTermsEn;
  document.getElementById('sett-terms-ar').value = state.settings.defaultTermsAr;
  
  const logoImg = document.getElementById('settings-logo-img');
  const placeholder = document.getElementById('settings-logo-placeholder');
  
  if (state.settings.logoBase64) {
    logoImg.src = state.settings.logoBase64;
    logoImg.style.display = 'block';
    placeholder.style.display = 'none';
  } else {
    logoImg.style.display = 'none';
    placeholder.style.display = 'flex';
  }
}

// Fetch default services from services.json or fetch local stored catalog
function fetchServicesCatalog() {
  const localCatalog = localStorage.getItem('qusoor_services');
  if (localCatalog) {
    state.services = JSON.parse(localCatalog);
    initCatalogUI();
  } else {
    fetch('services.json')
      .then(res => res.json())
      .then(data => {
        state.services = data;
        localStorage.setItem('qusoor_services', JSON.stringify(state.services));
        initCatalogUI();
      })
      .catch(err => {
        console.error("Could not load default services.json:", err);
      });
  }
}

// Initialize Dropdowns and Selectors in the UI
function initCatalogUI() {
  const categorySelector = document.getElementById('select-item-category');
  const catFilter = document.getElementById('catalog-category-filter');
  
  // Clear lists
  categorySelector.innerHTML = `<option value="">${getTranslation('opt_all_cats')}</option>`;
  catFilter.innerHTML = `<option value="">${getTranslation('opt_all_cats')}</option>`;
  
  Object.keys(state.services).forEach(cat => {
    const option = `<option value="${cat}">${cat}</option>`;
    categorySelector.insertAdjacentHTML('beforeend', option);
    catFilter.insertAdjacentHTML('beforeend', option);
  });
  
  populateServiceList("");
  renderServicesCatalog("");
}

// Populate service options based on category selection
function populateServiceList(category) {
  const serviceSelector = document.getElementById('select-item-service');
  serviceSelector.innerHTML = `<option value="">${getTranslation('opt_select_srv')}</option>`;
  
  if (category) {
    if (state.services[category]) {
      state.services[category].forEach(srv => {
        const name = state.lang === 'ar' ? srv.name_ar : srv.name_en;
        serviceSelector.insertAdjacentHTML('beforeend', `<option value="${srv.id}">${name} (${srv.price} OMR)</option>`);
      });
    }
  } else {
    // Show all services
    Object.keys(state.services).forEach(cat => {
      state.services[cat].forEach(srv => {
        const name = state.lang === 'ar' ? srv.name_ar : srv.name_en;
        serviceSelector.insertAdjacentHTML('beforeend', `<option value="${srv.id}">${name} - [${cat}]</option>`);
      });
    });
  }
}

// Autocomplete logic for services selection
function autoFillSelectedService(serviceId) {
  if (!serviceId) return;
  
  let foundSrv = null;
  let category = "";
  
  Object.keys(state.services).forEach(cat => {
    const items = state.services[cat];
    const match = items.find(s => s.id === serviceId);
    if (match) {
      foundSrv = match;
      category = cat;
    }
  });
  
  if (foundSrv) {
    addQuotationItem(foundSrv);
    document.getElementById('select-item-service').value = ""; // Reset dropdown selection
  }
}

// Add Item into Quotation Items State
function addQuotationItem(srv) {
  const newItem = {
    id: srv.id || 'custom-' + Date.now(),
    name_en: srv.name_en || 'Custom Service',
    name_ar: srv.name_ar || 'خدمة مخصصة',
    description_en: srv.description_en || '',
    description_ar: srv.description_ar || '',
    qty: 1,
    price: srv.price || 0.00,
    discount: 0, // In percentage
    vat: parseFloat(document.getElementById('global-vat-rate').value) || 0
  };
  
  state.quotationItems.push(newItem);
  renderItemRows();
  calculateQuotation();
}

// Add a brand-new blank custom service row
function addCustomItemRow() {
  const customSrv = {
    id: 'custom-' + Date.now(),
    name_en: 'Custom Service Description',
    name_ar: 'تفاصيل الخدمة المخصصة',
    description_en: '',
    description_ar: '',
    price: 50.00,
    qty: 1,
    discount: 0
  };
  addQuotationItem(customSrv);
}

// Render dynamic input rows in the dashboard editor
function renderItemRows() {
  const container = document.getElementById('builder-items-list');
  container.innerHTML = "";
  
  if (state.quotationItems.length === 0) {
    container.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 24px; font-size: 0.9rem;" data-i18n="no_items_built">No items added to quotation yet. Select from lists above or create a custom row.</div>`;
    translateElement(container);
    return;
  }
  
  state.quotationItems.forEach((item, index) => {
    const isRtl = state.lang === 'ar';
    const alignText = isRtl ? 'right' : 'left';
    const direction = isRtl ? 'rtl' : 'ltr';
    
    const rowHTML = `
      <div class="builder-item-row" data-index="${index}">
        <div class="form-group" style="grid-column: span 1;">
          <label class="form-label" style="font-size:0.75rem;">Service Title (English / Arabic)</label>
          <input type="text" class="form-control" value="${item.name_en}" placeholder="English Title" oninput="updateItemField(${index}, 'name_en', this.value)" style="margin-bottom:4px; font-size:0.85rem;">
          <input type="text" class="form-control" value="${item.name_ar}" placeholder="العنوان بالعربية" oninput="updateItemField(${index}, 'name_ar', this.value)" style="text-align:right; font-size:0.85rem;" dir="rtl">
        </div>
        
        <div class="form-group">
          <label class="form-label" style="font-size:0.75rem;">Quantity</label>
          <input type="number" class="form-control" value="${item.qty}" min="1" oninput="updateItemField(${index}, 'qty', this.value)" style="font-size:0.85rem;">
        </div>
        
        <div class="form-group">
          <label class="form-label" style="font-size:0.75rem;">Unit Price (OMR)</label>
          <input type="number" class="form-control" value="${item.price}" min="0" step="0.01" oninput="updateItemField(${index}, 'price', this.value)" style="font-size:0.85rem;">
        </div>
        
        <div class="form-group">
          <label class="form-label" style="font-size:0.75rem;">Discount (%)</label>
          <input type="number" class="form-control" value="${item.discount}" min="0" max="100" oninput="updateItemField(${index}, 'discount', this.value)" style="font-size:0.85rem;">
        </div>
        
        <div class="form-group" style="grid-column: span 1;">
          <label class="form-label" style="font-size:0.75rem;">Optional Detail/Scope (AR/EN)</label>
          <input type="text" class="form-control" value="${item.description_en}" placeholder="Scope (EN)" oninput="updateItemField(${index}, 'description_en', this.value)" style="margin-bottom:4px; font-size:0.8rem;">
          <input type="text" class="form-control" value="${item.description_ar}" placeholder="تفاصيل النطاق (عربي)" oninput="updateItemField(${index}, 'description_ar', this.value)" style="text-align:right; font-size:0.8rem;" dir="rtl">
        </div>
        
        <div style="display:flex; align-items:center; height:38px;">
          <button class="btn-remove-item" onclick="removeQuotationItem(${index})" title="Delete this service item">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', rowHTML);
  });
}

// Update specific fields of items dynamically
function updateItemField(index, field, value) {
  if (field === 'qty') {
    state.quotationItems[index].qty = parseInt(value) || 0;
  } else if (field === 'price') {
    state.quotationItems[index].price = parseFloat(value) || 0;
  } else if (field === 'discount') {
    state.quotationItems[index].discount = parseFloat(value) || 0;
  } else {
    state.quotationItems[index][field] = value;
  }
  calculateQuotation();
}

// Delete item row
function removeQuotationItem(index) {
  state.quotationItems.splice(index, 1);
  renderItemRows();
  calculateQuotation();
}

// Main Calculation Logic
function calculateQuotation() {
  let subtotal = 0;
  let totalDiscount = 0;
  let totalVat = 0;
  
  const vatRate = parseFloat(document.getElementById('global-vat-rate').value) || 0;
  
  state.quotationItems.forEach(item => {
    const itemSubtotal = item.price * item.qty;
    const itemDiscount = itemSubtotal * (item.discount / 100);
    const itemNet = itemSubtotal - itemDiscount;
    const itemVat = itemNet * (vatRate / 100);
    
    subtotal += itemSubtotal;
    totalDiscount += itemDiscount;
    totalVat += itemVat;
  });
  
  const grandTotal = subtotal - totalDiscount + totalVat;
  
  // Format based on currency symbol
  const formattedSubtotal = formatCurrencyValue(subtotal);
  const formattedDiscount = formatCurrencyValue(totalDiscount);
  const formattedVat = formatCurrencyValue(totalVat);
  const formattedGrand = formatCurrencyValue(grandTotal);
  
  // Update dashboard math totals
  document.getElementById('summary-subtotal').innerText = formattedSubtotal;
  document.getElementById('summary-discount').innerText = formattedDiscount;
  document.getElementById('summary-vat').innerText = formattedVat;
  document.getElementById('summary-grand').innerText = formattedGrand;
  
  // Re-render A4 Live Preview
  renderQuotationPreview();
}

// Format currency depending on global selection
function formatCurrencyValue(val) {
  const symbolObj = currencySymbols[state.currency];
  // Determine standard presentation symbol based on dashboard language
  const symbol = state.lang === 'ar' ? symbolObj.ar : symbolObj.en;
  
  // Currencies like OMR, SAR, AED have 3 decimals generally in accounting, or standard 2. 
  // Let's do 3 decimals for OMR, and 2 for others.
  const decimals = state.currency === 'OMR' ? 3 : 2;
  return `${val.toFixed(decimals)} ${symbol}`;
}

// Returns currency representation for A4 document preview based on document language selection
function getDocumentCurrencySymbol() {
  const symbolObj = currencySymbols[state.currency];
  if (state.invoiceLang === 'ar') return symbolObj.ar;
  if (state.invoiceLang === 'en') return symbolObj.en;
  return symbolObj.bilingual;
}

// Format double values inside A4 template layout
function formatDocumentCurrencyValue(val) {
  const decimals = state.currency === 'OMR' ? 3 : 2;
  return `${val.toFixed(decimals)} ${getDocumentCurrencySymbol()}`;
}

// Generate Auto quotation reference numbers (QT-YYYYMMDD-01, incrementing)
function generateAutoNumber() {
  const dateStr = new Date().toISOString().split('T')[0].replace(/-/g, "");
  let index = 1;
  
  if (state.history && state.history.length > 0) {
    // Find all matching today's serials
    const matches = state.history.filter(q => q.quoteNo && q.quoteNo.includes(`QT-${dateStr}`));
    if (matches.length > 0) {
      // Find highest index
      let maxIdx = 0;
      matches.forEach(m => {
        const parts = m.quoteNo.split('-');
        if (parts.length === 3) {
          const s = parseInt(parts[2]);
          if (!isNaN(s) && s > maxIdx) maxIdx = s;
        }
      });
      index = maxIdx + 1;
    }
  }
  
  const serial = String(index).padStart(3, '0');
  const quoteNo = `QT-${dateStr}-${serial}`;
  document.getElementById('quotation-no').value = quoteNo;
  return quoteNo;
}

// A4 Preview Rendering Engine (English, Arabic, Bilingual Support)
function renderQuotationPreview() {
  const previewBox = document.getElementById('quotation-preview');
  
  // Synchronize language directory attribute
  if (state.invoiceLang === 'ar') {
    previewBox.setAttribute('dir', 'rtl');
    previewBox.style.fontFamily = 'Cairo, sans-serif';
  } else if (state.invoiceLang === 'en') {
    previewBox.setAttribute('dir', 'ltr');
    previewBox.style.fontFamily = 'Inter, sans-serif';
  } else {
    // Bilingual uses Arabic RTL as main document structure for middle east, with aligned dual texts
    previewBox.setAttribute('dir', 'rtl');
    previewBox.style.fontFamily = 'Cairo, sans-serif';
  }
  
  // Extract inputs
  const clientName = document.getElementById('client-name').value || "Client Name / اسم العميل";
  const clientCo = document.getElementById('client-company').value || "";
  const clientPhone = document.getElementById('client-phone').value || "";
  const clientEmail = document.getElementById('client-email').value || "";
  const quoteNo = document.getElementById('quotation-no').value || "QT-XXXXXXXX-XXX";
  const quoteDate = document.getElementById('quotation-date').value || new Date().toISOString().split('T')[0];
  const projectName = document.getElementById('project-name').value || "Project Name / اسم المشروع";
  const projectDesc = document.getElementById('project-desc').value || "";
  const notes = document.getElementById('invoice-notes').value || "";
  const terms = document.getElementById('invoice-terms').value || "";
  
  // Default values check
  const logoSrc = state.settings.logoBase64 || defaultLogoSvgBase64;
  
  // Totals calculations
  let subtotal = 0;
  let discount = 0;
  let vat = 0;
  const vatRate = parseFloat(document.getElementById('global-vat-rate').value) || 0;
  
  state.quotationItems.forEach(item => {
    const itemSub = item.price * item.qty;
    const itemDisc = itemSub * (item.discount / 100);
    const itemNet = itemSub - itemDisc;
    const itemVat = itemNet * (vatRate / 100);
    
    subtotal += itemSub;
    discount += itemDisc;
    vat += itemVat;
  });
  
  const grandTotal = subtotal - discount + vat;
  
  // Construct dynamic layout sections
  let invoiceHeader = "";
  let invoiceClientMeta = "";
  let invoiceItemsTable = "";
  let invoiceTotalsBlock = "";
  let invoiceAppendixBlock = "";
  
  if (state.invoiceLang === 'en') {
    // English A4 Layout
    invoiceHeader = `
      <div class="invoice-header">
        <div class="invoice-company-logo">
          <img src="${logoSrc}" alt="Logo">
        </div>
        <div class="invoice-company-details">
          <h3>${state.settings.companyNameEn}</h3>
          <p>Representative: ${state.settings.ownerEn}</p>
          <p>Phone: ${state.settings.phone}</p>
          <p>Email: ${state.settings.email}</p>
          <p>Instagram: <a href="https://www.instagram.com/qusoor_tech" target="_blank" style="text-decoration:none; color:inherit;">@qusoor_tech</a></p>
        </div>
      </div>
    `;
    
    invoiceClientMeta = `
      <div class="invoice-meta-grid">
        <div class="meta-info-card">
          <h4>CLIENT INFORMATION</h4>
          <p><strong>Name:</strong> ${clientName}</p>
          ${clientCo ? `<p><strong>Company:</strong> ${clientCo}</p>` : ""}
          ${clientPhone ? `<p><strong>Phone:</strong> ${clientPhone}</p>` : ""}
          ${clientEmail ? `<p><strong>Email:</strong> ${clientEmail}</p>` : ""}
        </div>
        <div class="meta-info-card">
          <h4>QUOTATION DETAILS</h4>
          <div class="meta-info-row"><span>Quote Number:</span> <span>${quoteNo}</span></div>
          <div class="meta-info-row"><span>Date:</span> <span>${quoteDate}</span></div>
          <div class="meta-info-row"><span>Status:</span> <span style="color:var(--primary); font-weight:700;">PROPOSAL</span></div>
        </div>
      </div>
      <div class="meta-info-card" style="margin-bottom:24px;">
        <h4>PROJECT SCOPE</h4>
        <p><strong>Project:</strong> ${projectName}</p>
        ${projectDesc ? `<p style="font-size: 9.5px; color:var(--invoice-text-secondary); margin-top:4px;">${projectDesc}</p>` : ""}
      </div>
    `;
    
    // Items table header
    invoiceItemsTable = `
      <table class="invoice-table">
        <thead>
          <tr>
            <th style="width: 5%">#</th>
            <th style="width: 45%">Service / Scope Description</th>
            <th style="width: 15%; text-align: right;">Unit Price</th>
            <th style="width: 10%; text-align: center;">Qty</th>
            <th style="width: 10%; text-align: center;">Disc %</th>
            <th style="width: 15%; text-align: right;">Total Price</th>
          </tr>
        </thead>
        <tbody>
          ${renderDocTableRows('en')}
        </tbody>
      </table>
    `;
    
    invoiceTotalsBlock = `
      <div class="invoice-totals-section">
        <table class="invoice-totals-table">
          <tr>
            <td>Subtotal</td>
            <td style="text-align: right;">${formatDocumentCurrencyValue(subtotal)}</td>
          </tr>
          <tr>
            <td>Discount</td>
            <td style="text-align: right; color:var(--danger)">-${formatDocumentCurrencyValue(discount)}</td>
          </tr>
          <tr>
            <td>VAT / Tax (${vatRate}%)</td>
            <td style="text-align: right;">${formatDocumentCurrencyValue(vat)}</td>
          </tr>
          <tr class="total-highlight">
            <td>Grand Total</td>
            <td style="text-align: right;">${formatDocumentCurrencyValue(grandTotal)}</td>
          </tr>
        </table>
      </div>
    `;
    
    invoiceAppendixBlock = `
      <div class="invoice-appendix-page">
        ${notes ? `<div style="margin-bottom: 20px;"><div class="notes-header">NOTES</div><div class="notes-content">${notes}</div></div>` : ""}
        ${terms ? `<div style="margin-bottom: 30px;"><div class="terms-header">TERMS & CONDITIONS</div><div class="terms-content">${terms}</div></div>` : ""}
      </div>
    `;
    
  } else if (state.invoiceLang === 'ar') {
    // Arabic A4 Layout
    invoiceHeader = `
      <div class="invoice-header">
        <div class="invoice-company-details" style="text-align: right;">
          <h3>${state.settings.companyNameAr}</h3>
          <p>المسؤول:&rlm; ${state.settings.ownerAr}</p>
          <p>الهاتف:&rlm; ${state.settings.phone}</p>
          <p>البريد الإلكتروني:&rlm; ${state.settings.email}</p>
          <p>إنستغرام:&rlm; <a href="https://www.instagram.com/qusoor_tech" target="_blank" style="text-decoration:none; color:inherit;">@qusoor_tech</a></p>
        </div>
        <div class="invoice-company-logo">
          <img src="${logoSrc}" alt="Logo">
        </div>
      </div>
    `;
    
    invoiceClientMeta = `
      <div class="invoice-meta-grid">
        <div class="meta-info-card">
          <h4>بيانات العميل</h4>
          <p><strong>الاسم:&rlm;</strong> &rlm;${clientName}</p>
          ${clientCo ? `<p><strong>الشركة:&rlm;</strong> &rlm;${clientCo}</p>` : ""}
          ${clientPhone ? `<p><strong>الهاتف:&rlm;</strong> &rlm;${clientPhone}</p>` : ""}
          ${clientEmail ? `<p><strong>البريد:&rlm;</strong> &rlm;${clientEmail}</p>` : ""}
        </div>
        <div class="meta-info-card">
          <h4>تفاصيل عرض السعر</h4>
          <div class="meta-info-row"><span>رقم العرض:&rlm;</span> <span>&rlm;${quoteNo}</span></div>
          <div class="meta-info-row"><span>التاريخ:&rlm;</span> <span>&rlm;${quoteDate}</span></div>
          <div class="meta-info-row"><span>الحالة:&rlm;</span> <span style="color:var(--primary); font-weight:700;">&rlm;مقترح مشروع</span></div>
        </div>
      </div>
      <div class="meta-info-card" style="margin-bottom:24px;">
        <h4>بيانات المشروع</h4>
        <p><strong>المشروع:&rlm;</strong> &rlm;${projectName}</p>
        ${projectDesc ? `<p style="font-size: 9.5px; color:var(--invoice-text-secondary); margin-top:4px;">&rlm;${projectDesc}</p>` : ""}
      </div>
    `;
    
    invoiceItemsTable = `
      <table class="invoice-table">
        <thead>
          <tr>
            <th style="width: 5%">#</th>
            <th style="width: 45%; text-align: right;">الخدمة والوصف</th>
            <th style="width: 15%; text-align: left;">سعر الوحدة</th>
            <th style="width: 10%; text-align: center;">الكمية</th>
            <th style="width: 10%; text-align: center;">الخصم %</th>
            <th style="width: 15%; text-align: left;">الإجمالي</th>
          </tr>
        </thead>
        <tbody>
          ${renderDocTableRows('ar')}
        </tbody>
      </table>
    `;
    
    invoiceTotalsBlock = `
      <div class="invoice-totals-section">
        <table class="invoice-totals-table">
          <tr>
            <td>المجموع الفرعي</td>
            <td style="text-align: left;">${formatDocumentCurrencyValue(subtotal)}</td>
          </tr>
          <tr>
            <td>إجمالي الخصم</td>
            <td style="text-align: left; color:var(--danger)">-${formatDocumentCurrencyValue(discount)}</td>
          </tr>
          <tr>
            <td>الضريبة (${vatRate}%)</td>
            <td style="text-align: left;">${formatDocumentCurrencyValue(vat)}</td>
          </tr>
          <tr class="total-highlight">
            <td>الإجمالي الكلي</td>
            <td style="text-align: left;">${formatDocumentCurrencyValue(grandTotal)}</td>
          </tr>
        </table>
      </div>
    `;
    
    invoiceAppendixBlock = `
      <div class="invoice-appendix-page">
        ${notes ? `<div style="margin-bottom: 20px;"><div class="notes-header">ملاحظات</div><div class="notes-content">${notes}</div></div>` : ""}
        ${terms ? `<div style="margin-bottom: 30px;"><div class="terms-header">الشروط والأحكام</div><div class="terms-content">${terms}</div></div>` : ""}
      </div>
    `;
    
  } else {
    // Bilingual A4 Layout (Shows dual text headers/labels)
    invoiceHeader = `
      <div class="invoice-header">
        <div class="invoice-company-details" style="text-align: right; width: 45%;">
          <h3>${state.settings.companyNameAr}</h3>
          <p>الهاتف:&rlm; ${state.settings.phone}</p>
          <p>البريد:&rlm; ${state.settings.email}</p>
          <p>إنستغرام:&rlm; <a href="https://www.instagram.com/qusoor_tech" target="_blank" style="text-decoration:none; color:inherit;">@qusoor_tech</a></p>
        </div>
        <div class="invoice-company-logo" style="width: 10%; display:flex; justify-content:center;">
          <img src="${logoSrc}" alt="Logo" style="max-height: 50px;">
        </div>
        <div class="invoice-company-details" style="text-align: left; width: 45%;">
          <h3>${state.settings.companyNameEn}</h3>
          <p>Phone: ${state.settings.phone}</p>
          <p>Email: ${state.settings.email}</p>
          <p>Instagram: <a href="https://www.instagram.com/qusoor_tech" target="_blank" style="text-decoration:none; color:inherit;">@qusoor_tech</a></p>
        </div>
      </div>
    `;
    
    invoiceClientMeta = `
      <div class="invoice-meta-grid">
        <div class="meta-info-card">
          <h4>CLIENT DETAILS / بيانات العميل</h4>
          <p><strong>Name / الاسم:&rlm;</strong> &rlm;${clientName}</p>
          ${clientCo ? `<p><strong>Company / الشركة:&rlm;</strong> &rlm;${clientCo}</p>` : ""}
          ${clientPhone ? `<p><strong>Phone / الهاتف:&rlm;</strong> &rlm;${clientPhone}</p>` : ""}
          ${clientEmail ? `<p><strong>Email / البريد:&rlm;</strong> &rlm;${clientEmail}</p>` : ""}
        </div>
        <div class="meta-info-card">
          <h4>DETAILS / تفاصيل العرض</h4>
          <div class="meta-info-row"><span>Quote No / الرقم:&rlm;</span> <span>&rlm;${quoteNo}</span></div>
          <div class="meta-info-row"><span>Date / التاريخ:&rlm;</span> <span>&rlm;${quoteDate}</span></div>
          <div class="meta-info-row"><span>Status / الحالة:&rlm;</span> <span style="color:var(--primary); font-weight:700;">PROPOSAL / مقترح</span></div>
        </div>
      </div>
      <div class="meta-info-card" style="margin-bottom:24px;">
        <h4>PROJECT / المشروع</h4>
        <p><strong>Project Name / المشروع:&rlm;</strong> &rlm;${projectName}</p>
        ${projectDesc ? `<p style="font-size: 9.5px; color:var(--invoice-text-secondary); margin-top:4px;">&rlm;${projectDesc}</p>` : ""}
      </div>
    `;
    
    invoiceItemsTable = `
      <table class="invoice-table">
        <thead>
          <tr>
            <th style="width: 5%">#</th>
            <th style="width: 45%; text-align: right;">Service & Details / البند والتفاصيل</th>
            <th style="width: 15%; text-align: left;">Price / السعر</th>
            <th style="width: 10%; text-align: center;">Qty / الكمية</th>
            <th style="width: 10%; text-align: center;">Disc / خصم %</th>
            <th style="width: 15%; text-align: left;">Total / الإجمالي</th>
          </tr>
        </thead>
        <tbody>
          ${renderDocTableRows('bilingual')}
        </tbody>
      </table>
    `;
    
    invoiceTotalsBlock = `
      <div class="invoice-totals-section">
        <table class="invoice-totals-table">
          <tr>
            <td>Subtotal / الفرعي</td>
            <td style="text-align: left;">${formatDocumentCurrencyValue(subtotal)}</td>
          </tr>
          <tr>
            <td>Discount / الخصم</td>
            <td style="text-align: left; color:var(--danger)">-${formatDocumentCurrencyValue(discount)}</td>
          </tr>
          <tr>
            <td>VAT / الضريبة (${vatRate}%)</td>
            <td style="text-align: left;">${formatDocumentCurrencyValue(vat)}</td>
          </tr>
          <tr class="total-highlight">
            <td>Total / الإجمالي الكلي</td>
            <td style="text-align: left;">${formatDocumentCurrencyValue(grandTotal)}</td>
          </tr>
        </table>
      </div>
    `;
    
    invoiceAppendixBlock = `
      <div class="invoice-appendix-page">
        ${notes ? `<div style="margin-bottom: 20px;"><div class="notes-header">NOTES / ملاحظات</div><div class="notes-content">${notes}</div></div>` : ""}
        ${terms ? `<div style="margin-bottom: 30px;"><div class="terms-header">TERMS & CONDITIONS / الشروط والأحكام</div><div class="terms-content">${terms}</div></div>` : ""}
      </div>
    `;
  }
  
  // Inject HTML blocks into preview canvas
  previewBox.innerHTML = invoiceHeader + invoiceClientMeta + invoiceItemsTable + invoiceTotalsBlock + invoiceAppendixBlock;
  
  // Verification QR generation is disabled.
}

// Render dynamic rows inside the A4 document preview table
function renderDocTableRows(mode) {
  if (state.quotationItems.length === 0) {
    return `<tr><td colspan="6" style="text-align:center; color:var(--invoice-text-muted);">No services added yet. / لا توجد خدمات مضافة بعد.</td></tr>`;
  }
  
  let html = "";
  const vatRate = parseFloat(document.getElementById('global-vat-rate').value) || 0;
  
  state.quotationItems.forEach((item, index) => {
    const itemSub = item.price * item.qty;
    const itemDisc = itemSub * (item.discount / 100);
    const itemTotalVal = itemSub - itemDisc; // Calculate net price for table row display
    
    let descCell = "";
    
    if (mode === 'en') {
      descCell = `
        <div class="item-desc-title">${item.name_en}</div>
        ${item.description_en ? `<div class="item-desc-subtitle">${item.description_en}</div>` : ""}
      `;
    } else if (mode === 'ar') {
      descCell = `
        <div class="item-desc-title">${item.name_ar}</div>
        ${item.description_ar ? `<div class="item-desc-subtitle">${item.description_ar}</div>` : ""}
      `;
    } else {
      // Bilingual presentation
      descCell = `
        <div class="item-desc-title" style="font-weight:700;">${item.name_en}</div>
        <div class="item-desc-title" style="font-weight:600; color:var(--invoice-text-secondary); margin-bottom:4px;" dir="rtl">${item.name_ar}</div>
        ${item.description_en ? `<div class="item-desc-subtitle">${item.description_en}</div>` : ""}
        ${item.description_ar ? `<div class="item-desc-subtitle" dir="rtl">${item.description_ar}</div>` : ""}
      `;
    }
    
    html += `
      <tr>
        <td style="text-align: center; vertical-align: top;">${index + 1}</td>
        <td class="item-desc-cell" style="vertical-align: top;">${descCell}</td>
        <td style="text-align: ${mode === 'en' ? 'right' : 'left'}; vertical-align: top;">${formatDocumentCurrencyValue(item.price)}</td>
        <td style="text-align: center; vertical-align: top;">${item.qty}</td>
        <td style="text-align: center; vertical-align: top;">${item.discount > 0 ? `${item.discount}%` : '-'}</td>
        <td style="text-align: ${mode === 'en' ? 'right' : 'left'}; font-weight:600; vertical-align: top;">${formatDocumentCurrencyValue(itemTotalVal)}</td>
      </tr>
    `;
  });
  
  return html;
}

// Generate dynamic Verification QR Code containing metadata
function generateVerificationQR(quoteNo, date, total) {
  const qrElement = document.getElementById('invoice-qr-code');
  if (!qrElement) return;
  
  const qrText = `QUSOOR TECH\nQuotation: ${quoteNo}\nDate: ${date}\nTotal Amount: ${total.toFixed(state.currency === 'OMR' ? 3 : 2)} ${state.currency}\nOwner: Fares Mahmoud (+968 71732337)\nInstagram: @qusoor_tech`;
  
  if (typeof QRCode !== 'undefined' && typeof QRCode.toDataURL === 'function') {
    QRCode.toDataURL(qrText, {
      width: 150,
      margin: 1,
      color: {
        dark: '#0f172a',
        light: '#ffffff'
      }
    }, function (err, url) {
      if (err) {
        console.error("QR Code error:", err);
        return;
      }
      qrElement.innerHTML = `<img src="${url}" alt="Verification QR" style="width: 100%; height: 100%; object-fit: contain;">`;
    });
  } else {
    // Failover representation
    qrElement.innerHTML = `<span style="font-size: 8px; text-align:center;">QR Code</span>`;
  }
}

// Predefined Templates Core
const defaultTemplates = {
  design: {
    projectName: "Creative Branding & Identity Design",
    projectDesc: "Complete logo design suite, secondary color palettes, modern business card visual layouts, and detailed corporate brand identity guidelines.",
    items: [
      { id: "gd-logo", name_en: "Logo Design Suite", name_ar: "تصميم شعار احترافي متكامل", price: 150.00, qty: 1, discount: 10, description_en: "Vector design with variations and usage manuals", description_ar: "ملفات فيكتور مع دليل استخدام الألوان والخلفيات" },
      { id: "gd-card", name_en: "Business Card Design", name_ar: "تصميم بطاقات عمل", price: 15.00, qty: 2, discount: 0, description_en: "Two custom visual options ready for print", description_ar: "خيارين تصميم بطاقة هوية جاهزة للطباعة فوراً" },
      { id: "gd-profile", name_en: "Company Profile Design (12 Pages)", name_ar: "تصميم ملف الشركة التعريفي (12 صفحة)", price: 250.00, qty: 1, discount: 15, description_en: "Grid design, content flow writing and layout design", description_ar: "تنسيق كامل وتصميم تخطيطي لكتيب الشركة" }
    ],
    termsEn: "1. Advance payment: 50% required. Balance due upon delivery.\n2. Timelines: 10 business days from receipt of brand brief.\n3. Design formats: SVG, AI, EPS, and high-res PDF.\n4. Reviews: 3 cycles of design tweaks included.",
    termsAr: "1. شروط التوريد المالي: دفعة مقدمة 50% والمتبقي عند الموافقة النهائية.\n2. الجدول الزمني للتنفيذ: 10 أيام عمل من تسلم تفضيلات التصميم.\n3. صيغ الملفات المسلمة: SVG, AI, EPS وملفات PDF عالية الجودة للطباعة.\n4. سياسة المراجعة: 3 جولات تعديل مجانية للنموذج المعتمد."
  },
  video: {
    projectName: "Corporate Promo & Social Video Package",
    projectDesc: "High-end corporate introduction video and vertical format content reels for promotional social media campaigns.",
    items: [
      { id: "vp-corporate", name_en: "Corporate Promo Video (2 Mins)", name_ar: "فيديو تعريفي مؤسسي (دقيقتين)", price: 500.00, qty: 1, discount: 15, description_en: "Full audio design, transitions, and intro animation titles", description_ar: "تعديل صوت كامل، تأثيرات بصرية وعناوين رسوم متحركة" },
      { id: "vp-reels", name_en: "Promotional Vertical Reels", name_ar: "فيديوهات قصيرة ترويجية (ريلز)", price: 30.00, qty: 5, discount: 0, description_en: "Short captures with visual subtitle subtitles", description_ar: "ريلز سريعة الانتشار مع ترجمة ونصوص متحركة وتأثيرات" }
    ],
    termsEn: "1. Storyboards approved prior to production.\n2. Voiceover talent fees excluded unless requested.\n3. Standard delivery formats: MP4 H264 (4K/1080p).\n4. Production starts upon receiving corporate media files.",
    termsAr: "1. الموافقة المسبقة على نصوص وسيناريو العمل قبل البدء الفعلي.\n2. أجور المعلق الصوتي لا يشملها العرض مالم يتم تحديد ذلك.\n3. صيغ تسليم الملفات: MP4 بدقة عالية 4K أو Full HD.\n4. يبدأ العمل فور استلام كافة المواد المرئية والصور واللوجو."
  },
  marketing: {
    projectName: "Monthly Social Media Management & Lead Ads",
    projectDesc: "Complete setup and optimization of online target advertisements on Meta and Google networks, and monthly posting.",
    items: [
      { id: "mkt-management", name_en: "Monthly Platform Management", name_ar: "إدارة منصات التواصل الاجتماعي شهرية", price: 400.00, qty: 1, discount: 0, description_en: "12 custom post designs, scheduling, and metrics updates", description_ar: "12 تصميم منشور، جدولة النشر وتقارير الأداء" },
      { id: "mkt-facebook", name_en: "Meta Lead Generation Setup", name_ar: "إعداد إعلانات ميتا (فيسبوك وإنستقرام)", price: 150.00, qty: 1, discount: 0, description_en: "Design creative copy and optimize conversion ads", description_ar: "تصميم مواد الإعلانات وإعداد الاستهداف الذكي للعملاء" }
    ],
    termsEn: "1. Ads budget paid directly by client card.\n2. Monthly report sent at start of next cycle.\n3. Retainer payments are upfront at start of monthly cycle.\n4. Design materials require 4 days review period.",
    termsAr: "1. ميزانية الإعلانات الممولة يدفعها العميل مباشرة عبر حسابه الإعلاني.\n2. تقارير أداء الحملات تسلم في اليوم الأول من الشهر التالي.\n3. الدفعات الشهرية تسدد مقدماً في بداية دورة العمل.\n4. تتطلب مراجعة التصاميم والمحتوى 4 أيام عمل قبل النشر."
  },
  web: {
    projectName: "Custom Corporate Website & Integration",
    projectDesc: "Fully responsive multi-page corporate layout custom design and developer programming with backoffice administrator content management panels.",
    items: [
      { id: "web-corp", name_en: "Custom CMS Corporate Website", name_ar: "موقع إلكتروني مؤسسي مخصص", price: 800.00, qty: 1, discount: 10, description_en: "Up to 7 distinct pages, responsive layout, SEO basics", description_ar: "موقع متكامل حتى 7 صفحات متجاوب مع محركات البحث" },
      { id: "web-maintenance", name_en: "3 Months Support & Security", name_ar: "دعم فني وصيانة أمان (3 أشهر)", price: 80.00, qty: 3, discount: 100, description_en: "Weekly backups and code core updates (PROMO FREE)", description_ar: "نسخ احتياطي أسبوعي وفحص حماية (مروجة مجاناً ضمن العرض)" }
    ],
    termsEn: "1. 50% deposit required, 50% on client approval / go-live.\n2. Content and graphics supplied by client.\n3. Web hosting fees not included unless specified.\n4. Standard warranty: 90 days after delivery.",
    termsAr: "1. شروط الدفع: 50% دفعة أولى للتفعيل، و50% عند موافقة العميل والإطلاق المباشر.\n2. محتوى الموقع والملفات النصية يزودها العميل.\n3. أجور استضافة المواقع غير مشمولة في السعر إلا إذا ذكر ذلك.\n4. فترة الضمان والدعم الفني: 90 يوماً من تسليم الموقع."
  }
};

// Apply preloaded template values to editor form
function applyTemplate(type) {
  const tmpl = defaultTemplates[type];
  if (!tmpl) return;
  
  // Clear existing items array
  state.quotationItems = [];
  
  document.getElementById('project-name').value = tmpl.projectName;
  document.getElementById('project-desc').value = tmpl.projectDesc;
  document.getElementById('invoice-terms').value = state.lang === 'ar' ? tmpl.termsAr : tmpl.termsEn;
  
  tmpl.items.forEach(it => {
    state.quotationItems.push({
      id: it.id,
      name_en: it.name_en,
      name_ar: it.name_ar,
      price: it.price,
      qty: it.qty,
      discount: it.discount,
      description_en: it.description_en,
      description_ar: it.description_ar
    });
  });
  
  renderItemRows();
  calculateQuotation();
  
  showToast(getTranslation('toast_template_applied'), 'success');
}

// Reset entire editor form fields
function resetActiveQuotationForm() {
  document.getElementById('client-name').value = "";
  document.getElementById('client-company').value = "";
  document.getElementById('client-phone').value = "";
  document.getElementById('client-email').value = "";
  document.getElementById('project-name').value = "";
  document.getElementById('project-desc').value = "";
  document.getElementById('invoice-notes').value = "";
  
  generateAutoNumber();
  document.getElementById('quotation-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('invoice-terms').value = state.lang === 'ar' ? state.settings.defaultTermsAr : state.settings.defaultTermsEn;
  
  state.quotationItems = [];
  renderItemRows();
  calculateQuotation();
  
  showToast(getTranslation('toast_form_reset'), 'warning');
}

// Save Quotation item in History LocalStorage
function saveActiveQuotation(archive = false) {
  const clientName = document.getElementById('client-name').value.trim();
  const projectName = document.getElementById('project-name').value.trim();
  const quoteNo = document.getElementById('quotation-no').value.trim();
  
  if (!clientName || !projectName) {
    const errorMsg = state.lang === 'ar' ? "الرجاء تعبئة الحقول الإجبارية: اسم العميل واسم المشروع!" : "Please fill required fields: Client Name and Project Title!";
    showToast(errorMsg, 'danger');
    return;
  }
  
  // Totals calculations
  let subtotal = 0;
  let discount = 0;
  let vat = 0;
  const vatRate = parseFloat(document.getElementById('global-vat-rate').value) || 0;
  
  state.quotationItems.forEach(item => {
    const s = item.price * item.qty;
    const d = s * (item.discount / 100);
    const n = s - d;
    const v = n * (vatRate / 100);
    subtotal += s;
    discount += d;
    vat += v;
  });
  
  const grandTotal = subtotal - discount + vat;
  
  const quotationObj = {
    quoteNo: quoteNo,
    clientName: clientName,
    clientCompany: document.getElementById('client-company').value.trim(),
    clientPhone: document.getElementById('client-phone').value.trim(),
    clientEmail: document.getElementById('client-email').value.trim(),
    projectName: projectName,
    projectDesc: document.getElementById('project-desc').value.trim(),
    date: document.getElementById('quotation-date').value,
    currency: state.currency,
    vatRate: vatRate,
    items: state.quotationItems,
    notes: document.getElementById('invoice-notes').value.trim(),
    terms: document.getElementById('invoice-terms').value.trim(),
    subtotal: subtotal,
    discount: discount,
    vat: vat,
    grandTotal: grandTotal,
    status: archive ? 'archived' : 'active'
  };
  
  // Check if updating existing
  const idx = state.history.findIndex(q => q.quoteNo === quoteNo);
  if (idx > -1) {
    state.history[idx] = quotationObj;
  } else {
    state.history.unshift(quotationObj);
  }
  
  // Save to history storage
  localStorage.setItem('qusoor_history', JSON.stringify(state.history));
  
  // Also save/update Client Contact inside clients database
  updateClientDatabase(quotationObj);
  
  showToast(getTranslation('toast_saved_success'), 'success');
  
  // Refresh Lists
  loadHistoryFromStorage();
}

// Add/Update Client database records dynamically
function updateClientDatabase(quoteObj) {
  let clientsList = localStorage.getItem('qusoor_clients');
  let clients = clientsList ? JSON.parse(clientsList) : [];
  
  const name = quoteObj.clientName;
  const company = quoteObj.clientCompany;
  const phone = quoteObj.clientPhone;
  const email = quoteObj.clientEmail;
  
  const existingIdx = clients.findIndex(c => c.name.toLowerCase() === name.toLowerCase());
  
  if (existingIdx > -1) {
    // Update contact details if filled
    if (company) clients[existingIdx].company = company;
    if (phone) clients[existingIdx].phone = phone;
    if (email) clients[existingIdx].email = email;
  } else {
    // Add new client card
    clients.push({
      name: name,
      company: company,
      phone: phone,
      email: email
    });
  }
  
  localStorage.setItem('qusoor_clients', JSON.stringify(clients));
  state.clients = clients;
  renderClientDatabaseTable();
}

// Client Autocomplete helpers
function showClientAutocomplete(query) {
  const dropdown = document.getElementById('client-autocomplete');
  dropdown.innerHTML = "";
  
  if (!query) {
    dropdown.classList.remove('active');
    return;
  }
  
  const matches = state.clients.filter(c => c.name.toLowerCase().includes(query.toLowerCase()));
  
  if (matches.length > 0) {
    dropdown.classList.add('active');
    matches.forEach(c => {
      const item = `
        <li class="autocomplete-item" onclick="selectClientAutocomplete('${c.name}')">
          <strong>${c.name}</strong>
          ${c.company ? `<span class="client-co">${c.company}</span>` : ""}
        </li>
      `;
      dropdown.insertAdjacentHTML('beforeend', item);
    });
  } else {
    dropdown.classList.remove('active');
  }
}

// Select autocomplete option
function selectClientAutocomplete(name) {
  const match = state.clients.find(c => c.name === name);
  if (match) {
    document.getElementById('client-name').value = match.name;
    document.getElementById('client-company').value = match.company || "";
    document.getElementById('client-phone').value = match.phone || "";
    document.getElementById('client-email').value = match.email || "";
    calculateQuotation();
  }
  document.getElementById('client-autocomplete').classList.remove('active');
}

// Close autocomplete when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.autocomplete-wrapper')) {
    document.getElementById('client-autocomplete').classList.remove('active');
  }
});

// Load and Render History from Storage
function loadHistoryFromStorage() {
  const logs = localStorage.getItem('qusoor_history');
  state.history = logs ? JSON.parse(logs) : [];
  
  const clientsList = localStorage.getItem('qusoor_clients');
  state.clients = clientsList ? JSON.parse(clientsList) : [];
  
  renderHistoryTable();
  renderClientDatabaseTable();
}

// Render history list rows
function renderHistoryTable(query = "", filter = "all") {
  const tbody = document.getElementById('history-table-body');
  tbody.innerHTML = "";
  
  let records = state.history;
  
  // Apply Search query
  if (query) {
    records = records.filter(r => 
      r.clientName.toLowerCase().includes(query.toLowerCase()) || 
      (r.projectName && r.projectName.toLowerCase().includes(query.toLowerCase())) ||
      r.quoteNo.toLowerCase().includes(query.toLowerCase())
    );
  }
  
  // Apply status filters
  if (filter === 'active') {
    records = records.filter(r => r.status !== 'archived');
  } else if (filter === 'archived') {
    records = records.filter(r => r.status === 'archived');
  }
  
  if (records.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 32px;" data-i18n="no_history_records">No quotations found in history.</td></tr>`;
    translateElement(tbody);
    return;
  }
  
  records.forEach(q => {
    // Format money based on stored currency
    const symbolObj = currencySymbols[q.currency || 'OMR'];
    const symbol = state.lang === 'ar' ? symbolObj.ar : symbolObj.en;
    const decs = q.currency === 'OMR' ? 3 : 2;
    const amountStr = `${q.grandTotal.toFixed(decs)} ${symbol}`;
    
    const isArchived = q.status === 'archived';
    const badgeClass = isArchived ? 'badge-archive' : 'badge-success';
    const badgeText = isArchived ? (state.lang === 'ar' ? 'مؤرشف' : 'Archived') : (state.lang === 'ar' ? 'نشط' : 'Active');
    const archiveBtnIcon = isArchived ? 'fa-solid fa-box-open' : 'fa-solid fa-box-archive';
    const archiveBtnTitle = isArchived ? (state.lang === 'ar' ? 'تنشيط' : 'Activate') : (state.lang === 'ar' ? 'أرشفة' : 'Archive');
    
    const row = `
      <tr>
        <td style="font-weight: 700; color: var(--primary)">${q.quoteNo}</td>
        <td><strong>${q.clientName}</strong>${q.clientCompany ? `<br><small style="color:var(--text-muted)">${q.clientCompany}</small>` : ""}</td>
        <td>${q.projectName}</td>
        <td>${q.date}</td>
        <td style="font-weight: 700;">${amountStr}</td>
        <td><span class="badge ${badgeClass}">${badgeText}</span></td>
        <td style="text-align: right;">
          <div style="display: inline-flex; gap: 4px;">
            <button class="btn-card-action btn-edit" onclick="editQuotationFromHistory('${q.quoteNo}')" title="Edit quotation"><i class="fa-solid fa-pen"></i></button>
            <button class="btn-card-action" onclick="duplicateQuotationFromHistory('${q.quoteNo}')" title="Duplicate quotation"><i class="fa-solid fa-copy"></i></button>
            <button class="btn-card-action" onclick="toggleArchiveQuotation('${q.quoteNo}')" title="${archiveBtnTitle}"><i class="${archiveBtnIcon}"></i></button>
            <button class="btn-card-action btn-delete" onclick="deleteQuotationFromHistory('${q.quoteNo}')" title="Delete quotation"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `;
    tbody.insertAdjacentHTML('beforeend', row);
  });
}

// Edit quotation from log (loads details back into editor form)
function editQuotationFromHistory(quoteNo) {
  const quote = state.history.find(q => q.quoteNo === quoteNo);
  if (!quote) return;
  
  // Fill inputs
  document.getElementById('client-name').value = quote.clientName;
  document.getElementById('client-company').value = quote.clientCompany || "";
  document.getElementById('client-phone').value = quote.clientPhone || "";
  document.getElementById('client-email').value = quote.clientEmail || "";
  document.getElementById('project-name').value = quote.projectName;
  document.getElementById('project-desc').value = quote.projectDesc || "";
  document.getElementById('quotation-no').value = quote.quoteNo;
  document.getElementById('quotation-date').value = quote.date;
  
  if (quote.notes) document.getElementById('invoice-notes').value = quote.notes;
  if (quote.terms) document.getElementById('invoice-terms').value = quote.terms;
  
  // Update currency and VAT
  document.getElementById('global-currency').value = quote.currency || 'OMR';
  state.currency = quote.currency || 'OMR';
  document.getElementById('global-vat-rate').value = quote.vatRate !== undefined ? quote.vatRate : 5;
  
  // Set items list
  state.quotationItems = JSON.parse(JSON.stringify(quote.items)); // Clone
  
  renderItemRows();
  calculateQuotation();
  
  // Navigate to editor tab
  switchTab('create');
  
  // Smooth scroll to top of editor panel
  document.getElementById('tab-create').scrollIntoView({ behavior: 'smooth' });
}

// Duplicate Quotation from History log
function duplicateQuotationFromHistory(quoteNo) {
  const original = state.history.find(q => q.quoteNo === quoteNo);
  if (!original) return;
  
  editQuotationFromHistory(quoteNo);
  // Re-generate quotation reference number so it saves as a new duplicate
  generateAutoNumber();
  calculateQuotation();
}

// Toggle active/archived status of saved quotations
function toggleArchiveQuotation(quoteNo) {
  const idx = state.history.findIndex(q => q.quoteNo === quoteNo);
  if (idx > -1) {
    const isArchived = state.history[idx].status === 'archived';
    state.history[idx].status = isArchived ? 'active' : 'archived';
    localStorage.setItem('qusoor_history', JSON.stringify(state.history));
    loadHistoryFromStorage();
  }
}

// Delete quotation item
function deleteQuotationFromHistory(quoteNo) {
  if (confirm(getTranslation('toast_delete_confirm'))) {
    state.history = state.history.filter(q => q.quoteNo !== quoteNo);
    localStorage.setItem('qusoor_history', JSON.stringify(state.history));
    loadHistoryFromStorage();
  }
}

// Search and filters triggers
function searchQuotationHistory(val) {
  const filter = document.getElementById('history-status-filter').value;
  renderHistoryTable(val, filter);
}

function filterQuotationHistoryByStatus(val) {
  const query = document.getElementById('history-search-query').value;
  renderHistoryTable(query, val);
}

// Render Client Contacts Database panel table
function renderClientDatabaseTable() {
  const tbody = document.getElementById('clients-table-body');
  if (!tbody) return;
  tbody.innerHTML = "";
  
  if (state.clients.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 32px;" data-i18n="no_clients_saved">No clients saved in database. Complete a quotation to save.</td></tr>`;
    translateElement(tbody);
    return;
  }
  
  state.clients.forEach(c => {
    // Calculate total quotes count and value for this client from history
    const quotes = state.history.filter(q => q.clientName.toLowerCase() === c.name.toLowerCase());
    const count = quotes.length;
    
    // Accumulate value
    let totalVal = 0;
    quotes.forEach(q => {
      // Basic normalization of amount if currencies are mixed (could convert but showing sum or raw count is standard)
      totalVal += q.grandTotal;
    });
    
    const decs = state.currency === 'OMR' ? 3 : 2;
    const totalValStr = `${totalVal.toFixed(decs)} ${currencySymbols[state.currency][state.lang === 'ar' ? 'ar' : 'en']}`;
    
    const row = `
      <tr>
        <td><strong>${c.name}</strong></td>
        <td>${c.company || '-'}</td>
        <td>${c.phone || '-'}</td>
        <td>${c.email || '-'}</td>
        <td><span class="badge" style="background-color: var(--primary-light); color: var(--primary); font-weight:700;">${count}</span></td>
        <td style="font-weight: 700; color: var(--primary-purple);">${totalValStr}</td>
      </tr>
    `;
    tbody.insertAdjacentHTML('beforeend', row);
  });
}

// Render services catalog card items grid
function renderServicesCatalog(filterCat = "") {
  const grid = document.getElementById('services-catalog-grid');
  grid.innerHTML = "";
  
  // Hydrate Category filter options
  const filterSelect = document.getElementById('catalog-category-filter');
  
  Object.keys(state.services).forEach(cat => {
    if (filterCat && cat !== filterCat) return;
    
    state.services[cat].forEach(srv => {
      const card = `
        <div class="catalog-card">
          <div class="catalog-card-header">
            <span class="catalog-card-category">${cat}</span>
            <div class="catalog-card-actions">
              <button class="btn-card-action btn-edit" onclick="openServiceModal('${srv.id}')" title="Edit Catalog Service"><i class="fa-solid fa-edit"></i></button>
              <button class="btn-card-action btn-delete" onclick="deleteCatalogService('${srv.id}')" title="Delete Service"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>
          <div class="catalog-card-title">${srv.name_en}<br><span style="color:var(--text-secondary); font-size:0.85rem;" dir="rtl">${srv.name_ar}</span></div>
          <div class="catalog-card-desc">
            <p>${srv.description_en || ''}</p>
            <p style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;" dir="rtl">${srv.description_ar || ''}</p>
          </div>
          <div class="catalog-card-price">
            <span>Price:</span>
            <span>${srv.price.toFixed(3)} OMR</span>
          </div>
        </div>
      `;
      grid.insertAdjacentHTML('beforeend', card);
    });
  });
}

// Service Catalog Modal Controls
function openServiceModal(id = null) {
  const modal = document.getElementById('service-modal-overlay');
  const title = document.getElementById('service-modal-title');
  
  // Clear
  document.getElementById('service-modal-id').value = "";
  document.getElementById('service-modal-category').value = "";
  document.getElementById('service-modal-name-en').value = "";
  document.getElementById('service-modal-name-ar').value = "";
  document.getElementById('service-modal-price').value = "";
  document.getElementById('service-modal-desc-en').value = "";
  document.getElementById('service-modal-desc-ar').value = "";
  
  if (id) {
    title.innerText = state.lang === 'ar' ? "تعديل خدمة في الكتالوج" : "Edit Service Item";
    // Find service item
    let item = null;
    let category = "";
    Object.keys(state.services).forEach(cat => {
      const match = state.services[cat].find(s => s.id === id);
      if (match) {
        item = match;
        category = cat;
      }
    });
    
    if (item) {
      document.getElementById('service-modal-id').value = item.id;
      document.getElementById('service-modal-category').value = category;
      document.getElementById('service-modal-name-en').value = item.name_en;
      document.getElementById('service-modal-name-ar').value = item.name_ar;
      document.getElementById('service-modal-price').value = item.price;
      document.getElementById('service-modal-desc-en').value = item.description_en || "";
      document.getElementById('service-modal-desc-ar').value = item.description_ar || "";
    }
  } else {
    title.innerText = state.lang === 'ar' ? "إضافة خدمة جديدة للكتالوج" : "Add New Catalog Service";
  }
  
  modal.classList.add('active');
}

function closeServiceModal() {
  document.getElementById('service-modal-overlay').classList.remove('active');
}

// Submit service adding/modifying
function submitServiceModalForm() {
  const id = document.getElementById('service-modal-id').value;
  const category = document.getElementById('service-modal-category').value.trim();
  const nameEn = document.getElementById('service-modal-name-en').value.trim();
  const nameAr = document.getElementById('service-modal-name-ar').value.trim();
  const price = parseFloat(document.getElementById('service-modal-price').value) || 0;
  const descEn = document.getElementById('service-modal-desc-en').value.trim();
  const descAr = document.getElementById('service-modal-desc-ar').value.trim();
  
  if (!category || !nameEn || !nameAr) {
    alert("Category and Service Name fields are required!");
    return;
  }
  
  const serviceObj = {
    id: id || 'srv-' + Date.now(),
    name_en: nameEn,
    name_ar: nameAr,
    price: price,
    description_en: descEn,
    description_ar: descAr
  };
  
  // If editing, check if category changed, remove from old category
  if (id) {
    Object.keys(state.services).forEach(cat => {
      state.services[cat] = state.services[cat].filter(s => s.id !== id);
      if (state.services[cat].length === 0) delete state.services[cat]; // Clean empty categories
    });
  }
  
  // Insert serviceObj under appropriate category
  if (!state.services[category]) {
    state.services[category] = [];
  }
  state.services[category].push(serviceObj);
  
  // Save to LocalStorage
  localStorage.setItem('qusoor_services', JSON.stringify(state.services));
  
  showToast(getTranslation('toast_service_saved'), 'success');
  closeServiceModal();
  
  // Refresh Selectors & Grid
  initCatalogUI();
}

// Delete item from catalog database
function deleteCatalogService(id) {
  if (confirm(getTranslation('toast_service_delete_confirm'))) {
    Object.keys(state.services).forEach(cat => {
      state.services[cat] = state.services[cat].filter(s => s.id !== id);
      if (state.services[cat].length === 0) delete state.services[cat];
    });
    
    localStorage.setItem('qusoor_services', JSON.stringify(state.services));
    showToast(getTranslation('toast_service_deleted'), 'danger');
    initCatalogUI();
  }
}

// Custom User Templates System
function saveAsCustomTemplate() {
  const projectName = document.getElementById('project-name').value.trim();
  const projectDesc = document.getElementById('project-desc').value.trim();
  
  if (!projectName || state.quotationItems.length === 0) {
    const errorMsg = state.lang === 'ar' ? "يجب ملء اسم المشروع وإضافة بنود لحفظ القالب!" : "Fill Project Title and add items to save a template!";
    showToast(errorMsg, 'danger');
    return;
  }
  
  const templateName = prompt(state.lang === 'ar' ? "أدخل اسم القالب المخصص:" : "Enter custom template name:", projectName);
  if (!templateName) return;
  
  const newTemplate = {
    id: 'tmpl-' + Date.now(),
    name: templateName,
    projectName: projectName,
    projectDesc: projectDesc,
    items: JSON.parse(JSON.stringify(state.quotationItems)),
    termsEn: document.getElementById('invoice-terms').value,
    termsAr: document.getElementById('invoice-terms').value // Fallback identical
  };
  
  state.customTemplates.push(newTemplate);
  localStorage.setItem('qusoor_custom_templates', JSON.stringify(state.customTemplates));
  
  // Add to quick templates toolbar dynamically
  renderCustomTemplatesToolbar();
  showToast(getTranslation('toast_template_saved'), 'success');
}

// Render dynamic custom templates in dashboard toolbar
function renderCustomTemplatesToolbar() {
  // Let's add them as options or button lists if needed
  // We can hook it up or append it to the templates section in UI
}

// Language Translation Engine
function toggleAppLanguage() {
  state.lang = state.lang === 'en' ? 'ar' : 'en';
  localStorage.setItem('qusoor_app_lang', state.lang);
  applyAppLanguage(state.lang);
}

function applyAppLanguage(lang) {
  // Switch direction on dashboard body
  document.body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  
  // Switch visual text values
  document.getElementById('lang-btn-text').innerText = lang === 'ar' ? 'English' : 'العربية';
  
  // Update invoice language selector to match
  const invoiceLangSelector = document.getElementById('invoice-lang-selector');
  if (invoiceLangSelector) {
    invoiceLangSelector.value = lang;
    state.invoiceLang = lang;
  }
  
  // Translate nodes with data-i18n attributes
  translatePageContent();
  
  // Swap dashboard title if in catalog, history, settings tabs
  updatePageTitle(activeTabId);
  
  // Redraw lists in correct direction
  renderItemRows();
  initCatalogUI();
  populateSettingsInputs();
  
  // Recalculate quotation (which triggers renderQuotationPreview)
  calculateQuotation();
}

function translatePageContent() {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    translateElement(el);
  });
}

function translateElement(el) {
  const key = el.getAttribute('data-i18n');
  const txt = getTranslation(key);
  if (txt) {
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = txt;
    } else {
      el.innerText = txt;
    }
  }
}

function getTranslation(key) {
  return translations[state.lang][key] || translations['en'][key] || key;
}

// Dynamic Header title updater
let activeTabId = 'create';
function updatePageTitle(tab) {
  const key = `title_${tab}`;
  document.getElementById('page-title').innerText = getTranslation(key);
}

// Export PDF directly using html2pdf CDN
function exportToPDF() {
  const previewElement = document.getElementById('quotation-preview');
  const quoteNo = document.getElementById('quotation-no').value || "QT";
  
  // Resolve all CSS custom properties to their computed values before capturing
  const computedStyle = window.getComputedStyle(previewElement);
  const bgColor = computedStyle.backgroundColor || '#ffffff';
  
  // Temporarily reset transformation scale so html2pdf captures full A4 dimensions
  const savedTransform = previewElement.style.transform;
  const savedOrigin = previewElement.style.transformOrigin;
  previewElement.style.transform = 'none';
  previewElement.style.transformOrigin = 'top left';
  
  const options = {
    margin:       [0, 0, 0, 0], // The document element already has its own 20mm/15mm inner padding
    filename:     `Quotation-${quoteNo}.pdf`,
    image:        { type: 'jpeg', quality: 0.99 },
    html2canvas:  { 
      scale: 2,
      useCORS: true,
      logging: false,
      allowTaint: true,
      backgroundColor: '#ffffff',
      onclone: (doc, element) => {
        // Force resolve CSS variables on cloned element for correct color rendering
        element.style.setProperty('--invoice-text-primary', '#1e293b');
        element.style.setProperty('--invoice-text-secondary', '#334155');
        element.style.setProperty('--invoice-text-muted', '#64748b');
        element.style.setProperty('--invoice-border', '#e2e8f0');
        element.style.setProperty('--invoice-bg-light', '#f8fafc');
        element.style.setProperty('--primary', '#2563eb');
        element.style.setProperty('--danger', '#ef4444');
        element.style.color = '#1e293b';
        element.style.backgroundColor = '#ffffff';
        // Ensure company details and meta cards are visible
        doc.querySelectorAll('.invoice-company-details p').forEach(p => {
          p.style.color = '#334155';
        });
        doc.querySelectorAll('.meta-info-card p, .meta-info-row span').forEach(el => {
          el.style.color = '#1e293b';
        });
        doc.querySelectorAll('.meta-info-card h4').forEach(h => {
          h.style.color = '#334155';
        });
        doc.querySelectorAll('.item-desc-title').forEach(el => {
          el.style.color = '#1e293b';
        });
        doc.querySelectorAll('.item-desc-subtitle').forEach(el => {
          el.style.color = '#475569';
        });
      }
    },
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak:    { mode: ['css', 'legacy'] }
  };
  
  // Trigger html2pdf build
  html2pdf().from(previewElement).set(options).save().then(() => {
    // Restore transformation scale
    previewElement.style.transform = savedTransform;
    previewElement.style.transformOrigin = savedOrigin;
  }).catch(err => {
    console.error("PDF generation failed:", err);
    previewElement.style.transform = savedTransform;
    previewElement.style.transformOrigin = savedOrigin;
  });
}

// Switch between panels (Create, Catalog, History, Clients, Settings)
function switchTab(tabId) {
  activeTabId = tabId;
  
  // Update sidebar menu highlight
  const menuItems = document.querySelectorAll('.sidebar-menu .menu-item');
  menuItems.forEach(el => el.classList.remove('active'));
  document.getElementById(`menu-${tabId}`).classList.add('active');
  
  // Update tab panel content visibility
  const tabPanels = document.querySelectorAll('.tab-content');
  tabPanels.forEach(el => el.classList.remove('active'));
  document.getElementById(`tab-${tabId}`).classList.add('active');
  
  // Close mobile sidebar menu if open
  document.getElementById('sidebar').classList.remove('active');
  
  // Update page header text
  updatePageTitle(tabId);
  
  // If loading settings, initialize inputs
  if (tabId === 'settings') {
    populateSettingsInputs();
  }
  
  // Recalculate if loading creator panel to ensure QR codes trigger
  if (tabId === 'create') {
    calculateQuotation();
  }
}

// Mobile navigation menu toggling
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('active');
}

// Mobile edit vs preview toggles
function switchMobileView(view) {
  const editPanel = document.getElementById('mobile-panel-edit');
  const previewPanel = document.getElementById('mobile-panel-preview');
  const btnEdit = document.getElementById('btn-mobile-edit');
  const btnPreview = document.getElementById('btn-mobile-preview');
  
  if (view === 'edit') {
    editPanel.classList.add('active');
    previewPanel.classList.remove('active');
    btnEdit.classList.add('active');
    btnPreview.classList.remove('active');
  } else {
    editPanel.classList.remove('active');
    previewPanel.classList.add('active');
    btnEdit.classList.remove('active');
    btnPreview.classList.add('active');
  }
}

// Theme mode controls
function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('qusoor_app_theme', state.theme);
  applyTheme(state.theme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeIcon = document.getElementById('theme-icon');
  if (theme === 'dark') {
    themeIcon.className = 'fa-solid fa-sun';
  } else {
    themeIcon.className = 'fa-solid fa-moon';
  }
}

// Live Preview Zoom control scale
function adjustZoom(factor) {
  let z = state.zoom + factor;
  // Bound limits
  if (z < 0.5) z = 0.5;
  if (z > 1.5) z = 1.5;
  
  state.zoom = z;
  document.getElementById('zoom-value-display').innerText = `${Math.round(z * 100)}%`;
  
  const doc = document.getElementById('quotation-preview');
  doc.style.setProperty('--preview-scale', z);
  doc.style.transform = `scale(${z})`;
}

// Currencies mapping symbol changes
function updateCurrencySymbol(curr) {
  state.currency = curr;
  calculateQuotation();
}

// Custom Company Logo image handling
function handleLogoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(e) {
    const base64Str = e.target.result;
    state.settings.logoBase64 = base64Str;
    localStorage.setItem('qusoor_settings', JSON.stringify(state.settings));
    populateSettingsInputs();
    calculateQuotation(); // Redraw preview
  };
  reader.readAsDataURL(file);
}

function resetToDefaultLogo() {
  state.settings.logoBase64 = "";
  localStorage.setItem('qusoor_settings', JSON.stringify(state.settings));
  populateSettingsInputs();
  calculateQuotation();
}

// Dynamic Toast Notifications
function showToast(message, type = 'primary') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = 'fa-info-circle';
  if (type === 'success') icon = 'fa-circle-check';
  if (type === 'warning') icon = 'fa-triangle-exclamation';
  if (type === 'danger') icon = 'fa-circle-xmark';
  
  toast.innerHTML = `
    <i class="fa-solid ${icon}"></i>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Auto remove after 3.5 seconds
  setTimeout(() => {
    toast.style.animation = 'none';
    toast.offsetHeight; /* trigger reflow */
    toast.style.animation = state.lang === 'ar' ? 'toastSlideInRtl 0.3s reverse' : 'toastSlideIn 0.3s reverse';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// PRINT / PDF Generation action
function printInvoice() {
  window.print();
}




// Export PNG directly using html2canvas
function exportToPNG() {
  const previewElement = document.getElementById('quotation-preview');
  const quoteNo = document.getElementById('quotation-no').value || "QT";
  
  // Temporarily reset transformation scale so html2canvas captures at full 100% scale
  previewElement.style.transform = 'none';
  
  html2canvas(previewElement, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false
  }).then(canvas => {
    const link = document.createElement('a');
    link.download = `Quotation-${quoteNo}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    
    // Restore transformation scale
    previewElement.style.transform = `scale(${state.zoom})`;
  }).catch(err => {
    console.error("PNG generation failed:", err);
    previewElement.style.transform = `scale(${state.zoom})`;
  });
}

// Export raw JSON Quotation backup
function exportQuotationAsJSON() {
  const clientName = document.getElementById('client-name').value.trim() || "Client";
  const quoteNo = document.getElementById('quotation-no').value || "QT";
  
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
    clientName: clientName,
    clientCompany: document.getElementById('client-company').value.trim(),
    clientPhone: document.getElementById('client-phone').value.trim(),
    clientEmail: document.getElementById('client-email').value.trim(),
    projectName: document.getElementById('project-name').value.trim(),
    projectDesc: document.getElementById('project-desc').value.trim(),
    date: document.getElementById('quotation-date').value,
    currency: state.currency,
    vatRate: parseFloat(document.getElementById('global-vat-rate').value) || 0,
    items: state.quotationItems,
    notes: document.getElementById('invoice-notes').value.trim(),
    terms: document.getElementById('invoice-terms').value.trim()
  }));
  
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href",     dataStr);
  downloadAnchor.setAttribute("download", `Quotation-${quoteNo}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

// Import Quotation from uploaded JSON backup file
function importQuotationFromJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const q = JSON.parse(e.target.result);
      
      // Load details into editor inputs
      document.getElementById('client-name').value = q.clientName || "";
      document.getElementById('client-company').value = q.clientCompany || "";
      document.getElementById('client-phone').value = q.clientPhone || "";
      document.getElementById('client-email').value = q.clientEmail || "";
      document.getElementById('project-name').value = q.projectName || "";
      document.getElementById('project-desc').value = q.projectDesc || "";
      document.getElementById('quotation-date').value = q.date || new Date().toISOString().split('T')[0];
      
      if (q.notes) document.getElementById('invoice-notes').value = q.notes;
      if (q.terms) document.getElementById('invoice-terms').value = q.terms;
      
      // Update currency
      document.getElementById('global-currency').value = q.currency || 'OMR';
      state.currency = q.currency || 'OMR';
      document.getElementById('global-vat-rate').value = q.vatRate !== undefined ? q.vatRate : 5;
      
      // Set items
      state.quotationItems = q.items || [];
      
      renderItemRows();
      calculateQuotation();
      
      showToast(getTranslation('toast_import_success'), 'success');
      
      // Reset input element
      event.target.value = "";
    } catch(err) {
      showToast(getTranslation('toast_import_fail'), 'danger');
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}

// WhatsApp Share generator link
function shareOnWhatsApp() {
  const clientName = document.getElementById('client-name').value.trim();
  const projectName = document.getElementById('project-name').value.trim();
  const quoteNo = document.getElementById('quotation-no').value.trim();
  const clientPhone = document.getElementById('client-phone').value.trim();
  
  if (!clientName || !projectName) {
    alert(state.lang === 'ar' ? "الرجاء إدخال اسم العميل والمشروع لمشاركة عرض السعر!" : "Please fill Client Name and Project Name to share quote!");
    return;
  }
  
  // Calculate Grand Total
  let subtotal = 0;
  let discount = 0;
  let vat = 0;
  const vatRate = parseFloat(document.getElementById('global-vat-rate').value) || 0;
  state.quotationItems.forEach(item => {
    const s = item.price * item.qty;
    const d = s * (item.discount / 100);
    const n = s - d;
    const v = n * (vatRate / 100);
    subtotal += s;
    discount += d;
    vat += v;
  });
  
  const grandTotal = subtotal - discount + vat;
  const decimals = state.currency === 'OMR' ? 3 : 2;
  const amountStr = `${grandTotal.toFixed(decimals)} ${state.currency}`;
  
  // Message draft
  let msg = "";
  if (state.lang === 'ar') {
    msg = `*مرحباً ${clientName}،*\n\nتجدون أدناه تفاصيل مقترح عرض السعر الخاص بنا لمشروعكم:\n\n*الشركة المصدرة:* قصور تك | QUSOOR TECH\n*رقم عرض السعر:* ${quoteNo}\n*المشروع:* ${projectName}\n*المجموع الإجمالي الكلي:* ${amountStr}\n\nيرجى مراجعة عرض السعر والتواصل معنا للاعتماد والبدء في التنفيذ.\n\nشكرًا لثقتكم بنا،\n*قصور تك | فارس محمود*\nالهاتف: +968 71732337`;
  } else {
    msg = `*Dear ${clientName},*\n\nPlease find below the summary of our project proposal & quotation:\n\n*Provider:* QUSOOR TECH\n*Quotation No:* ${quoteNo}\n*Project:* ${projectName}\n*Grand Total:* ${amountStr}\n\nPlease review the details. We look forward to collaborating with you.\n\nBest regards,\n*QUSOOR TECH | Fares Mahmoud*\nPhone: +968 71732337`;
  }
  
  const encodedMsg = encodeURIComponent(msg);
  
  // Clean phone number for link
  let cleanPhone = clientPhone.replace(/\+/g, "").replace(/\s/g, "").replace(/-/g, "");
  // Default prefix Oman country if 8 digits
  if (cleanPhone.length === 8 && (cleanPhone.startsWith('9') || cleanPhone.startsWith('7'))) {
    cleanPhone = '968' + cleanPhone;
  }
  
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMsg}`;
  window.open(whatsappUrl, '_blank');
}

// Export customized services catalog as a static services.json file
function exportCatalogAsJSONFile() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state.services, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href",     dataStr);
  downloadAnchor.setAttribute("download", `services.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

// Export all dashboard data (catalog, settings, history, client DB) as a single JSON file
function exportFullBackup() {
  const backupData = {
    settings: state.settings,
    services: state.services,
    history: state.history,
    clients: state.clients,
    customTemplates: state.customTemplates
  };
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupData, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href",     dataStr);
  downloadAnchor.setAttribute("download", `QusoorQuotation_FullBackup.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

// Restore all dashboard data from a downloaded JSON backup
function importFullBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const backup = JSON.parse(e.target.result);
      
      if (backup.settings) {
        state.settings = backup.settings;
        localStorage.setItem('qusoor_settings', JSON.stringify(state.settings));
      }
      if (backup.services) {
        state.services = backup.services;
        localStorage.setItem('qusoor_services', JSON.stringify(state.services));
      }
      if (backup.history) {
        state.history = backup.history;
        localStorage.setItem('qusoor_history', JSON.stringify(state.history));
      }
      if (backup.clients) {
        state.clients = backup.clients;
        localStorage.setItem('qusoor_clients', JSON.stringify(state.clients));
      }
      if (backup.customTemplates) {
        state.customTemplates = backup.customTemplates;
        localStorage.setItem('qusoor_custom_templates', JSON.stringify(state.customTemplates));
      }
      
      // Reload the application UI state
      initCatalogUI();
      loadHistoryFromStorage();
      populateSettingsInputs();
      calculateQuotation();
      
      showToast(state.lang === 'ar' ? 'تم استعادة النسخة الاحتياطية بنجاح!' : 'Dashboard backup restored successfully!', 'success');
      event.target.value = "";
    } catch(err) {
      showToast(state.lang === 'ar' ? 'فشل في قراءة ملف النسخة الاحتياطية. يرجى التأكد من اختيار ملف صحيح.' : 'Failed to read backup file. Please select a valid backup JSON.', 'danger');
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}
