(function () {
  "use strict";

  var STORAGE_KEY = "yejian-site-language";
  var translations = window.SITE_TRANSLATIONS || {};
  var pageFile = window.location.pathname.split("/").pop() || "index.html";
  var dictionary = translations[pageFile] || {};
  var originalText = new WeakMap();
  var originalAttrs = new WeakMap();
  var currentLanguage = "zh-CN";

  var headCopy = {
    "index.html": {
      zh: {
        title: "页见｜独立建站人 · 把网站做扎实",
        description:
          "我是页见，一名独立建站人，提供定制官网、落地页与业务功能站。你直接和我沟通，范围先写清、分阶段付款、上线后有人负责。三档参考价 ¥500、¥1,760、¥3,899。",
        author: "页见",
        siteName: "页见｜独立建站",
        ogTitle: "一个人接单，把你的网站做扎实｜页见",
        ogDescription:
          "你好，我是页见，一名独立建站人。你直接和我沟通，从需求、设计到上线都由我负责对接。",
        twitterTitle: "一个人接单，把你的网站做扎实｜页见",
        twitterDescription: "独立建站人页见，本人直接对接。范围先写清，上线后有人负责。"
      },
      en: {
        title: "Yejian | Independent Web Developer",
        description:
          "I’m Yejian, an independent web developer building custom websites and landing pages. Work directly with me. Clear scope, milestone payments and support after launch. Tiers from ¥500, ¥1,760 and ¥3,899.",
        author: "Yejian",
        siteName: "Yejian | Independent Web Developer",
        ogTitle: "One developer. Your website, done right. | Yejian",
        ogDescription:
          "Independent web developer Yejian. You talk directly to the person doing the work, from brief to launch.",
        twitterTitle: "One developer. Your website, done right. | Yejian",
        twitterDescription:
          "Work directly with an independent web developer. Clear scope and support after launch."
      }
    },
    "pricing.html": {
      zh: {
        title: "能做什么与报价｜页见 · 独立建站",
        description:
          "独立建站人页见的参考报价、三档服务范围、功能加项与第三方费用说明。单页落地页 ¥500 档、品牌展示站 ¥1,760 档、业务功能站 ¥3,899 档；复杂功能另行评估。",
        author: "页见",
        siteName: "页见｜独立建站",
        ogTitle: "能做什么与报价｜页见 · 独立建站",
        ogDescription: "先看包含什么、不包含什么，再决定要不要聊。"
      },
      en: {
        title: "What I Do & Pricing | Yejian",
        description:
          "Clear reference pricing from independent web developer Yejian: one-page landing site at ¥500, business website at ¥1,760, and business feature site at ¥3,899. Complex features are quoted separately.",
        author: "Yejian",
        siteName: "Yejian | Independent Web Developer",
        ogTitle: "What I Do & Pricing | Yejian",
        ogDescription: "See what is included, what is not, and how each tier is priced."
      }
    },
    "process.html": {
      zh: {
        title: "怎么合作｜页见 · 独立建站",
        description:
          "了解独立建站人页见从需求梳理、方案确认、设计定稿、开发自测、确认上线到培训交接的完整合作方式，以及付款节点、修改规则和范围变更处理方式。",
        author: "页见",
        siteName: "页见｜独立建站",
        ogTitle: "怎么合作｜页见 · 独立建站",
        ogDescription: "每个阶段都有明确产出和确认动作，每一步都知道进度到哪。"
      },
      en: {
        title: "How It Works | Yejian",
        description:
          "How working with independent web developer Yejian works: discovery, proposal, design, development, QA, launch and handover, including payment milestones, revisions and scope changes.",
        author: "Yejian",
        siteName: "Yejian | Independent Web Developer",
        ogTitle: "How It Works | Yejian",
        ogDescription: "Six clear stages, with a deliverable and a decision at every step."
      }
    },
    "domain-hosting.html": {
      zh: {
        title: "域名、服务器与备案须知｜页见 · 独立建站",
        description:
          "做网站前先弄懂域名、服务器、DNS、HTTPS 和 ICP 备案：账号和费用归谁、不同网站怎么选、什么时候要备案，以及页见在部署上线中负责什么。",
        author: "页见",
        siteName: "页见｜独立建站",
        ogTitle: "域名、服务器与备案须知｜页见 · 独立建站",
        ogDescription: "域名、服务器、DNS、HTTPS 和 ICP 备案，用简单的话一次说清。"
      },
      en: {
        title: "Domain, Hosting & ICP Filing Guide | Yejian",
        description:
          "A plain-English guide to domains, hosting, DNS, HTTPS and ICP filing in China: who owns accounts, who pays, which hosting fits your site, when ICP filing is required, and what Yejian handles at launch.",
        author: "Yejian",
        siteName: "Yejian | Independent Web Developer",
        ogTitle: "Domain, Hosting & ICP Filing Guide | Yejian",
        ogDescription: "Domains, hosting, DNS, HTTPS and ICP filing, explained in plain English."
      }
    },
    "privacy.html": {
      zh: {
        title: "隐私说明｜页见 · 独立建站",
        description:
          "页见独立建站网站的隐私说明：默认不收集、不上传表单信息，说明本地需求单、邮件联系、托管日志与你的权利。",
        author: "页见",
        siteName: "页见｜独立建站",
        ogTitle: "隐私说明｜页见 · 独立建站",
        ogDescription: "默认不收集、不上传表单信息。"
      },
      en: {
        title: "Privacy Notice | Yejian",
        description:
          "Privacy notice for Yejian’s independent web development website: no analytics or tracking by default, no uploaded form data, and clear details on email contact, hosting logs and your rights.",
        author: "Yejian",
        siteName: "Yejian | Independent Web Developer",
        ogTitle: "Privacy Notice | Yejian",
        ogDescription: "No analytics or tracking by default. No uploaded form data."
      }
    },
    "404.html": {
      zh: {
        title: "页面没有找到｜页见 · 独立建站",
        description: "你访问的页面不存在或已经移动。"
      },
      en: {
        title: "Page Not Found | Yejian",
        description: "The page you requested does not exist or has moved."
      }
    }
  };

  function normalize(value) {
    return value.replace(/\s+/g, " ").trim();
  }

  function setMeta(selector, value) {
    if (!value) return;
    var element = document.querySelector(selector);
    if (element) element.setAttribute("content", value);
  }

  function applyHead(language) {
    var copy = headCopy[pageFile];
    if (!copy) return;
    var langKey = language === "en" ? "en" : "zh";
    var data = copy[langKey];
    document.title = data.title;
    setMeta('meta[name="description"]', data.description);
    setMeta('meta[name="author"]', data.author);
    setMeta('meta[property="og:site_name"]', data.siteName);
    setMeta('meta[property="og:title"]', data.ogTitle);
    setMeta('meta[property="og:description"]', data.ogDescription);
    setMeta('meta[name="twitter:title"]', data.twitterTitle);
    setMeta('meta[name="twitter:description"]', data.twitterDescription);
  }

  function translateTextNodes(enableEnglish) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent || parent.closest("script, style, noscript, template, .lang-switch")) continue;

      if (!originalText.has(node)) {
        originalText.set(node, node.nodeValue);
      }
      var original = originalText.get(node);
      var core = normalize(original);
      if (!core) continue;

      var translated = enableEnglish && Object.prototype.hasOwnProperty.call(dictionary, core)
        ? dictionary[core]
        : core;
      var leading = original.match(/^\s*/)[0];
      var trailing = original.match(/\s*$/)[0];
      node.nodeValue = leading + translated + trailing;
    }
  }

  function translateAttributes(enableEnglish) {
    var elements = document.querySelectorAll("[placeholder], [aria-label], [title], img[alt]");
    elements.forEach(function (element) {
      if (element.closest(".lang-switch")) return;
      var stored = originalAttrs.get(element) || {};
      ["placeholder", "aria-label", "title", "alt"].forEach(function (attr) {
        if (!element.hasAttribute(attr)) return;
        if (!Object.prototype.hasOwnProperty.call(stored, attr)) {
          stored[attr] = element.getAttribute(attr);
        }
        var original = stored[attr];
        var core = normalize(original);
        var translated = enableEnglish && Object.prototype.hasOwnProperty.call(dictionary, core)
          ? dictionary[core]
          : core;
        element.setAttribute(attr, translated);
      });
      originalAttrs.set(element, stored);
    });
  }

  function updateToggles() {
    document.querySelectorAll("[data-lang-toggle]").forEach(function (button) {
      var english = currentLanguage === "en";
      button.textContent = english ? "中文" : "EN";
      button.setAttribute("aria-label", english ? "切换到中文" : "Switch to English");
      button.setAttribute("lang", english ? "zh-CN" : "en");
    });
  }

  function savePreference(language) {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch (error) {
      // Storage can be unavailable on file://; the query string still carries the choice.
    }
    try {
      var url = new URL(window.location.href);
      if (language === "en") {
        url.searchParams.set("lang", "en");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.replaceState(null, "", url.href);
    } catch (error) {
      // History replacement is optional on file://.
    }
  }

  function applyLanguage(language, shouldSave) {
    currentLanguage = language === "en" ? "en" : "zh-CN";
    var english = currentLanguage === "en";
    document.documentElement.lang = currentLanguage;
    applyHead(currentLanguage);
    translateTextNodes(english);
    translateAttributes(english);
    updateToggles();
    if (shouldSave) savePreference(currentLanguage);
    document.dispatchEvent(new CustomEvent("site:languagechange", { detail: { lang: currentLanguage } }));
  }

  function toggleLanguage() {
    applyLanguage(currentLanguage === "en" ? "zh-CN" : "en", true);
  }

  function detectInitialLanguage() {
    try {
      var params = new URLSearchParams(window.location.search);
      if (params.get("lang") === "en") return "en";
      if (params.get("lang") === "zh") return "zh-CN";
      if (window.localStorage.getItem(STORAGE_KEY) === "en") return "en";
    } catch (error) {
      // Ignore storage failures.
    }
    return "zh-CN";
  }

  document.querySelectorAll("[data-lang-toggle]").forEach(function (button) {
    button.addEventListener("click", toggleLanguage);
  });

  document.addEventListener("click", function (event) {
    if (currentLanguage !== "en") return;
    var link = event.target.closest ? event.target.closest("a[href]") : null;
    if (!link) return;
    var href = link.getAttribute("href");
    if (
      !href ||
      href.charAt(0) === "#" ||
      /^(mailto:|tel:|https?:|\/\/)/i.test(href)
    ) {
      return;
    }
    try {
      var url = new URL(href, window.location.href);
      if (url.protocol === "file:" || url.origin === window.location.origin) {
        event.preventDefault();
        url.searchParams.set("lang", "en");
        window.location.href = url.href;
      }
    } catch (error) {
      // Fall back to the normal link.
    }
  });

  window.SITE_LANGUAGE = {
    getCurrent: function () {
      return currentLanguage;
    },
    set: function (language) {
      applyLanguage(language, true);
    },
    toggle: toggleLanguage
  };

  applyLanguage(detectInitialLanguage(), false);
})();
