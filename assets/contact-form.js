import { STUDIO_CONFIG } from "./site-config.js";

const MESSAGES = {
  vi: {
    invalidForm: "Vui lòng điền đủ các mục đang báo đỏ ở trên.",
    fallbackOpened:
      "Đã mở ứng dụng gửi email. Để nhận thông báo 24/7 tự động, hãy dán Web3Forms access_key vào assets/site-config.js.",
    sending: "Đang gửi yêu cầu...",
    sentOk:
      "Đã gửi yêu cầu thành công. Tôi sẽ phản hồi qua Zalo hoặc Email trong vòng 2 giờ.",
    sendErr:
      "Không gửi được biểu mẫu lúc này. Vui lòng nhắn trực tiếp qua Zalo hoặc Messenger bên cạnh.",
    demoNotes: {
      cafe: "Tôi muốn làm website theo phong cách mẫu Quán cà phê rang xay.",
      bakery: "Tôi muốn làm Landing Page theo phong cách mẫu Tiệm bánh lò đá.",
      shop: "Tôi muốn làm website bán hàng theo phong cách mẫu Cửa hàng vải sợi."
    }
  },
  en: {
    invalidForm: "Please complete all highlighted fields above.",
    fallbackOpened:
      "Your email app has opened. Add a Web3Forms access_key in assets/site-config.js for instant 24/7 delivery.",
    sending: "Sending request...",
    sentOk:
      "Request sent. I will reply by email or message within 2 hours (ICT).",
    sendErr:
      "Unable to submit the form right now. Please message directly via WhatsApp or Messenger.",
    demoNotes: {
      cafe: "Interested in a site built on the Roastery Cafe template.",
      bakery: "Interested in a landing page built on the Sourdough Bakery template.",
      shop: "Interested in a product storefront built on the Textile & Decor template."
    }
  }
};

function initContacts() {
  const lang = document.documentElement.lang.toLowerCase().startsWith("en")
    ? "en"
    : "vi";
  const t = MESSAGES[lang];

  document.querySelectorAll("[data-contact='zalo']").forEach((el) => {
    el.setAttribute("href", STUDIO_CONFIG.zaloUrl);
  });
  document.querySelectorAll("[data-contact='facebook']").forEach((el) => {
    el.setAttribute("href", STUDIO_CONFIG.facebookUrl);
  });
  document.querySelectorAll("[data-contact='whatsapp']").forEach((el) => {
    el.setAttribute("href", STUDIO_CONFIG.whatsappUrl || STUDIO_CONFIG.zaloUrl);
  });

  const form = document.querySelector("#quote-form");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const demo = params.get("demo");
  const pkg = params.get("pkg");
  const msgField = form.querySelector("#f-msg");
  const pkgField = form.querySelector("#f-package");
  if (demo && t.demoNotes[demo] && msgField && !msgField.value.trim()) {
    msgField.value = t.demoNotes[demo];
  }
  if (pkg && pkgField) {
    const match = [...pkgField.options].find((o) =>
      o.value.toLowerCase().includes(pkg.toLowerCase())
    );
    if (match) pkgField.value = match.value;
  }

  const keyInput = form.querySelector("input[name='access_key']");
  const statusEl = form.querySelector("[data-form-status]");
  const submitBtn = form.querySelector("button[type='submit']");
  const hasRealKey =
    STUDIO_CONFIG.web3formsKey &&
    !STUDIO_CONFIG.web3formsKey.startsWith("REPLACE_");

  if (keyInput && hasRealKey) {
    keyInput.value = STUDIO_CONFIG.web3formsKey;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fields = [...form.querySelectorAll("input, select, textarea")].filter(
      (el) => el.type !== "hidden" && !el.disabled
    );

    let firstInvalid = null;
    for (const field of fields) {
      const errId = field.getAttribute("aria-describedby");
      const errEl = errId ? document.getElementById(errId) : null;
      const valid = field.checkValidity();
      field.setAttribute("aria-invalid", valid ? "false" : "true");
      if (errEl) errEl.hidden = valid;
      if (!valid && !firstInvalid) firstInvalid = field;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      if (statusEl) statusEl.textContent = t.invalidForm;
      return;
    }

    const data = new FormData(form);
    if (!hasRealKey) {
      if (!STUDIO_CONFIG.fallbackEmail) {
        if (statusEl) statusEl.textContent = t.sendErr;
        return;
      }
      const body = [
        `Client: ${data.get("name") || ""}`,
        `Contact: ${data.get("contact") || ""}`,
        `Package: ${data.get("package") || ""}`,
        `Project: ${data.get("message") || ""}`
      ].join("\n");
      const subject = encodeURIComponent(
        `[TrHiuz Web] Project inquiry - ${data.get("name") || "New client"}`
      );
      window.location.href = `mailto:${STUDIO_CONFIG.fallbackEmail}?subject=${subject}&body=${encodeURIComponent(body)}`;
      if (statusEl) statusEl.textContent = t.fallbackOpened;
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (statusEl) statusEl.textContent = t.sending;

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data
      });
      const json = await res.json();
      if (res.ok && json.success) {
        form.reset();
        fields.forEach((f) => f.setAttribute("aria-invalid", "false"));
        if (statusEl) statusEl.textContent = t.sentOk;
      } else {
        throw new Error(json.message || "Submit failed");
      }
    } catch {
      if (statusEl) statusEl.textContent = t.sendErr;
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  form.addEventListener("input", (e) => {
    const field = e.target;
    if (!(field instanceof HTMLElement)) return;
    if (field.getAttribute("aria-invalid") === "true" && field.checkValidity()) {
      field.setAttribute("aria-invalid", "false");
      const errId = field.getAttribute("aria-describedby");
      const errEl = errId ? document.getElementById(errId) : null;
      if (errEl) errEl.hidden = true;
    }
  });
}

document.addEventListener("DOMContentLoaded", initContacts);
