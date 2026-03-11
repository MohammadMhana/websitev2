(function () {
  // سنة الفوتر
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // قائمة الهاتف
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("nav--open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // ===== أداة تكبير/تصغير النص =====
  (function () {
    const MIN = 0.85;
    const MAX = 1.35;
    const STEP = 0.10;
    const KEY = "lh_font_scale";

    const statusEl = document.getElementById("fontStatus");
    const buttons = Array.from(document.querySelectorAll("[data-font]"));

    function clamp(v) { return Math.max(MIN, Math.min(MAX, v)); }

    function applyScale(scale) {
      const s = clamp(scale);
      document.documentElement.style.setProperty("--font-scale", String(s));
      localStorage.setItem(KEY, String(s));
      if (statusEl) statusEl.textContent = `حجم النص: ${Math.round(s * 100)}%`;
    }

    const saved = parseFloat(localStorage.getItem(KEY) || "1");
    applyScale(isNaN(saved) ? 1 : saved);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.getAttribute("data-font");
        const current =
          parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--font-scale")) || 1;

        if (action === "up") applyScale(current + STEP);
        if (action === "down") applyScale(current - STEP);
        if (action === "reset") applyScale(1);
      });
    });
  })();

  // ===== الوضع الليلي =====
  (function () {
    const KEY = "lh_theme";
    const btn = document.getElementById("themeToggle");

    function setTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem(KEY, theme);
      if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
    }

    const saved = localStorage.getItem(KEY) || "light";
    setTheme(saved);

    if (btn) {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        setTheme(current === "dark" ? "light" : "dark");
      });
    }
  })();

  // ===== Modal تفاصيل =====
  const modal = document.getElementById("modal");
  const modalBody = document.getElementById("modalBody");

  const prices = {
    premium: { amount: 35, unit: "في اليوم" },
    classic: { amount: 25, unit: "في اليوم" },
    day: { amount: 15, unit: "ليوم واحد" }
  };

  function priceBox(key) {
    const p = prices[key];
    if (!p) return "";
    return `
      <div style="
        margin-top:12px;
        padding:12px;
        border:1px solid rgba(11,77,187,0.18);
        border-radius:14px;
        background:rgba(11,77,187,0.06);
      ">
        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <strong>السعر</strong>
          <span style="font-weight:900;color:#083a8c;">$${p.amount} <span style="font-weight:700;color:#122033;">${p.unit}</span></span>
        </div>
        <div style="margin-top:6px;font-size:13px;opacity:0.85;">
          الأسعار قابلة للتعديل حسب مدة الإقامة واحتياجات الكلب.
        </div>
      </div>
    `;
  }

  const detailsMap = {
    premium: `
      <p><strong>الحزمة المميزة</strong></p>
      <p>
        هذه الحزمة مناسبة للكلاب النشيطة أو لمن يريد أعلى مستوى من العناية والمتابعة.
        يحصل كلبك على نشاطات أكثر خلال اليوم مع مساحة خاصة للعب، بالإضافة إلى تحديثات يومية.
      </p>
      <ul>
        <li>المشي أربعة مرات / ممارسة أربعة أنشطة يومياً</li>
        <li>ساحة عشب خاصة</li>
        <li>تحديثات / صور يومية</li>
        <li>مكافآت (على النحو المتفق عليه مع صاحب الحيوان الأليف)</li>
      </ul>
      ${priceBox("premium")}
    `,
    classic: `
      <p><strong>الحزمة الكلاسيكية</strong></p>
      <p>
        حزمة متوازنة تناسب أغلب الكلاب، وتجمع بين المشي اليومي واللعب الداخلي مع وقت للراحة.
        خيار ممتاز إذا كنت تريد رعاية جيدة بسعر متوسط.
      </p>
      <ul>
        <li>المشي ثلاثة مرات / ممارسة ثلاثة أنشطة يومياً</li>
        <li>حظيرة لعب داخلية</li>
        <li>منطقة للاسترخاء</li>
        <li>جلسة حلاقة وتنظيف</li>
      </ul>
      ${priceBox("classic")}
    `,
    day: `
      <p><strong>حزمة اليوم</strong></p>
      <p>
        خيار عملي لفترة قصيرة خلال اليوم. تشمل تمشية ونشاطات خارجية تساعد على تفريغ الطاقة،
        وهي مناسبة للمشاوير أو ساعات العمل.
      </p>
      <ul>
        <li>المشي مرتين يومياً</li>
        <li>منطقة لعب خارجية</li>
        <li>مسار الرشاقة</li>
        <li>نفق الرمل</li>
      </ul>
      ${priceBox("day")}
    `
  };

  function openModal(key){
    if (!modal || !modalBody) return;
    modalBody.innerHTML = detailsMap[key] || "<p>لا توجد تفاصيل إضافية.</p>";
    modal.classList.add("modal--open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal(){
    if (!modal) return;
    modal.classList.remove("modal--open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-details]");
    if (btn) openModal(btn.getAttribute("data-details"));

    const close = e.target.closest("[data-close]");
    if (close) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
})();