/* Trang Bốn mùa: thẻ từng mùa + lịch 12 tháng */
(function (P) {
  // Màu đại diện từng mùa (khớp với tone ảnh minh họa)
  const seasonColor = { xuan: "#c9967c", ha: "#6f9a6f", thu: "#c4a06a", dong: "#8fa1ad" };

  // "Tháng 1, 2, 3" / "Jan, Feb, Mar"
  const months = (list, sep) => (P.lang === "en" ? list.map(P.monthEn).join(sep) : "Tháng " + list.join(sep));

  P.$("#season-grid").innerHTML = P.seasons
    .map(
      (s) => `
      <article class="season-card">
        <div style="position:relative">
          <span class="season-name">${s.name}</span>
          ${P.media({ image: s.image, alt: P.t("{x} ở Pà Cò", { x: s.name }), tone: s.tone, label: months([s.months[0], s.months[s.months.length - 1]], " – ") })}
        </div>
        <div class="season-body">
          <div class="season-meta">
            <span class="tag">${P.icon("calendar", 14)} ${months(s.months, ", ")}</span>
            <span class="tag">${P.icon("thermo", 14)} ${s.temp}</span>
          </div>
          <h3>${s.title}</h3>
          <p class="muted small">${s.desc}</p>
          <ul>${s.highlights.map((h) => `<li>${P.icon("check", 16)}<span>${h}</span></li>`).join("")}</ul>
          <p class="season-tip"><b>Mẹo:</b> ${s.tip}</p>
        </div>
      </article>`
    )
    .join("");

  const nowMonth = new Date().getMonth() + 1;
  const seasonOf = (m) => P.seasons.find((s) => s.months.includes(m));

  P.$("#months").innerHTML = P.monthCalendar
    .map((c) => {
      const s = seasonOf(c.month);
      return `<div class="month ${c.month === nowMonth ? "is-now" : ""}" style="--m:${seasonColor[s.id]}">
        <b>${P.lang === "en" ? P.monthEn(c.month) : "T" + P.pad2(c.month)}</b>${c.tags.map((t) => `<span>${t}</span>`).join("")}</div>`;
    })
    .join("");

  P.$("#legend").innerHTML = P.seasons
    .map((s) => `<span><i style="--m:${seasonColor[s.id]}"></i>${s.name}</span>`)
    .join("");
})(window.PACO);
