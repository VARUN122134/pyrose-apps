/* ==========================================================================
   Pyrose Apps — site settings
   Edit this block to rename the brand, switch on the Google Play button,
   or add future apps. No build step is needed.
   ========================================================================== */

const SITE = {
  // Brand name. "Pyrose" is shown in bold, "Apps" in a softer tone.
  brandFirst: "Pyrose",
  brandSecond: "Apps",

  // OmniFile download button.
  // Leave as "" to show "Google Play · coming soon" (button off).
  // Paste the real Google Play link to switch the button on.
  playStoreUrl: "",

  // OmniFile APK download button.
  // Paste the URL of the latest APK release asset here (see README).
  // Leave as "" to hide the Download APK button.
  apkUrl: "https://github.com/VARUN122134/pyrose-apps/releases/download/v1.0.1-omnifile/OmniFile-v1.0.1.apk",
};

/* Future apps. Add one object per app to show a card in the "More apps"
   section. Copy the shape below and change the text.

   Example:
   {
     name: "App name",
     tag: "In the works",          // small label on the card
     text: "One short sentence about the app.",
     link: "",                     // optional URL; the card stays static when empty
   },
*/
const FUTURE_APPS = [
  {
    name: "Next app",
    tag: "To be announced",
    text: "The next Pyrose Apps project will be listed here when it is ready.",
    link: "",
  },
];

/* ==========================================================================
   Site logic. You normally do not need to edit below this line.
   ========================================================================== */

(function () {
  "use strict";

  var fullBrand = (SITE.brandFirst + " " + SITE.brandSecond).trim();
  var fullBrandLower = fullBrand.charAt(0).toLowerCase() + fullBrand.slice(1);

  // Brand name
  document.querySelectorAll("[data-brand]").forEach(function (el) {
    el.textContent = fullBrand;
  });
  document.querySelectorAll("[data-brand-first]").forEach(function (el) {
    el.textContent = SITE.brandFirst;
  });
  document.querySelectorAll("[data-brand-second]").forEach(function (el) {
    el.textContent = SITE.brandSecond;
  });
  document.title = fullBrand + " \u2014 OmniFile: one app for every file";
  document.querySelectorAll('meta[property="og:title"]').forEach(function (el) {
    el.setAttribute("content", fullBrand + " \u2014 OmniFile");
  });
  document.querySelectorAll('meta[property="og:description"]').forEach(function (el) {
    el.setAttribute("content", "ONE APP. EVERY FILE. EVERY TOOL. An Android app from " + fullBrand + " by Varun C.");
  });
  document.querySelectorAll('meta[name="description"]').forEach(function (el) {
    el.setAttribute("content", fullBrand + " by Varun C. Meet OmniFile: an Android app that converts, reads, edits and manages your files. No ads, no forced subscriptions, no daily limits, no mandatory sign-up. Offline-first.");
  });

  // Google Play button: off while playStoreUrl is empty, live when it is set.
  var playUrl = (SITE.playStoreUrl || "").trim();
  document.querySelectorAll("[data-play-link]").forEach(function (el) {
    if (playUrl) {
      el.setAttribute("href", playUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
      el.removeAttribute("aria-disabled");
      el.classList.add("is-live");
      var label = el.querySelector("[data-play-label]");
      if (label) label.textContent = "Get OmniFile on Google Play";
      document.querySelectorAll("[data-play-note]").forEach(function (note) {
        note.hidden = true;
      });
    } else {
      el.addEventListener("click", function (event) {
        event.preventDefault();
      });
    }
  });

  // APK download button: hidden while apkUrl is empty, live when it is set.
  var apkUrl = (SITE.apkUrl || "").trim();
  document.querySelectorAll("[data-apk-link]").forEach(function (el) {
    if (apkUrl) {
      el.setAttribute("href", apkUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else {
      el.hidden = true;
    }
  });
  document.querySelectorAll("[data-apk-note]").forEach(function (note) {
    note.hidden = !apkUrl;
  });

  // Future apps list
  var grid = document.getElementById("future-apps");
  if (grid && FUTURE_APPS.length) {
    var html = FUTURE_APPS.map(function (app) {
      var name = escapeHtml(app.name || "Untitled app");
      var tag = escapeHtml(app.tag || "Coming soon");
      var text = escapeHtml(app.text || "");
      var link = (app.link || "").trim();
      var inner =
        '<span class="future-tag">' + tag + "</span>" +
        '<h3>' + name + (link ? ' <svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"/></svg>' : "") + "</h3>" +
        "<p>" + text + "</p>";
      if (link) {
        return '<a class="future-card" href="' + escapeAttr(link) + '" target="_blank" rel="noopener">' + inner + "</a>";
      }
      return '<article class="future-card is-placeholder">' + inner + "</article>";
    }).join("");
    grid.insertAdjacentHTML("afterbegin", html);
  }

  // Header shadow on scroll
  var header = document.getElementById("site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/`/g, "&#96;");
  }
})();
