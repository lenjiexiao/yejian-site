(function () {
  "use strict";

  var config = Object.assign(
    {
      brand: "页见",
      suffix: "独立建站",
      brandEn: "Yejian",
      suffixEn: "Independent Web Developer",
      email: "3120654131@qq.com",
      wechat: "wwy58878581",
      siteUrl: "https://lenjiexiao.github.io/yejian-site",
      responseNote: "看到后会在 1 个工作日内回复",
      responseNoteEn: "I usually reply within one business day",
      warrantyDays: 14
    },
    window.SITE_CONFIG || {}
  );

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initConfig() {
    var isEnglish = document.documentElement.lang === "en";
    var brandName = isEnglish ? config.brandEn : config.brand;
    var brandSuffix = isEnglish ? config.suffixEn : config.suffix;
    var responseNote = isEnglish ? config.responseNoteEn : config.responseNote;

    document.querySelectorAll("[data-site-brand], .brand-text strong").forEach(function (el) {
      el.textContent = brandName;
    });

    document.querySelectorAll("[data-site-suffix], .brand-text small").forEach(function (el) {
      el.textContent = brandSuffix;
    });

    document.querySelectorAll("[data-site-email-link]").forEach(function (el) {
      if (el.tagName === "A") {
        el.setAttribute("href", "mailto:" + config.email);
      }
    });

    document.querySelectorAll("[data-site-email]").forEach(function (el) {
      el.textContent = config.email;
    });

    document.querySelectorAll("[data-site-wechat]").forEach(function (el) {
      el.textContent = config.wechat;
    });

    document.querySelectorAll("[data-site-response]").forEach(function (el) {
      el.textContent = responseNote;
    });

    document.querySelectorAll("[data-site-warranty]").forEach(function (el) {
      el.textContent = String(config.warrantyDays);
    });

    document.querySelectorAll("[data-site-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function initHeader() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".primary-nav");

    if (header) {
      var updateHeader = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      };
      updateHeader();
      window.addEventListener("scroll", updateHeader, { passive: true });
    }

    if (toggle && nav) {
      var closeMenu = function () {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "打开导航菜单");
      };

      toggle.addEventListener("click", function () {
        var isOpen = toggle.getAttribute("aria-expanded") === "true";
        document.body.classList.toggle("nav-open", !isOpen);
        toggle.setAttribute("aria-expanded", String(!isOpen));
        toggle.setAttribute("aria-label", isOpen ? "打开导航菜单" : "关闭导航菜单");
      });

      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && document.body.classList.contains("nav-open")) {
          closeMenu();
          toggle.focus();
        }
      });

      document.addEventListener("click", function (event) {
        if (
          document.body.classList.contains("nav-open") &&
          header &&
          !header.contains(event.target)
        ) {
          closeMenu();
        }
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth > 920) {
          closeMenu();
        }
      });
    }

    var currentFile = window.location.pathname.split("/").pop() || "index.html";
    nav &&
      nav.querySelectorAll('a[href]').forEach(function (link) {
        var rawHref = link.getAttribute("href");
        var href = rawHref.split("#")[0].split("?")[0];
        if (href === currentFile && rawHref.indexOf("#") === -1) {
          link.setAttribute("aria-current", "page");
        }
      });
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) {
      return;
    }

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -7% 0px" }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  function initFaq() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".faq-item"));
    if (!items.length) {
      return;
    }

    items.forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) {
          return;
        }
        items.forEach(function (other) {
          if (other !== item) {
            other.open = false;
          }
        });
      });
    });
  }

  function initPricingShortcuts() {
    var params = new URLSearchParams(window.location.search);

    function applyBriefPrefill(typeValue, budgetValue) {
      var type = document.getElementById("brief-type");
      var budget = document.getElementById("brief-budget");

      if (type && typeValue) {
        type.value = typeValue;
        type.dispatchEvent(new Event("change", { bubbles: true }));
      }

      if (budget && budgetValue) {
        budget.value = budgetValue;
        budget.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }

    applyBriefPrefill(params.get("type"), params.get("budget"));

    document.querySelectorAll("[data-fill-type]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        applyBriefPrefill(
          trigger.getAttribute("data-fill-type"),
          trigger.getAttribute("data-fill-budget")
        );
      });
    });
  }

  function buildEstimate(type) {
    var english = document.documentElement.lang === "en";
    var estimates = english
      ? {
          landing: "Initial reference: ¥500 tier",
          brand: "Initial reference: ¥1,760 tier",
          booking: "Initial reference: ¥3,899 tier",
          commerce: "Custom e-commerce, payments or membership need a separate quote",
          redesign: "Initial reference: from ¥500 tier, subject to scope",
          other: "Initial reference: to be discussed"
        }
      : {
          landing: "初步参考：¥500 档",
          brand: "初步参考：¥1,760 档",
          booking: "初步参考：¥3,899 档",
          commerce: "复杂商城、支付或会员需单独评估",
          redesign: "初步参考：¥500 档起，按范围评估",
          other: "初步参考：沟通后评估"
        };
    return estimates[type] || (english ? "Initial reference: to be discussed" : "初步参考：沟通后评估");
  }

  function getLabel(select) {
    if (!select) {
      return "";
    }
    var option = select.options[select.selectedIndex];
    return option ? option.textContent.trim() : "";
  }

  function initBriefForm() {
    var form = document.getElementById("project-form");
    if (!form) {
      return;
    }

    var result = document.getElementById("brief-result");
    var output = document.getElementById("brief-output");
    var resultEstimate = document.getElementById("result-estimate");
    var emailButton = document.getElementById("send-brief-email");
    var copyButton = document.getElementById("copy-brief");
    var copyStatus = document.getElementById("copy-status");
    var resultNote = document.getElementById("brief-result-note");
    var latestText = "";
    var isEnglish = function () {
      return document.documentElement.lang === "en";
    };

    var fields = {
      name: document.getElementById("brief-name"),
      contact: document.getElementById("brief-contact"),
      type: document.getElementById("brief-type"),
      budget: document.getElementById("brief-budget"),
      timeline: document.getElementById("brief-timeline"),
      message: document.getElementById("brief-message"),
      consent: document.getElementById("brief-consent")
    };

    function setError(field, message) {
      if (!field) {
        return;
      }
      var error = document.getElementById(field.id + "-error");
      var isSelect = field.tagName === "SELECT";

      if (message) {
        field.setAttribute("aria-invalid", "true");
        if (error) {
          error.textContent = message;
          error.hidden = false;
        }
      } else {
        field.removeAttribute("aria-invalid");
        if (error) {
          error.textContent = "";
          error.hidden = true;
        }
      }

      if (!isSelect && field.type !== "checkbox") {
        field.setCustomValidity(message || "");
      }
    }

    function validateField(name) {
      var field = fields[name];
      var value = field && field.type === "checkbox" ? field.checked : (field ? field.value.trim() : "");
      var message = "";

      if (name === "name" && (!value || value.length < 2)) {
        message = isEnglish() ? "Please enter at least 2 characters." : "请填写至少 2 个字符的称呼。";
      } else if (name === "contact" && (!value || value.length < 5)) {
        message = isEnglish() ? "Please enter an email, WeChat ID or phone number I can use." : "请填写能联系到你的邮箱、微信或手机号。";
      } else if (name === "type" && !value) {
        message = isEnglish() ? "Please choose the closest project type." : "请选择一个最接近的网站类型。";
      } else if (name === "budget" && !value) {
        message = isEnglish() ? "Please choose a budget range so I can give practical advice." : "请选择一个预算范围，方便给出更实际的建议。";
      } else if (name === "message" && (!value || value.length < 10)) {
        message = isEnglish() ? "Please describe your business or goal in at least 10 characters." : "请至少用 10 个字描述你的业务或目标。";
      } else if (name === "consent" && !value) {
        message = isEnglish() ? "Please confirm that I may contact you using the details above." : "请先确认同意通过你留下的方式联系你。";
      }

      setError(field, message);
      return !message;
    }

    Object.keys(fields).forEach(function (name) {
      var field = fields[name];
      if (!field) {
        return;
      }
      var eventName = field.tagName === "SELECT" || field.type === "checkbox" ? "change" : "input";
      field.addEventListener(eventName, function () {
        if (field.getAttribute("aria-invalid") === "true") {
          validateField(name);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var firstInvalid = null;
      Object.keys(fields).forEach(function (name) {
        var valid = validateField(name);
        if (!valid && !firstInvalid) {
          firstInvalid = fields[name];
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        result.hidden = true;
        return;
      }

      var typeLabel = getLabel(fields.type);
      var budgetLabel = getLabel(fields.budget);
      var timelineLabel = fields.timeline.value
        ? getLabel(fields.timeline)
        : (isEnglish() ? "Not decided yet" : "尚未确定");
      var estimate = buildEstimate(fields.type.value);
      var messageLines = isEnglish()
        ? [
            "[Website Project Brief]",
            "Name: " + fields.name.value.trim(),
            "Contact: " + fields.contact.value.trim(),
            "Project type: " + typeLabel,
            "Budget: " + budgetLabel,
            "Preferred launch: " + timelineLabel,
            "Project notes: " + fields.message.value.trim(),
            "",
            "Note: " + estimate + " (an initial reference based on the selected type, not a final quote)"
          ]
        : [
            "【网站项目咨询】",
            "称呼：" + fields.name.value.trim(),
            "联系方式：" + fields.contact.value.trim(),
            "网站类型：" + typeLabel,
            "预算范围：" + budgetLabel,
            "期望上线：" + timelineLabel,
            "需求说明：" + fields.message.value.trim(),
            "",
            "备注：" + estimate + "（仅为基于所选类型的初步参考，不是最终报价）"
          ];

      latestText = messageLines.join("\n");
      output.textContent = latestText;
      resultEstimate.textContent = estimate;
      resultNote.textContent = isEnglish()
        ? "Your details stay in this browser and have not been sent."
        : "资料只在当前浏览器中整理，尚未发送。";
      emailButton.href =
        "mailto:" +
        config.email +
        "?subject=" +
        encodeURIComponent(
          (isEnglish() ? "Website Project Enquiry | " : "网站项目咨询｜") +
            fields.name.value.trim() +
            (isEnglish() ? " | " : "｜") +
            typeLabel
        ) +
        "&body=" +
        encodeURIComponent(latestText);
      copyStatus.textContent = "";
      result.hidden = false;

      window.setTimeout(function () {
        result.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
      }, 40);
    });

    copyButton.addEventListener("click", function () {
      if (!latestText) {
        return;
      }

      var finish = function (ok) {
        if (ok) {
          copyStatus.textContent = isEnglish()
            ? "Copied. Paste it into an email or WeChat message to send it."
            : "已复制。打开邮件或微信，粘贴后发送即可。";
        } else {
          selectResultText();
          copyStatus.textContent = isEnglish()
            ? "Automatic copying is blocked here, so I selected the full text for you. Press Ctrl+C (Command+C on Mac) to copy."
            : "浏览器未允许自动复制，已为你选中全部文字。请按 Ctrl+C（Mac 用 Command+C）复制。";
        }
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(latestText)
          .then(function () {
            finish(true);
          })
          .catch(function () {
            finish(legacyCopy(latestText));
          });
      } else {
        finish(legacyCopy(latestText));
      }
    });

    function legacyCopy(text) {
      var helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.top = "-9999px";
      helper.style.left = "-9999px";
      document.body.appendChild(helper);
      helper.select();
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (error) {
        ok = false;
      }
      document.body.removeChild(helper);
      return ok;
    }

    function selectResultText() {
      var selection = window.getSelection();
      if (!selection) {
        return;
      }
      var range = document.createRange();
      range.selectNodeContents(output);
      selection.removeAllRanges();
      selection.addRange(range);
      output.focus({ preventScroll: true });
    }

    document.addEventListener("site:languagechange", function () {
      Object.keys(fields).forEach(function (name) {
        setError(fields[name], "");
      });
      latestText = "";
      copyStatus.textContent = "";
      result.hidden = true;
      output.textContent = "";
    });
  }

  initConfig();
  initHeader();
  initReveal();
  initFaq();
  initPricingShortcuts();
  initBriefForm();
})();
