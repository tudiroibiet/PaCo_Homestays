/* Các hàm tiện ích dùng chung cho mọi trang */
window.PACO = window.PACO || {};

(function (P) {
  P.$ = (sel, el = document) => el.querySelector(sel);
  P.$$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

  // Chống chèn mã HTML khi hiển thị chữ người dùng nhập
  P.esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // 450000 -> "450.000đ" (bản tiếng Anh: "450,000 VND")
  P.money = (n, lang = P.lang) =>
    lang === "en" ? Number(n).toLocaleString("en-US") + " VND" : Number(n).toLocaleString("vi-VN") + "đ";

  // Lấy tham số trên đường dẫn: homestay.html?id=abc -> P.param("id") = "abc"
  P.param = (key) => new URLSearchParams(location.search).get(key);

  // Đường dẫn tương đối tới thư mục gốc (khai báo bằng data-root trên thẻ <body>)
  P.root = () => document.body.dataset.root || ".";
  P.url = (path) => P.root() + "/" + path;

  P.monthEn = (m) => "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[m - 1];

  P.pad2 = (n) => String(n).padStart(2, "0");

  // "2026-12-20" -> "20/12/2026" (bản tiếng Anh: "20 Dec 2026")
  P.formatDate = (iso, lang = P.lang) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-");
    if (lang === "en") return `${Number(d)} ${P.monthEn(m)} ${y}`;
    return `${d}/${m}/${y}`;
  };

  // Thông báo nhỏ ở cuối màn hình
  let toastTimer;
  P.toast = (msg) => {
    let el = P.$(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 3200);
  };

  // Sao chép chữ vào bộ nhớ tạm (clipboard)
  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  P.copy = (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        () => true,
        () => fallbackCopy(text)
      );
    }
    return Promise.resolve(fallbackCopy(text));
  };
})(window.PACO);
