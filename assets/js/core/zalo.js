/* =========================================================
   ZALO & ĐIỆN THOẠI
   - Link Zalo: https://zalo.me/<số điện thoại>
   - Zalo không cho điền sẵn tin nhắn qua link, nên khi khách bấm
     "Gửi qua Zalo", trang sẽ SAO CHÉP sẵn tin nhắn rồi mở Zalo,
     khách chỉ cần dán (Ctrl+V / giữ & Dán) rồi gửi.
   ========================================================= */
window.PACO = window.PACO || {};

(function (P) {
  const digits = (phone) => String(phone).replace(/\D/g, "");

  P.zalo = {
    link: (phone) => "https://zalo.me/" + digits(phone),
    tel: (phone) => "tel:" + digits(phone),

    // "0987000001" -> "0987 000 001"
    format: (phone) => {
      const d = digits(phone);
      return d.length === 10 ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : d;
    },

    // Số điện thoại dạng link — bấm vào mở Zalo
    phoneLink: (phone, extraCls = "") =>
      `<a class="zalo-phone ${extraCls}" href="${P.zalo.link(phone)}" target="_blank" rel="noopener" title="${P.t("Nhắn Zalo {x}", { x: P.zalo.format(phone) })}">
        <span class="zalo-badge">Zalo</span><span>${P.zalo.format(phone)}</span></a>`,

    // Hiện hộp thoại xem trước tin nhắn -> sao chép -> mở Zalo
    send: (phone, message) => openModal(phone, message),
  };

  /* ----- Hộp thoại gửi tin nhắn Zalo ----- */
  let modal;

  function buildModal() {
    modal = document.createElement("div");
    modal.className = "modal";
    modal.innerHTML = `
      <div class="modal-backdrop" data-close></div>
      <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="zalo-modal-title">
        <div class="modal-head">
          <h3 id="zalo-modal-title">Gửi yêu cầu qua Zalo</h3>
          <button class="icon-btn" type="button" data-close aria-label="Đóng">${P.icon("close", 22)}</button>
        </div>
        <ol class="modal-steps">
          <li><b>1</b><span>Bấm <em>Sao chép & mở Zalo</em></span></li>
          <li><b>2</b><span>Trong khung chat Zalo, <em>dán</em> (Ctrl+V hoặc nhấn giữ → Dán)</span></li>
          <li><b>3</b><span>Bấm <em>Gửi</em></span></li>
        </ol>
        <label class="field-label" for="zalo-msg">Nội dung tin nhắn <span class="muted">(có thể sửa)</span></label>
        <textarea class="input zalo-msg" id="zalo-msg" rows="8"></textarea>
        <div class="modal-actions">
          <button class="btn btn-zalo" type="button" data-go>${P.icon("chat", 18)} Sao chép & mở Zalo</button>
          <button class="btn btn-ghost" type="button" data-copy>${P.icon("copy", 18)} Chỉ sao chép</button>
        </div>
        <p class="modal-note">Zalo không cho phép điền sẵn tin nhắn qua đường link, nên bạn cần dán nội dung vào khung chat. Gửi tới: <b class="zalo-to"></b></p>
      </div>`;
    document.body.appendChild(modal);

    modal.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) closeModal();
    });
    document.addEventListener("keydown", (e) => e.key === "Escape" && closeModal());

    modal.querySelector("[data-copy]").addEventListener("click", async () => {
      const ok = await P.copy(modal.querySelector("#zalo-msg").value);
      P.toast(ok ? "Đã sao chép tin nhắn" : "Không sao chép được — hãy bôi đen và sao chép thủ công");
    });

    modal.querySelector("[data-go]").addEventListener("click", async () => {
      // Sao chép TRƯỚC khi mở Zalo (trang còn focus thì trình duyệt mới cho ghi clipboard)
      const ok = await P.copy(modal.querySelector("#zalo-msg").value);
      const url = P.zalo.link(modal.dataset.phone);
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      a.remove();
      P.toast(ok ? "Đã sao chép — hãy DÁN vào khung chat Zalo rồi gửi" : "Đã mở Zalo — hãy sao chép nội dung trong hộp thoại và dán vào Zalo");
    });
  }

  function openModal(phone, message) {
    if (!modal) buildModal();
    modal.dataset.phone = phone;
    modal.querySelector("#zalo-msg").value = message;
    modal.querySelector(".zalo-to").textContent = P.zalo.format(phone);
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    modal.querySelector("[data-go]").focus();
  }

  function closeModal() {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }
})(window.PACO);
