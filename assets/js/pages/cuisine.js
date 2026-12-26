/* Trang Ẩm thực: hiển thị các món đặc sản Pà Cò kèm dải ảnh nhỏ bấm đổi ảnh lớn */
(function (P) {
  const root = P.$("#cuisine-list");
  if (!root) return;

  root.innerHTML = (P.cuisine || [])
    .map((dish, idx) => {
      const photos = [...new Set([dish.image, ...(dish.gallery || [])].filter(Boolean))];
      return `
      <article class="card cuisine-card">
        <div class="cuisine-gallery">
          ${P.media({ image: photos[0] || "", alt: dish.name, tone: "earth", cls: "cuisine-banner" })}
          ${
            photos.length > 1
              ? `<div class="thumb-strip" aria-label="Ảnh ${P.esc(dish.name)}">${photos
                  .map(
                    (src, i) => `<button type="button" class="thumb ${i === 0 ? "is-active" : ""}" data-src="${P.url(src)}" aria-label="Xem ảnh ${i + 1}">
                      <img src="${P.url(src)}" alt="" loading="lazy"></button>`
                  )
                  .join("")}</div>`
              : ""
          }
        </div>
        <div class="cuisine-body">
          <div class="cuisine-meta"><span class="mono">${P.pad2(idx + 1)}</span><span class="tag tag-primary">${P.esc(dish.tag)}</span></div>
          <h2>${P.esc(dish.name)}</h2>
          <p>${P.esc(dish.description)}</p>
          <a class="link-arrow" href="di-san-chi-tiet.html?id=${dish.id}">Xem chi tiết & bản đồ ${P.icon("arrowRight", 16)}</a>
        </div>
      </article>`;
    })
    .join("");

  root.addEventListener("click", (e) => {
    const thumb = e.target.closest(".thumb");
    if (!thumb) return;
    const card = thumb.closest(".cuisine-card");
    const banner = P.$(".cuisine-banner img", card);
    if (!banner) return;
    banner.src = thumb.dataset.src;
    P.$$(".thumb", card).forEach((x) => x.classList.toggle("is-active", x === thumb));
  });
})(window.PACO);
