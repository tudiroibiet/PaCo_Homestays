/* =========================================================
   CHUYỂN NGÔN NGỮ VI / EN
   - Tiếng Việt là bản gốc. Bản tiếng Anh nằm trong assets/js/i18n/.
   - Ngôn ngữ được nhớ trong trình duyệt; link có ?lang=en hoặc ?lang=vi
     sẽ mở thẳng ngôn ngữ đó (tiện gửi cho khách nước ngoài).
   - Chữ cố định trong HTML tự được dịch. Chữ ghép với biến thì gọi
     P.t("Xóm {x}", { x: "Pheo" }).
   - P.vi giữ dữ liệu gốc tiếng Việt, dùng cho tin nhắn gửi chủ nhà.
   ========================================================= */
window.PACO = window.PACO || {};

(function (P) {
  const KEY = "paco-lang";
  const valid = (l) => l === "vi" || l === "en";
  // Trình duyệt chặn localStorage thì vẫn chạy, chỉ không nhớ lựa chọn
  const load = () => {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  };
  const save = (l) => {
    try { localStorage.setItem(KEY, l); return true; } catch (e) { return false; }
  };

  const fromUrl = P.param("lang");
  if (valid(fromUrl)) save(fromUrl);
  const saved = load();
  P.lang = valid(fromUrl) ? fromUrl : valid(saved) ? saved : "vi";
  const en = P.lang === "en";

  P.setLang = (lang) => {
    if (!valid(lang) || lang === P.lang) return;
    const url = new URL(location.href);
    save(lang) ? url.searchParams.delete("lang") : url.searchParams.set("lang", lang);
    url.href === location.href ? location.reload() : location.replace(url);
  };

  const fill = (s, v = {}) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
  P.t = (text, vars) => {
    const hit = en && Object.hasOwn(P.EN_UI, text) ? P.EN_UI[text] : text;
    return typeof hit === "function" ? hit(vars || {}) : fill(hit, vars);
  };

  const DATA = ["site", "homestays", "heritage", "heritageCategories", "cuisine", "seasons", "monthCalendar", "itinerary"];
  P.vi = {};
  DATA.forEach((k) => P[k] && (P.vi[k] = en ? JSON.parse(JSON.stringify(P[k])) : P[k]));
  if (!en) return;

  document.documentElement.lang = "en";

  // ----- Ghép bản tiếng Anh vào dữ liệu -----
  function merge(target, patch) {
    Object.entries(patch).forEach(([k, v]) => {
      if (target[k] === undefined) return; // mục đã bị xóa bên tiếng Việt
      if (v && typeof v === "object") merge(target[k], v);
      else target[k] = v;
    });
  }
  DATA.forEach((k) => {
    const patch = P.EN_DATA[k];
    if (!P[k] || !patch) return;
    // Danh sách có id thì ghép theo id, còn lại ghép theo thứ tự
    if (Array.isArray(P[k]) && !Array.isArray(patch)) P[k].forEach((item) => patch[item.id] && merge(item, patch[item.id]));
    else merge(P[k], patch);
  });

  // ----- Dịch chữ cố định trên trang -----
  const ATTRS = ["aria-label", "alt", "title", "placeholder"];
  const lookup = (s) => {
    const key = s.replace(/\s+/g, " ").trim();
    const hit = Object.hasOwn(P.EN_UI, key) ? P.EN_UI[key] : null;
    return typeof hit === "string" ? hit : null;
  };

  function translateText(node) {
    const parent = node.parentElement;
    if (!parent || /^(SCRIPT|STYLE|TEXTAREA)$/.test(parent.tagName)) return;
    const hit = lookup(node.data);
    if (hit === null || hit === node.data.trim()) return;
    if (parent.tagName === "OPTION") parent.dataset.vi = node.data.trim();
    node.data = node.data.match(/^\s*/)[0] + hit + node.data.match(/\s*$/)[0];
  }

  function translate(node) {
    if (node.nodeType === Node.TEXT_NODE) return translateText(node);
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    [node, ...node.querySelectorAll("*")].forEach((el) =>
      ATTRS.forEach((a) => {
        const hit = el.hasAttribute(a) ? lookup(el.getAttribute(a)) : null;
        if (hit !== null) el.setAttribute(a, hit);
      })
    );
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateText(walker.currentNode);
  }

  document.title = P.t(document.title);
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = lookup(desc.content) || desc.content;

  translate(document.body);
  // Phần do JavaScript vẽ thêm sau (header, thẻ, hộp thoại, thông báo...)
  new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach(translate))).observe(document.body, {
    childList: true,
    subtree: true,
  });
})(window.PACO);
