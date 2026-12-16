/* =========================================================
   MẪU THẺ DÙNG CHUNG: thẻ homestay, thẻ điểm đến
   ========================================================= */
window.PACO = window.PACO || {};

(function (P) {
  const catLabel = (key) => (P.heritageCategories || []).find((c) => c.key === key)?.label || "";

  P.minPrice = (stay) => Math.min(...stay.rooms.map((r) => r.price));

  // Đơn vị của phòng rẻ nhất ("người" / "phòng")
  P.minUnit = (stay) => stay.rooms.reduce((a, b) => (b.price < a.price ? b : a)).unit;

  // "từ 505.000đ/phòng" hoặc "giá theo ngày"
  P.fromPrice = (s) =>
    P.minPrice(s) > 0 ? P.t("từ {price}/{unit}", { price: P.money(P.minPrice(s)), unit: P.minUnit(s) }) : P.t("giá theo ngày");

  P.stayCard = (s) => {
    const href = P.url(`pages/homestay.html?id=${s.id}`);
    return `
    <article class="stay-card">
      <a href="${href}" style="position:relative;display:block">
        ${s.rating ? `<span class="media-badge">${P.icon("star", 14)} ${s.rating}</span>` : ""}
        ${P.media({ image: s.image, alt: s.name, tone: s.tone })}
      </a>
      <div class="stay-body">
        <div class="stay-meta">${P.icon("pin", 16)} ${P.t("Xóm {x}", { x: s.hamlet })} · ${s.type}</div>
        <h3 class="stay-title"><a href="${href}">${s.name}</a></h3>
        <p class="stay-summary">${s.summary}</p>
        <div class="tags">${s.highlights.map((h) => `<span class="tag">${h}</span>`).join("")}</div>
        <div class="stay-price">${P.minPrice(s) > 0 ? `Từ <strong>${P.money(P.minPrice(s))}</strong> / ${P.minUnit(s)} / đêm` : `Giá: <strong>Liên hệ (theo ngày)</strong>`}</div>
        <div class="stay-contact">
          <div>
            <span class="host">${s.host}</span>
            ${P.zalo.phoneLink(s.phone)}
          </div>
          <a class="call-btn" href="${P.zalo.tel(s.phone)}" title="${P.t("Gọi điện {x}", { x: P.zalo.format(s.phone) })}" aria-label="Gọi điện">${P.icon("phone", 18)}</a>
        </div>
      </div>
    </article>`;
  };

  P.storyCard = (h, index, wide = false) => {
    const href = P.url(`pages/di-san-chi-tiet.html?id=${h.id}`);
    return `
    <a class="story-card ${wide ? "is-wide" : ""}" href="${href}">
      ${P.media({ image: h.image, alt: h.title, tone: h.tone })}
      <div class="story-body">
        <div class="story-meta"><b>${P.pad2(index + 1)}</b> · ${catLabel(h.category)} · ${h.place}</div>
        <h3 class="story-title">${h.title}</h3>
        <p class="story-summary">${h.summary}</p>
        <span class="link-arrow">Xem chi tiết ${P.icon("arrowRight", 16)}</span>
      </div>
    </a>`;
  };

  P.categoryLabel = catLabel;

  // Google Maps cho một điểm đến: ưu tiên tìm theo tên (mapQuery), không có thì dùng tọa độ
  const placeQ = (h) => (h.mapQuery ? encodeURIComponent(h.mapQuery) : `${h.coords.lat},${h.coords.lng}`);
  P.placeEmbed = (h, z = 15) => `https://maps.google.com/maps?q=${placeQ(h)}&z=${z}&hl=${P.lang}&output=embed`;
  P.placeDirections = (h) => `https://www.google.com/maps/dir/?api=1&destination=${placeQ(h)}`;
})(window.PACO);
