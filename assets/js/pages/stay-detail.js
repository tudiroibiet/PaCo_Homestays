/* Trang chi tiết homestay: thông tin, tính tiền, gửi yêu cầu đặt phòng qua Zalo */
(function (P) {
  const root = P.$("#stay-detail");
  const stay = P.homestays.find((s) => s.id === P.param("id"));

  if (!stay) {
    root.innerHTML = `<div class="section"><div class="empty">
      Không tìm thấy homestay này. <a class="link-arrow" href="luu-tru.html">Xem danh sách homestay</a></div></div>`;
    return;
  }

  document.title = `${stay.name} — Homestay Pà Cò`;

  const today = new Date();
  const iso = (d) => `${d.getFullYear()}-${P.pad2(d.getMonth() + 1)}-${P.pad2(d.getDate())}`;
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

  const others = P.homestays.filter((s) => s.id !== stay.id).slice(0, 3);
  const mapSrc = `https://maps.google.com/maps?q=${stay.coords.lat},${stay.coords.lng}&z=14&hl=${P.lang}&output=embed`;
  const photos = [...new Set([stay.image, ...(stay.gallery || [])].filter(Boolean))];

  root.innerHTML = `
    <header class="page-head" style="padding-bottom:20px">
      <nav class="breadcrumb"><a href="../index.html">Trang chủ</a><span><a href="luu-tru.html">Lưu trú</a></span><span>${stay.name}</span></nav>
      <div class="detail-title">
        <div>
          <span class="eyebrow">${P.t("Xóm {x}", { x: stay.hamlet })} · ${stay.type}</span>
          <h1 class="h-page">${stay.name}</h1>
        </div>
        ${stay.rating ? `<span class="tag tag-gold" style="font-size:14px;padding:6px 12px">${P.icon("star", 16)} ${stay.rating} / 5${stay.reviews ? ` ${P.t("({n} đánh giá)", { n: stay.reviews })}` : ""}</span>` : ""}
      </div>
    </header>

    ${P.media({ image: photos[0] || "", alt: stay.name, tone: stay.tone, cls: "market-banner" })}
    ${
      photos.length > 1
        ? `<div class="thumb-strip" aria-label="${P.esc(P.t("Ảnh {x}", { x: stay.name }))}">${photos
            .map(
              (src, i) => `<button type="button" class="thumb ${i === 0 ? "is-active" : ""}" data-src="${P.url(src)}" aria-label="${P.t("Xem ảnh {n}", { n: i + 1 })}">
                <img src="${P.url(src)}" alt="" loading="lazy"></button>`
            )
            .join("")}</div>`
        : ""
    }

    <div class="detail-layout">
      <div>
        <section class="detail-section">
          <h2>Giới thiệu</h2>
          <div class="prose">${stay.description.map((p) => `<p>${p}</p>`).join("")}</div>
          <div class="tags">${stay.highlights.map((h) => `<span class="tag tag-primary">${h}</span>`).join("")}</div>
        </section>

        <section class="detail-section">
          <h2>Tiện nghi</h2>
          <ul class="amenities">${stay.amenities.map((a) => `<li>${P.icon("check", 18)}${a}</li>`).join("")}</ul>
        </section>

        <section class="detail-section">
          <h2>Phòng & giá</h2>
          <div class="room-list">
            ${stay.rooms
      .map(
        (r) => `<div class="room-row">
                  <div><b>${r.name}</b><small>${r.unit === "người" ? P.t("Sức chứa tối đa {n} khách", { n: r.capacity }) : P.t("Tối đa {n} khách / phòng", { n: r.capacity })}</small></div>
                  <strong>${r.price > 0 ? `${P.money(r.price)} <small style="display:inline;color:var(--muted);font-weight:400">/ ${r.unit} / đêm</small>` : `<small style="display:inline;color:var(--muted);font-weight:500">Liên hệ (theo ngày)</small>`}</strong>
                </div>`
      )
      .join("")}
          </div>
          <p class="muted small" style="margin-top:12px">Giá tham khảo, có thể thay đổi vào cuối tuần và dịp lễ Tết. Vui lòng nhắn Zalo để xác nhận.</p>
        </section>

        <section class="detail-section">
          <h2>Vị trí</h2>
          <iframe class="map-frame" src="${mapSrc}" loading="lazy" title="${P.t("Bản đồ {x}", { x: stay.name })}"></iframe>
          <a class="link-arrow" style="margin-top:12px" target="_blank" rel="noopener"
             href="https://www.google.com/maps/dir/?api=1&destination=${stay.coords.lat},${stay.coords.lng}">
             Chỉ đường bằng Google Maps ${P.icon("external", 16)}</a>
        </section>
      </div>

      <aside class="booking-card" aria-label="Đặt phòng">
        <div class="booking-price">${P.minPrice(stay) > 0 ? `Từ <strong>${P.money(P.minPrice(stay))}</strong> / ${P.minUnit(stay)} / đêm` : `Giá: <strong>Liên hệ (theo ngày)</strong>`}</div>
        <form class="form" id="booking-form" novalidate>
          <div class="field">
            <label for="room">Loại phòng</label>
            <select class="input" id="room">
              ${stay.rooms.map((r, i) => `<option value="${i}">${r.name} — ${r.price > 0 ? `${P.money(r.price)}/${P.t(r.unit)}` : P.t("Giá theo ngày")}</option>`).join("")}
            </select>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="checkin">Nhận phòng</label>
              <input class="input" type="date" id="checkin" value="${iso(addDays(today, 7))}" min="${iso(today)}">
            </div>
            <div class="field">
              <label for="checkout">Trả phòng</label>
              <input class="input" type="date" id="checkout" value="${iso(addDays(today, 8))}" min="${iso(addDays(today, 1))}">
            </div>
          </div>
          <div class="field">
            <label for="guests">Số khách</label>
            <input class="input" type="number" id="guests" value="2" min="1" max="40">
          </div>
          <p class="field-error" id="booking-error"></p>
          <div class="booking-total" id="booking-total"></div>
          <button class="btn btn-zalo btn-block" type="submit">${P.icon("chat", 18)} Gửi yêu cầu qua Zalo</button>
          <a class="btn btn-ghost btn-block" href="${P.zalo.tel(stay.phone)}">${P.icon("phone", 18)} ${P.t("Gọi {x}", { x: P.zalo.format(stay.phone) })}</a>
        </form>

        <div class="host-box">
          <span class="host-avatar">${stay.host.split(" ").pop()[0]}</span>
          <div>
            <small>Chủ nhà</small>
            <b>${stay.host}</b><br>
            ${P.zalo.phoneLink(stay.phone)}
          </div>
        </div>
        <p class="muted small" style="margin-top:14px">Khi bấm "Gửi yêu cầu", tin nhắn đặt phòng sẽ được sao chép sẵn — bạn chỉ cần dán vào Zalo và gửi.</p>
      </aside>
    </div>

    <section class="section" style="padding-bottom:0">
      <div class="section-head"><div><span class="eyebrow">Gợi ý khác</span><h2 class="h-section">Homestay gần đó</h2></div></div>
      <div class="grid-3">${others.map(P.stayCard).join("")}</div>
    </section>
  `;

  // ----- Tính tiền -----
  const $room = P.$("#room");
  const $in = P.$("#checkin");
  const $out = P.$("#checkout");
  const $guests = P.$("#guests");
  const $err = P.$("#booking-error");

  function calc() {
    const room = stay.rooms[$room.value];
    const guests = Math.max(1, parseInt($guests.value, 10) || 1);
    const nights = Math.round((new Date($out.value) - new Date($in.value)) / 86400000);

    let error = "";
    if (!$in.value || !$out.value) error = "Vui lòng chọn ngày nhận và trả phòng.";
    else if (nights < 1) error = "Ngày trả phòng phải sau ngày nhận phòng.";

    // Số phòng cần (với phòng riêng) hoặc số người (với ngủ chung)
    const qty = room.unit === "người" ? guests : Math.ceil(guests / room.capacity);
    if (!error && room.unit === "người" && guests > room.capacity) error = P.t("Loại này nhận tối đa {n} khách.", { n: room.capacity });

    $err.textContent = error;
    const total = error ? 0 : room.price * qty * nights;

    P.$("#booking-total").innerHTML = error
      ? `<div class="muted">Chọn ngày hợp lệ để xem tạm tính.</div>`
      : room.price > 0
        ? `<div><span>${P.t("{price} × {qty} {unit} × {n} đêm", { price: P.money(room.price), qty, unit: room.unit, n: nights })}</span><span>${P.money(total)}</span></div>
           <div class="total"><span>Tạm tính</span><span>${P.money(total)}</span></div>`
        : `<div><span>${P.t("{qty} {unit} × {n} đêm (giá theo ngày)", { qty, unit: room.unit, n: nights })}</span><span>Liên hệ Zalo</span></div>`;

    return { room, guests, nights, qty, total, error };
  }

  [$room, $in, $out, $guests].forEach((el) => el.addEventListener("input", calc));
  $in.addEventListener("change", () => {
    // Tự đẩy ngày trả phòng nếu khách chọn ngày nhận muộn hơn
    if ($out.value <= $in.value) {
      const d = new Date($in.value);
      $out.value = iso(addDays(d, 1));
    }
    $out.min = iso(addDays(new Date($in.value), 1));
    calc();
  });
  calc();

  P.$("#booking-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const r = calc();
    if (r.error) return;
    // Chủ nhà đọc tiếng Việt nên phần tiếng Việt luôn dùng dữ liệu gốc
    const vi = P.vi.homestays.find((s) => s.id === stay.id);
    let msg =
      `Chào ${vi.host}, em muốn đặt phòng tại ${vi.name}:\n` +
      `- Loại phòng: ${vi.rooms[$room.value].name}\n` +
      `- Nhận phòng: ${P.formatDate($in.value, "vi")}\n` +
      `- Trả phòng: ${P.formatDate($out.value, "vi")} (${r.nights} đêm)\n` +
      `- Số khách: ${r.guests}\n` +
      `- Tạm tính trên web: ${r.room.price > 0 ? P.money(r.total, "vi") : "Liên hệ báo giá (thay đổi theo ngày)"}\n` +
      `Anh/chị kiểm tra giúp em còn phòng không ạ?`;
    if (P.lang === "en") {
      msg =
        `Hello ${stay.host}, I would like to book a room at ${stay.name}:\n` +
        `- Room type: ${r.room.name}\n` +
        `- Check-in: ${P.formatDate($in.value)}\n` +
        `- Check-out: ${P.formatDate($out.value)} (${r.nights} night${r.nights === 1 ? "" : "s"})\n` +
        `- Guests: ${r.guests}\n` +
        `- Website estimate: ${r.room.price > 0 ? P.money(r.total) : "Please quote (price varies by date)"}\n` +
        `Could you please check if a room is available?\n\n--- Tiếng Việt ---\n${msg}`;
    }
    P.zalo.send(stay.phone, msg);
  });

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
