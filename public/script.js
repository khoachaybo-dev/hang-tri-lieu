/**
 * ============================================================================
 * CẤU HÌNH NHANH (SỬA THÔNG TIN CỦA BẠN TẠI ĐÂY)
 * ============================================================================
 */
const SITE_CONFIG = {
  brandName: "HẰNG TRỊ LIỆU",
  hotlineDisplay: "0782.870.178",
  hotlineRaw: "0782870178",
  zaloPhone: "0782870178",

  // Dán link YouTube Embed của video xem thử 60s vào đây (ví dụ: "https://www.youtube.com/embed/VIDEO_ID?autoplay=1")
  // Để trống "" sẽ hiện màn hình hướng dẫn nhúng video
  demoVideoEmbedUrl: "",

  // Dán URL Google Apps Script Web App để tự động lưu đơn về Google Sheets
  // Để trống "" sẽ hoạt động ở chế độ Demo (lưu tạm LocalStorage + hiện thông báo thành công)
  googleSheetWebhookUrl: "",

  // Thời gian đếm ngược ưu đãi (tính theo giờ từ lúc mở trang, hoặc đặt mốc ngày cố định)
  countdownHours: 6,
};

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  initCurriculumTabs();
  initPricingSelectButtons();
  initFaqAccordion();
  initCountdownTimer();
  initVideoModal();
  initLeadForms();
});

/* 1. Đồng bộ Hotline & Zalo toàn trang từ SITE_CONFIG */
function applySiteConfig() {
  document.querySelectorAll("[data-hotline-text]").forEach((el) => {
    el.textContent = SITE_CONFIG.hotlineDisplay;
  });
  document.querySelectorAll("[data-hotline-link]").forEach((el) => {
    el.setAttribute("href", `tel:${SITE_CONFIG.hotlineRaw}`);
  });
  document.querySelectorAll("[data-zalo-link]").forEach((el) => {
    el.setAttribute("href", `https://zalo.me/${SITE_CONFIG.zaloPhone}`);
  });
}

/* 2. Chuyển tab chương trình học (4 gói chuyên biệt) */
function initCurriculumTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".curriculum-panel");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.tab;
      buttons.forEach((b) => b.classList.remove("is-active"));
      panels.forEach((p) => p.classList.remove("is-active"));

      btn.classList.add("is-active");
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add("is-active");
    });
  });
}

/* 3. Bấm chọn gói từ Bảng giá / Mục lục -> Tự điền sẵn vào Form & cuộn mượt */
function initPricingSelectButtons() {
  const courseSelects = document.querySelectorAll('select[name="course"]');

  document.querySelectorAll("[data-select-course]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const courseValue = btn.dataset.selectCourse;
      courseSelects.forEach((select) => {
        for (const opt of select.options) {
          if (opt.value === courseValue) {
            select.value = courseValue;
            break;
          }
        }
      });

      const targetFormSection = document.getElementById("dang-ky");
      if (targetFormSection) {
        e.preventDefault();
        targetFormSection.scrollIntoView({ behavior: "smooth", block: "start" });
        const nameInput = targetFormSection.querySelector('input[name="name"]');
        setTimeout(() => nameInput && nameInput.focus(), 550);
      }
    });
  });
}

/* 4. FAQ Accordion mượt, không bao giờ đè lên nút bên dưới */
function initFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");

  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      items.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* 5. Đồng hồ đếm ngược ưu đãi (lưu theo phiên trình duyệt để không nhảy loạn) */
function initCountdownTimer() {
  const STORAGE_KEY = "annhien_promo_deadline_v1";
  let deadline = Number(localStorage.getItem(STORAGE_KEY));
  const now = Date.now();

  if (!deadline || deadline < now) {
    deadline = now + SITE_CONFIG.countdownHours * 3600 * 1000 + 24 * 60 * 1000;
    localStorage.setItem(STORAGE_KEY, String(deadline));
  }

  const hEl = document.getElementById("cd-hours");
  const mEl = document.getElementById("cd-minutes");
  const sEl = document.getElementById("cd-seconds");
  if (!hEl || !mEl || !sEl) return;

  const tick = () => {
    const diff = Math.max(0, deadline - Date.now());
    const hours = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    hEl.textContent = String(hours).padStart(2, "0");
    mEl.textContent = String(mins).padStart(2, "0");
    sEl.textContent = String(secs).padStart(2, "0");
  };

  tick();
  setInterval(tick, 1000);
}

/* 6. Modal xem video demo 60s */
function initVideoModal() {
  const modal = document.getElementById("videoModal");
  const container = document.getElementById("videoModalContent");
  const openBtn = document.getElementById("openDemoVideo");
  const closeBtn = modal?.querySelector(".modal__close");

  if (!modal || !container || !openBtn) return;

  const openModal = () => {
    if (SITE_CONFIG.demoVideoEmbedUrl) {
      container.innerHTML = `<iframe src="${SITE_CONFIG.demoVideoEmbedUrl}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    } else {
      container.innerHTML = `
        <div class="video-placeholder">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ffd18c" stroke-width="1.8">
            <circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill="#ffd18c"/>
          </svg>
          <h3 style="font-size:1.15rem;">Khu vực phát Video Xem Thử (60 giây)</h3>
          <p style="font-size:0.9rem;max-width:460px;color:rgba(255,255,255,0.82);">
            Khi quay xong video demo hướng dẫn 1 động tác giải cơ cổ vai gáy, bạn chỉ cần dán link YouTube Embed vào biến <code>demoVideoEmbedUrl</code> trong file <code>script.js</code> là khách bấm xem trực tiếp tại đây!
          </p>
        </div>
      `;
    }
    modal.classList.add("is-open");
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    container.innerHTML = "";
  };

  openBtn.addEventListener("click", openModal);
  closeBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

/* 7. Xử lý gửi 2 Form đăng ký (Validate SĐT VN + Gửi Google Sheets nếu đã cấu hình) */
function initLeadForms() {
  const forms = document.querySelectorAll(".js-lead-form");
  const successModal = document.getElementById("successModal");
  const summaryEl = document.getElementById("successSummary");
  const closeBtn = successModal?.querySelector(".modal__close");
  const doneBtn = document.getElementById("closeSuccessBtn");

  const closeSuccess = () => successModal?.classList.remove("is-open");
  closeBtn?.addEventListener("click", closeSuccess);
  doneBtn?.addEventListener("click", closeSuccess);
  successModal?.addEventListener("click", (e) => {
    if (e.target === successModal) closeSuccess();
  });

  forms.forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const payload = {
        name: String(formData.get("name") || "").trim(),
        phone: String(formData.get("phone") || "").replace(/\s+/g, ""),
        course: String(formData.get("course") || ""),
        note: String(formData.get("note") || "").trim(),
        sourceForm: form.id,
        submittedAt: new Date().toLocaleString("vi-VN"),
      };

      // Validate số điện thoại Việt Nam cơ bản (9–11 chữ số)
      if (!/^(0|\+84)\d{8,10}$/.test(payload.phone)) {
        alert("Vui lòng nhập đúng số điện thoại (ví dụ: 0912345678) để chuyên gia gửi tài liệu PDF qua Zalo nhé!");
        form.querySelector('input[name="phone"]')?.focus();
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Đang gửi đăng ký...";

      try {
        if (SITE_CONFIG.googleSheetWebhookUrl) {
          await fetch(SITE_CONFIG.googleSheetWebhookUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
        } else {
          // Chế độ chạy mẫu: lưu tạm vào LocalStorage để test
          const saved = JSON.parse(localStorage.getItem("annhien_demo_leads") || "[]");
          saved.push(payload);
          localStorage.setItem("annhien_demo_leads", JSON.stringify(saved));
        }

        if (summaryEl) {
          summaryEl.innerHTML = `
            Cảm ơn <strong>${escapeHtml(payload.name)}</strong>!<br/>
            Chuyên gia sẽ nhắn Zalo số <strong>${escapeHtml(payload.phone)}</strong> trong ít phút để gửi tặng <strong>PDF 5 điểm xả cơ cổ vai gáy</strong> và tư vấn gói <strong>${escapeHtml(payload.course)}</strong>.
          `;
        }
        form.reset();
        successModal?.classList.add("is-open");
      } catch (err) {
        alert("Có lỗi kết nối, bạn vui lòng bấm nút Nhắn Zalo hoặc Gọi Hotline nhé!");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  });
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
