/* Trang Hành trình: tạo lịch trình theo lựa chọn, sao chép, gửi Zalo */
(function (P) {
  const data = P.itinerary;
  const state = { duration: "2n1d", focus: "san-may", market: true };

  // ----- Vẽ các nút chọn -----
  P.$("#duration").innerHTML = Object.entries(data.durations)
    .map(([k, d]) => `<button type="button" data-duration="${k}">${d.label}</button>`)
    .join("");

  P.$("#focus").innerHTML = Object.entries(data.focuses)
    .map(([k, f]) => `<button type="button" class="chip" data-focus="${k}">${f.label}</button>`)
    .join("");

  // ----- Ghép lịch trình từ dữ liệu -----
  function buildPlan() {
    const tpl = data.durations[state.duration];
    const focus = data.focuses[state.focus];

    return tpl.days.map((day) => ({
      title: state.market && day.titleMarket ? day.titleMarket : day.title,
      items: day.items.map((it) => {
        if (it.focus) return { time: it.time, ...focus.activities[it.focus], kind: "focus" };
        if (it.market) return { time: it.time, ...(state.market ? data.market.yes : data.market.no), kind: state.market ? "market" : "" };
        return { ...it, kind: "" };
      }),
    }));
  }

  function planToText(plan) {
    const head = `LỊCH TRÌNH PÀ CÒ — ${data.durations[state.duration].label.toUpperCase()}\nTrọng tâm: ${data.focuses[state.focus].label}`;
    const days = plan
      .map((d, i) => `\nNgày ${P.pad2(i + 1)}: ${d.title}\n` + d.items.map((it) => `  ${it.time}  ${it.title}`).join("\n"))
      .join("\n");
    return head + "\n" + days;
  }

  function render() {
    P.$$("#duration button").forEach((b) => b.classList.toggle("is-active", b.dataset.duration === state.duration));
    P.$$("#focus .chip").forEach((b) => b.classList.toggle("is-active", b.dataset.focus === state.focus));

    P.$("#plan-sub").textContent = `${data.durations[state.duration].label.toUpperCase()} · TỪ HÀ NỘI (${data.fromHanoi})`;

    const plan = buildPlan();
    P.$("#plan-days").innerHTML = plan
      .map(
        (d, i) => `
        <div class="plan-day">
          <div class="plan-day-head"><span class="mono">Ngày ${P.pad2(i + 1)}</span><b>${d.title}</b></div>
          ${d.items
            .map(
              (it) => `
            <div class="plan-item ${it.kind === "focus" ? "is-focus" : ""}">
              <time>${it.time}</time>
              <div>
                <h4>${it.title}
                  ${it.kind === "focus" ? `<span class="tag tag-primary">Theo trọng tâm</span>` : ""}
                  ${it.kind === "market" ? `<span class="tag tag-gold">Chợ phiên</span>` : ""}
                </h4>
                <p>${it.desc}</p>
              </div>
            </div>`
            )
            .join("")}
        </div>`
      )
      .join("");

    if (state.market) {
      P.$("#plan-days").insertAdjacentHTML(
        "afterbegin",
        `<div class="note" style="margin-top:20px">${P.icon("calendar", 18)}<div>Để kịp chợ phiên sáng Chủ Nhật, bạn nên <b>khởi hành từ Hà Nội vào sáng Thứ Bảy</b>.</div></div>`
      );
    }

    // Gợi ý homestay hợp với trọng tâm
    const picks = P.homestays.filter((s) => s.suits.includes(state.focus)).slice(0, 3);
    P.$("#plan-suggest").innerHTML = `
      <h3>Homestay phù hợp với “${data.focuses[state.focus].label}”</h3>
      ${picks
        .map(
          (s) => `<div class="suggest-row">
            <div><a class="name" href="homestay.html?id=${s.id}">${s.name}</a><small>Xóm ${s.hamlet} · ${P.minPrice(s) > 0 ? `từ ${P.money(P.minPrice(s))}/${P.minUnit(s)}` : "giá theo ngày"}</small></div>
            ${P.zalo.phoneLink(s.phone)}
          </div>`
        )
        .join("")}`;
  }

  // ----- Sự kiện -----
  P.$("#duration").addEventListener("click", (e) => {
    const b = e.target.closest("[data-duration]");
    if (b) (state.duration = b.dataset.duration), render();
  });
  P.$("#focus").addEventListener("click", (e) => {
    const b = e.target.closest("[data-focus]");
    if (b) (state.focus = b.dataset.focus), render();
  });
  P.$("#market").addEventListener("change", (e) => {
    state.market = e.target.checked;
    render();
  });

  P.$("#copy-plan").addEventListener("click", () => {
    P.copy(planToText(buildPlan())).then((ok) => P.toast(ok ? "Đã sao chép lịch trình" : "Trình duyệt không cho phép sao chép"));
  });

  P.$("#send-plan").addEventListener("click", () => {
    const msg = `Chào Pà Cò, mình dự định đi theo lịch trình này, nhờ tư vấn homestay còn phòng giúp mình nhé:\n\n${planToText(buildPlan())}`;
    P.zalo.send(P.site.hotline.phone, msg);
  });

  // ----- Form nhận cẩm nang -----
  P.$("#guide-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = P.$("#g-name").value.trim();
    const people = P.$("#g-people").value;
    const date = P.$("#g-date").value;
    const period = P.$("#g-period").value;

    if (name.length < 2) {
      P.$("#g-error").textContent = "Vui lòng nhập họ và tên.";
      P.$("#g-name").focus();
      return;
    }
    P.$("#g-error").textContent = "";

    const msg =
      `Chào Pà Cò, mình là ${name}. Mình muốn nhận cẩm nang điểm bản & danh sách homestay.\n` +
      `- Số người: ${people}\n` +
      (date ? `- Ngày đi dự kiến: ${P.formatDate(date)}\n` : "") +
      `- Thời gian: ${period}\n` +
      `- Lịch trình quan tâm: ${data.durations[state.duration].label}, ${data.focuses[state.focus].label}`;
    P.zalo.send(P.site.hotline.phone, msg);
  });

  render();
})(window.PACO);
