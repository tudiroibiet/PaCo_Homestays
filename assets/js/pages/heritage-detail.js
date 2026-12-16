/* Trang chi tiết điểm đến: bài viết + thông tin chuyến đi */
(function (P) {
  const root = P.$("#story-detail");
  const idx = P.heritage.findIndex((h) => h.id === P.param("id"));
  const item = P.heritage[idx];

  if (!item) {
    root.innerHTML = `<div class="section"><div class="empty">
      Không tìm thấy hồ sơ này. <a class="link-arrow" href="di-san.html">Quay lại trang Điểm đến</a></div></div>`;
    return;
  }

  document.title = `${item.title} — Pà Cò`;

  // Chèn câu trích dẫn sau đoạn văn thứ 2
  const paragraphs = item.body.map((p, i) => `<p class="${i === 0 ? "dropcap" : ""}">${p}</p>`);
  if (item.quote) {
    paragraphs.splice(
      Math.min(2, paragraphs.length),
      0,
      `<blockquote class="pull-quote"><p>“${item.quote.text}”</p><cite>${item.quote.source}</cite></blockquote>`
    );
  }

  const contacts = item.contacts || (item.contact ? [item.contact] : []);

  // Homestay gần nhất (tính theo tọa độ)
  const dist = (a, b) => Math.hypot(a.lat - b.lat, a.lng - b.lng);
  const nearby = [...P.homestays].sort((a, b) => dist(a.coords, item.coords) - dist(b.coords, item.coords)).slice(0, 3);

  const related = P.heritage.filter((h) => h.id !== item.id).slice(0, 3);

  root.innerHTML = `
    <header class="page-head">
      <nav class="breadcrumb"><a href="../index.html">Trang chủ</a><span><a href="di-san.html">Điểm đến</a></span><span>${item.title}</span></nav>
      <span class="eyebrow">${P.categoryLabel(item.category)}</span>
      <h1 class="h-page" style="max-width:860px">${item.title}</h1>
      <div class="tags" style="margin-top:16px">
        <span class="tag">${P.icon("pin", 14)} ${item.place}</span>
        <span class="tag">${P.icon("clock", 14)} ${item.schedule}</span>
      </div>
    </header>

    ${P.media({ image: item.image, alt: item.title, tone: item.tone, cls: "market-banner" })}
    ${
      (item.gallery || []).length > 1
        ? `<div class="thumb-strip" aria-label="${P.esc(P.t("Ảnh {x}", { x: item.title }))}">${item.gallery
            .map(
              (src, i) => `<button type="button" class="thumb ${i === 0 ? "is-active" : ""}" data-src="${P.url(src)}" aria-label="${P.t("Xem ảnh {n}", { n: i + 1 })}">
                <img src="${P.url(src)}" alt="" loading="lazy"></button>`
            )
            .join("")}</div>`
        : ""
    }

    <div class="article-layout section">
      <article class="prose">
        ${paragraphs.join("")}
        <a class="link-arrow" href="ban-do.html?focus=${item.id}">${P.icon("map", 18)} Xem vị trí trên bản đồ</a>
      </article>

      <aside class="aside-card">
        <h3>Thông tin chuyến đi</h3>
        <p>Giá chỉ để tham khảo, nên hỏi lại nơi tổ chức trước khi đi.</p>
        <div class="gloss-item">
          <div class="gloss-head"><b>Địa điểm</b></div><p>${item.place}</p>
        </div>
        <div class="gloss-item">
          <div class="gloss-head"><b>Thời gian</b></div><p>${item.schedule}</p>
        </div>
        ${(item.prices || [])
          .map(
            (g) => `<div class="gloss-item">
              <div class="gloss-head"><b>${g.label}</b></div>
              <p class="price-line">${g.value}</p></div>`
          )
          .join("")}
        ${(item.glossary || [])
          .map(
            (g) => `<div class="gloss-item">
              <div class="gloss-head"><b>${g.term}</b><span>${g.tag}</span></div>
              <p>${g.desc}</p></div>`
          )
          .join("")}
        ${contacts
          .map((c) => `<div class="contact-box"><small>Liên hệ đặt trải nghiệm</small><b>${c.name}</b>${P.zalo.phoneLink(c.phone)}</div>`)
          .join("")}
        <a class="btn btn-ghost btn-sm" style="margin-top:14px;width:100%;justify-content:center" href="${P.placeDirections(item)}" target="_blank" rel="noopener">${P.icon("navigation", 16)} Chỉ đường Google Maps</a>
      </aside>
    </div>

    <section>
      <div class="section-head"><div><span class="eyebrow">Ở gần đây</span><h2 class="h-section">Homestay ở gần</h2></div>
        <a class="link-arrow" href="luu-tru.html">Tất cả homestay ${P.icon("arrowRight", 18)}</a></div>
      <div class="grid-3">${nearby.map(P.stayCard).join("")}</div>
    </section>

    <section class="section" style="padding-bottom:0">
      <div class="section-head"><div><span class="eyebrow">Đọc tiếp</span><h2 class="h-section">Điểm đến khác</h2></div></div>
      <div class="grid-3">${related.map((h) => P.storyCard(h, P.heritage.indexOf(h))).join("")}</div>
    </section>
  `;

  // Bấm ảnh nhỏ để đổi ảnh lớn
  const strip = P.$(".thumb-strip", root);
  const banner = P.$(".market-banner img", root);
  if (strip && banner) {
    strip.addEventListener("click", (e) => {
      const b = e.target.closest(".thumb");
      if (!b) return;
      banner.src = b.dataset.src;
      P.$$(".thumb", strip).forEach((x) => x.classList.toggle("is-active", x === b));
    });
  }
})(window.PACO);
