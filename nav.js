/**
 * nav.js — Shared navbar logic
 * يُستخدم في كل الصفحات: index, features, contact, dashboard
 */

(function () {
  "use strict";

  const APP = window.APP || {};

  // ===== إظهار / إخفاء أزرار الـ navbar حسب حالة تسجيل الدخول =====
  function initAuthState() {
    const guestActions = document.getElementById("guestActions");
    const userActions  = document.getElementById("userActions");

    if (!guestActions || !userActions) return;

    if (APP.isLoggedIn) {
      guestActions.style.display = "none";
      userActions.style.display  = "flex";

      // تعبئة اسم المستخدم ودوره
      document.querySelectorAll(".nav-user-name").forEach(el => el.textContent = APP.userName || "");
      document.querySelectorAll(".nav-user-role").forEach(el => el.textContent = APP.roleLabel || "");

      // الحرف الأول في الـ avatar
      const avatar = document.getElementById("navUserAvatar");
      if (avatar && APP.userName) {
        avatar.textContent = APP.userName.charAt(0);
      }

      // إخفاء رابط "ملفات قيد المراجعة" للطلاب (sidebar)
      if (!APP.isAdmin) {
        document.querySelectorAll('[data-dash="pending"]').forEach(el => {
          el.closest("a") ? el.closest("a").style.display = "none" : (el.style.display = "none");
        });
      }
    } else {
      guestActions.style.display = "flex";
      userActions.style.display  = "none";
    }
  }

  // ===== Mobile Menu Toggle =====
  function initMobileMenu() {
    const mobileMenu = document.getElementById("mobileMenu");
    if (!mobileMenu) return;

    ["menuBtn", "menuBtn2"].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", () => {
          mobileMenu.classList.toggle("open");
        });
      }
    });

    // إغلاق عند الضغط خارج القائمة
    document.addEventListener("click", (e) => {
      const nav = document.getElementById("mainNav");
      if (nav && !nav.contains(e.target)) {
        mobileMenu.classList.remove("open");
      }
    });
  }

  // ===== Login Toast للصفحات المحمية =====
  function initLoginToast() {
    const toast = document.getElementById("loginToast");
    if (!toast) return;

    // إذا كانت الصفحة تحتاج login وهو غير مسجل
    if (!APP.isLoggedIn) {
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 4000);
    }
  }

  // ===== تشغيل كل شيء =====
  document.addEventListener("DOMContentLoaded", () => {
    initAuthState();
    initMobileMenu();
    initLoginToast();
  });

})();