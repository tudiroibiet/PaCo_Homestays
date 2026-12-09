/* Trang Bản đồ: danh sách địa điểm + Google Maps nhúng (không cần API key) */
(function (P) {
  const places = [
    ...P.homestays.map((s) => ({
      id: s.id,
      type: "stay",
      name: s.name,
      sub: `Xóm ${s.hamlet} · ${P.minPrice(s) > 0 ? `từ ${P.money(P.minPrice(s))}/${P.minUnit(s)}` : "giá theo ngày"}`,
      coords: s.coords,
      phone: s.phone,
      href: `homestay.html?id=${s.id}`,
    })),
    ...P.heritage.map((h) => ({
      id: h.id,
      type: "heritage",
      name: h.title,
      sub: h.place,
      coords: h.coords,
      mapQuery: h.mapQuery,
      phone: (h.contacts || [h.contact])[0]?.phone,
      href: `di-san-chi-tiet.html?id=${h.id}`,
    })),
  ];

  const state = { type: "all", active: P.param("focus") };
  const frame = P.$("#map");

  const embed = (c, z = 15) => `https://maps.google.com/maps?q=${c.lat},${c.lng}&z=${z}&hl=vi&output=embed`;

  function show(id) {
    const p = places.find((x) => x.id === id);
    state.active = p ? p.id : null;
    frame.src = p ? P.placeEmbed(p) : embed(P.site.center, 13);
    P.$$(".place-item").forEach((el) => el.classList.toggle("is-active", el.dataset.id === state.active));
  }

  function render() {
    const list = places.filter((p) => state.type === "all" || p.type === state.type);
    P.$("#place-list").innerHTML = list
      .map(
        (p) => `
      <div class="place-item ${p.id === state.active ? "is-active" : ""}" data-id="${p.id}" role="button" tabindex="0">
        <span class="place-dot ${p.type === "heritage" ? "is-heritage" : ""}">${P.icon(p.type === "stay" ? "bed" : "landmark", 18)}</span>
        <div style="flex:1;min-width:0">
          <b>${p.name}</b><small>${p.sub}</small>
          <div class="place-links">
            <a href="${p.href}">Chi tiết</a>
            <a href="${P.placeDirections(p)}" target="_blank" rel="noopener">${P.icon("navigation", 14)} Chỉ đường</a>
          </div>
          ${p.phone ? `<div style="margin-top:8px">${P.zalo.phoneLink(p.phone)}</div>` : ""}
        </div>
      </div>`
      )
      .join("");
  }

  P.$("#place-list").addEventListener("click", (e) => {
    if (e.target.closest("a")) return; // bấm link thì không đổi bản đồ
    const item = e.target.closest(".place-item");
    if (item) show(item.dataset.id);
  });
  P.$("#place-list").addEventListener("keydown", (e) => {
    const item = e.target.closest(".place-item");
    if (item && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      show(item.dataset.id);
    }
  });

  P.$("#place-filter").addEventListener("click", (e) => {
    const b = e.target.closest("[data-type]");
    if (!b) return;
    state.type = b.dataset.type;
    P.$$("#place-filter button").forEach((x) => x.classList.toggle("is-active", x === b));
    render();
  });

  render();
  show(state.active);
})(window.PACO);
