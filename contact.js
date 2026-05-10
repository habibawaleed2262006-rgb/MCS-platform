/**
 * contact.js — Contact form logic
 * خاص بصفحة contact.html فقط
 */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const form  = document.getElementById("contactForm");
    const toast = document.getElementById("cToast");

    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name  = document.getElementById("cName")?.value.trim();
      const code  = document.getElementById("cCode")?.value.trim();
      const email = document.getElementById("cEmail")?.value.trim();
      const msg   = document.getElementById("cMsg")?.value.trim();

      if (!name || !email || !msg) {
        showToast("يرجى ملء جميع الحقول المطلوبة", "error");
        return;
      }

      // إرسال للـ backend
      try {
        const formData = new FormData();
        formData.append("name",  name);
        formData.append("code",  code);
        formData.append("email", email);
        formData.append("msg",   msg);

        const res  = await fetch("api/contact.php", { method: "POST", body: formData });
        const data = await res.json();

        if (data.success) {
          showToast("تم إرسال رسالتك بنجاح ✓", "success");
          form.reset();
        } else {
          showToast(data.message || "حدث خطأ، حاول مرة أخرى", "error");
        }
      } catch {
        showToast("تعذر الاتصال بالسيرفر", "error");
      }
    });

    function showToast(text, type) {
      if (!toast) return;
      toast.textContent = text;
      toast.className   = "c-toast show " + (type || "");
      setTimeout(() => toast.classList.remove("show"), 4000);
    }
  });

})();