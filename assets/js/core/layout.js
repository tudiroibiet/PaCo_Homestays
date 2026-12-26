/* =========================================================
   KHUNG CHUNG: header, menu điện thoại, thanh tab dưới đáy,
   nút Zalo nổi, footer.
   Viết 1 lần ở đây, mọi trang dùng chung.
   Thẻ <body data-page="..."> quyết định mục menu nào đang sáng.
   ========================================================= */
window.PACO = window.PACO || {};

(function (P) {
  // ----- Menu chính (sửa tên / thêm trang tại đây) -----
  const NAV = [
    { key: "home", label: "Khám phá", href: "index.html", icon: "home" },
    { key: "di-san", label: "Điểm đến", href: "pages/di-san.html", icon: "pin" },
    { key: "am-thuc", label: "Ẩm thực", href: "pages/am-thuc.html", icon: "bowl" },
    { key: "cho-phien", label: "Chợ phiên", href: "pages/cho-phien.html", icon: "basket" },
    { key: "bon-mua", label: "Bốn mùa", href: "pages/bon-mua.html", icon: "sun" },
    { key: "luu-tru", label: "Lưu trú", href: "pages/luu-tru.html", icon: "bed" },
    { key: "hanh-trinh", label: "Hành trình", href: "pages/hanh-trinh.html", icon: "route" },
    { key: "ban-do", label: "Bản đồ", href: "pages/ban-do.html", icon: "map" },
  ];

  // ----- Thanh tab dưới đáy (chỉ hiện trên điện thoại) -----
  const TABS = ["home", "di-san", "luu-tru", "hanh-trinh", "ban-do"];

  const page = document.body.dataset.page || "";
  const site = P.site;
  const hot = site.hotline.phone;

  const navLinks = NAV.map(
    (n) => `<a href="${P.url(n.href)}" class="${n.key === page ? "is-active" : ""}">${n.label}</a>`
  ).join("");

  const header = `
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${P.url("index.html")}">
        <span class="brand-mark"><img src="${P.url("assets/images/logo.jpg")}" alt="Logo ${P.esc(site.name)}"></span>
        <span class="brand-text">${site.name}<small>${site.slogan}</small></span>
      </a>
      <nav class="main-nav" aria-label="Menu chính">${navLinks}</nav>
      <div class="header-actions">
        <div class="lang-switch" role="group" aria-label="Ngôn ngữ / Language">
          ${[["vi", "Tiếng Việt"], ["en", "English"]]
            .map(
              ([k, name]) =>
                `<button type="button" data-lang="${k}" lang="${k}" aria-label="${name}" aria-pressed="${k === P.lang}">${k.toUpperCase()}</button>`
            )
            .join("")}
        </div>
        <a class="btn btn-primary btn-sm header-cta" href="${P.url("pages/luu-tru.html")}">${P.icon("bed", 18)}Đặt homestay</a>
        <button class="icon-btn menu-toggle" type="button" aria-label="Mở menu">${P.icon("menu", 22)}</button>
      </div>
    </div>
  </header>`;

  const drawer = `
  <div class="drawer" aria-hidden="true">
    <div class="drawer-backdrop" data-close></div>
    <aside class="drawer-panel">
      <div class="drawer-head">
        <span class="brand-text">${site.name}<small>${site.slogan}</small></span>
        <button class="icon-btn" type="button" data-close aria-label="Đóng menu">${P.icon("close", 22)}</button>
      </div>
      <nav class="drawer-nav">
        ${NAV.map(
          (n) => `<a href="${P.url(n.href)}" class="${n.key === page ? "is-active" : ""}">${P.icon(n.icon, 20)}${n.label}</a>`
        ).join("")}
      </nav>
      <div class="drawer-foot">
        <p class="muted small">Hỏi đường, đặt phòng:</p>
        ${P.zalo.phoneLink(hot)}
      </div>
    </aside>
  </div>`;

  const tabbar = `
  <nav class="tabbar" aria-label="Điều hướng nhanh">
    ${TABS.map((k) => NAV.find((n) => n.key === k))
      .map(
        (n) => `<a href="${P.url(n.href)}" class="${n.key === page ? "is-active" : ""}">${P.icon(n.icon, 22)}<span>${
          n.key === "home" ? "Trang chủ" : n.label
        }</span></a>`
      )
      .join("")}
    <button type="button" class="menu-toggle">${P.icon("menu", 22)}<span>Menu</span></button>
  </nav>`;

  const floatZalo = `
  <a class="float-zalo" href="${P.zalo.link(hot)}" target="_blank" rel="noopener" aria-label="Nhắn Zalo cho Pà Cò">
    <span class="float-zalo-icon">Zalo</span>
    <span class="float-zalo-text">Hỏi đường & đặt phòng</span>
  </a>`;

  const footer = `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <span class="brand-text">${site.name}<small>${site.slogan}</small></span>
        <p>Cổng thông tin du lịch cộng đồng xã Pà Cò — di sản, chợ phiên, bốn mùa và các homestay của người Mông.</p>
      </div>
      <div>
        <h4>Khám phá</h4>
        ${NAV.slice(1, 5).map((n) => `<a href="${P.url(n.href)}">${n.label}</a>`).join("")}
      </div>
      <div>
        <h4>Lên kế hoạch</h4>
        ${NAV.slice(5).map((n) => `<a href="${P.url(n.href)}">${n.label}</a>`).join("")}
        <a href="${P.url("pages/luu-tru.html")}">Danh sách homestay</a>
      </div>
      <div>
        <h4>Liên hệ</h4>
        <p>Xã Pà Cò, tỉnh Phú Thọ</p>
        <p>${site.hotline.name}</p>
        ${P.zalo.phoneLink(hot, "on-dark")}
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© 2026 ${site.name} · Du lịch cộng đồng</span>
      <span>made by group </span>
    </div>
  </footer>`;

  document.body.insertAdjacentHTML("afterbegin", header + drawer);
  document.body.insertAdjacentHTML("beforeend", footer + tabbar + floatZalo);

  // ----- Đổi ngôn ngữ -----
  P.$$(".lang-switch button").forEach((b) => b.addEventListener("click", () => P.setLang(b.dataset.lang)));

  // ----- Mở / đóng menu -----
  const drawerEl = P.$(".drawer");
  const setDrawer = (open) => {
    drawerEl.classList.toggle("is-open", open);
    drawerEl.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  P.$$(".menu-toggle").forEach((b) => b.addEventListener("click", () => setDrawer(true)));
  P.$$("[data-close]", drawerEl).forEach((b) => b.addEventListener("click", () => setDrawer(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setDrawer(false));

  // Icon viết sẵn trong HTML: <i data-icon="phone"></i>
  P.hydrateIcons();
})(window.PACO);
