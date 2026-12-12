/* =====================================================
   PANEL MONTAGE — STEEL SUPPLY ENGINE 1.0
   Общий JavaScript торгового направления
   RU / KK / EN / ZH-CN
   ===================================================== */

(function () {

  "use strict";

  /* =====================================================
     01. CONFIGURATION
     ===================================================== */

  const CONFIG = Object.freeze({

    brand: "PANEL MONTAGE",

    baseUrl:
      "https://panelmontage-site.github.io/panelmontage-site/",

    whatsapp: "77056512203",

    email: "montaj.panel.kz@gmail.com",

    instagram:
      "https://www.instagram.com/panelmontage.kz/",

    priceFile: "steel-prices.json",

    steelDensity: 7850,

    aluminumDensity: 2700

  });


  /* =====================================================
     02. LANGUAGE ENGINE
     ===================================================== */

  const languageCode = (
    document.documentElement.lang || "ru"
  ).toLowerCase();

  const LANG =
    languageCode.startsWith("kk") ||
    languageCode.startsWith("kz") ? "kk" :
    languageCode.startsWith("en") ? "en" :
    languageCode.startsWith("zh") ? "zh" :
    "ru";


  const TEXT = {

    ru: {

      request: "Запрос оптового коммерческого предложения",
      company: "Предприятие",
      contact: "Контактное лицо",
      phone: "Телефон",
      email: "Электронная почта",
      product: "Продукция",
      grade: "Марка металла",
      thickness: "Толщина",
      thicknessType: "Тип толщины",
      width: "Ширина",
      coating: "Защитное металлическое покрытие",
      polymer: "Полимерное покрытие",
      front: "Лицевое покрытие",
      back: "Обратное покрытие",
      color: "Цвет RAL",
      quantity: "Объём заказа",
      city: "Город доставки",
      comments: "Дополнительные требования",
      notSpecified: "Не указано",
      priceOnRequest: "Цена по запросу",
      invalid: "Проверьте введённые данные.",
      copied: "Спецификация скопирована.",
      copyError: "Не удалось скопировать автоматически.",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
      mm: "мм",
      micron: "мкм",
      coatingUnit: "г/м²",
      ton: "т",
      kg: "кг",
      meter: "м",
      area: "м²",
      kgArea: "кг/м²"

    },

    kk: {

      request: "Көтерме коммерциялық ұсынысқа сұраныс",
      company: "Кәсіпорын",
      contact: "Байланыс тұлғасы",
      phone: "Телефон",
      email: "Электрондық пошта",
      product: "Өнім",
      grade: "Металл маркасы",
      thickness: "Қалыңдығы",
      thicknessType: "Қалыңдық түрі",
      width: "Ені",
      coating: "Қорғаныш металл жабыны",
      polymer: "Полимерлік жабын",
      front: "Алдыңғы жабын",
      back: "Артқы жабын",
      color: "RAL түсі",
      quantity: "Тапсырыс көлемі",
      city: "Жеткізу қаласы",
      comments: "Қосымша талаптар",
      notSpecified: "Көрсетілмеген",
      priceOnRequest: "Бағасы сұраныс бойынша",
      invalid: "Енгізілген деректерді тексеріңіз.",
      copied: "Техникалық сипаттама көшірілді.",
      copyError: "Автоматты түрде көшіру мүмкін болмады.",
      openMenu: "Мәзірді ашу",
      closeMenu: "Мәзірді жабу",
      mm: "мм",
      micron: "мкм",
      coatingUnit: "г/м²",
      ton: "т",
      kg: "кг",
      meter: "м",
      area: "м²",
      kgArea: "кг/м²"

    },

    en: {

      request: "Wholesale quotation request",
      company: "Company",
      contact: "Contact person",
      phone: "Phone",
      email: "Email",
      product: "Product",
      grade: "Metal grade",
      thickness: "Thickness",
      thicknessType: "Thickness type",
      width: "Width",
      coating: "Protective metallic coating",
      polymer: "Polymer coating",
      front: "Top coating",
      back: "Back coating",
      color: "RAL colour",
      quantity: "Order quantity",
      city: "Delivery city",
      comments: "Additional requirements",
      notSpecified: "Not specified",
      priceOnRequest: "Price on request",
      invalid: "Please check the entered information.",
      copied: "Specification copied.",
      copyError: "Automatic copying failed.",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      mm: "mm",
      micron: "μm",
      coatingUnit: "g/m²",
      ton: "t",
      kg: "kg",
      meter: "m",
      area: "m²",
      kgArea: "kg/m²"

    },

    zh: {

      request: "批发报价申请",
      company: "企业名称",
      contact: "联系人",
      phone: "联系电话",
      email: "电子邮箱",
      product: "产品类型",
      grade: "金属牌号",
      thickness: "厚度",
      thicknessType: "厚度类型",
      width: "宽度",
      coating: "金属保护镀层",
      polymer: "涂层类型",
      front: "正面涂层",
      back: "背面涂层",
      color: "RAL颜色",
      quantity: "采购数量",
      city: "交货城市",
      comments: "其他技术要求",
      notSpecified: "未注明",
      priceOnRequest: "价格请询价",
      invalid: "请检查输入的信息。",
      copied: "技术规格已复制。",
      copyError: "无法自动复制。",
      openMenu: "打开菜单",
      closeMenu: "关闭菜单",
      mm: "毫米",
      micron: "微米",
      coatingUnit: "克/平方米",
      ton: "吨",
      kg: "千克",
      meter: "米",
      area: "平方米",
      kgArea: "千克/平方米"

    }

  };


  const T = TEXT[LANG];

  const LOCALE = {

    ru: "ru-RU",
    kk: "kk-KZ",
    en: "en-GB",
    zh: "zh-CN"

  }[LANG];


  /* =====================================================
     03. COMMON FUNCTIONS
     ===================================================== */

  function number(value) {

    const result = Number(
      String(value ?? "")
        .trim()
        .replace(/\s/g, "")
        .replace(",", ".")
    );

    return Number.isFinite(result) ? result : 0;

  }


  function format(value, digits = 2) {

    if (!Number.isFinite(value)) {
      return "—";
    }

    return new Intl.NumberFormat(LOCALE, {

      maximumFractionDigits: digits

    }).format(value);

  }


  function getValue(form, name) {

    const field = form.elements.namedItem(name);

    return field ? String(field.value).trim() : "";

  }


  function setOutput(root, name, value) {

    const element = root.querySelector(
      '[data-result="' + name + '"]'
    );

    if (element) {
      element.textContent = value;
    }

  }


  function analytics(eventName, parameters = {}) {

    if (typeof window.gtag === "function") {

      window.gtag("event", eventName, {

        language: LANG,

        ...parameters

      });

    }

  }


  /* =====================================================
     04. MOBILE NAVIGATION
     ===================================================== */

  function initNavigation() {

    const toggle =
      document.querySelector(".menu-toggle");

    const nav =
      document.querySelector(".main-nav");

    if (!toggle || !nav) return;


    function setMenu(open) {

      nav.classList.toggle("open", open);

      toggle.setAttribute(
        "aria-expanded",
        String(open)
      );

      toggle.setAttribute(
        "aria-label",
        open ? T.closeMenu : T.openMenu
      );

    }


    toggle.addEventListener("click", function () {

      setMenu(!nav.classList.contains("open"));

    });


    nav.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {

        setMenu(false);

      });

    });


    document.addEventListener("keydown", function (event) {

      if (event.key === "Escape") {

        setMenu(false);

        document.querySelectorAll(".nav-group")
          .forEach(function (group) {

            group.classList.remove("open");

            const trigger =
              group.querySelector(".nav-trigger");

            if (trigger) {

              trigger.setAttribute(
                "aria-expanded", "false"
              );

            }

          });

      }

    });


    document.addEventListener("click", function (event) {

      if (
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {

        setMenu(false);

      }

    });


    window.addEventListener("resize", function () {

      if (window.innerWidth > 1050) {

        setMenu(false);

      }

    });

  }


  /* =====================================================
     05. DROPDOWN NAVIGATION
     ===================================================== */

  function initDropdowns() {

    const groups =
      document.querySelectorAll(".nav-group");


    groups.forEach(function (group) {

      const trigger =
        group.querySelector(".nav-trigger");

      if (!trigger) return;


      trigger.addEventListener("click", function (event) {

        event.preventDefault();

        const open =
          !group.classList.contains("open");


        groups.forEach(function (other) {

          other.classList.remove("open");

          const otherTrigger =
            other.querySelector(".nav-trigger");

          if (otherTrigger) {

            otherTrigger.setAttribute(
              "aria-expanded", "false"
            );

          }

        });


        group.classList.toggle("open", open);

        trigger.setAttribute(
          "aria-expanded",
          String(open)
        );

      });

    });


    document.addEventListener("click", function (event) {

      groups.forEach(function (group) {

        if (!group.contains(event.target)) {

          group.classList.remove("open");

          const trigger =
            group.querySelector(".nav-trigger");

          if (trigger) {

            trigger.setAttribute(
              "aria-expanded", "false"
            );

          }

        }

      });

    });

  }
 
  /* =====================================================
     06. AUTOMATIC PHOTO LOADING — FIX 2.0
     RU / KK / EN / ZH-CN
     ===================================================== */

  function initPhotos() {

    const images = document.querySelectorAll(
      ".photo-slot img[data-src], .photo-slot img[src]"
    );

    images.forEach(function (img) {

      const container = img.closest(".photo-slot");

      const placeholder = container
        ? container.querySelector(".photo-placeholder")
        : null;

      const source =
        img.getAttribute("data-src") ||
        img.getAttribute("src");

      if (!source) return;

      const filename = source
        .split(/[?#]/)[0]
        .split("/")
        .pop();

      if (!filename) return;

      const imageUrl =
        CONFIG.baseUrl +
        "steel-images/" +
        encodeURIComponent(filename);

      function showImage() {

        img.hidden = false;
        img.style.display = "block";

        if (placeholder) {
          placeholder.hidden = true;
          placeholder.style.display = "none";
        }

        if (container) {
          container.classList.add("has-image");
        }

      }

      function showPlaceholder() {

        img.hidden = true;
        img.style.display = "none";

        if (placeholder) {
          placeholder.hidden = false;
          placeholder.style.display = "";
        }

        if (container) {
          container.classList.remove("has-image");
        }

        console.warn(
          "PANEL MONTAGE: image unavailable:",
          imageUrl
        );

      }

      img.loading = "eager";
      img.decoding = "async";

      img.addEventListener("load", showImage);
      img.addEventListener("error", showPlaceholder);

      img.src = imageUrl;

      if (img.complete && img.naturalWidth > 0) {
        showImage();
      }

    });

  }

  /* =====================================================
     07. PRODUCT CONFIGURATION
     ===================================================== */

  const PRODUCTS = Object.freeze({

    PPGI: {

      material: "steel",
      metallicCoating: true,
      polymerCoating: true

    },

    PPGL: {

      material: "steel",
      metallicCoating: true,
      polymerCoating: true

    },

    GI: {

      material: "steel",
      metallicCoating: true,
      polymerCoating: false

    },

    GL: {

      material: "steel",
      metallicCoating: true,
      polymerCoating: false

    },

    ALUMINUM: {

      material: "aluminum",
      metallicCoating: false,
      polymerCoating: false

    },

    COLOR_ALUMINUM: {

      material: "aluminum",
      metallicCoating: false,
      polymerCoating: true

    }

  });


  function getProduct(form) {

    return PRODUCTS[getValue(form, "product")] || {

      material: "steel",
      metallicCoating: false,
      polymerCoating: false

    };

  }


  function setFieldVisibility(element, visible) {

    element.hidden = !visible;

    element.querySelectorAll(
      "input, select, textarea"
    ).forEach(function (field) {

      field.disabled = !visible;

    });

  }


  function updateProductFields(form) {

    const product = getProduct(form);


    form.querySelectorAll("[data-metallic-field]")
      .forEach(function (element) {

        setFieldVisibility(
          element,
          product.metallicCoating
        );

      });


    form.querySelectorAll("[data-polymer-field]")
      .forEach(function (element) {

        setFieldVisibility(
          element,
          product.polymerCoating
        );

      });

  }


  /* =====================================================
     08. COMMERCIAL REQUEST ENGINE
     ===================================================== */

  function buildRequest(form) {

    const product = getProduct(form);

    const productField =
      form.elements.namedItem("product");

    const productName =
      productField && productField.selectedOptions
        ? productField.selectedOptions[0]?.textContent
        : getValue(form, "product");


    const lines = [

      CONFIG.brand,

      T.request,

      "------------------------------"

    ];


    function add(label, value, unit = "") {

      if (value !== "") {

        lines.push(

          label + ": " + value +
          (unit ? " " + unit : "")

        );

      }

    }


    add(
      T.company,
      getValue(form, "company") || T.notSpecified
    );

    add(T.contact, getValue(form, "contact"));

    add(T.phone, getValue(form, "phone"));

    add(T.email, getValue(form, "email"));


    lines.push("------------------------------");


    add(T.product, productName || "");

    add(T.grade, getValue(form, "grade"));

    add(
      T.thickness,
      getValue(form, "thickness"),
      T.mm
    );

    add(
      T.thicknessType,
      getValue(form, "thicknessType")
    );

    add(
      T.width,
      getValue(form, "width"),
      T.mm
    );


    if (product.metallicCoating) {

      add(
        T.coating,
        getValue(form, "coating"),
        T.coatingUnit
      );

    }


    if (product.polymerCoating) {

      add(
        T.polymer,
        getValue(form, "polymer")
      );

      add(
        T.front,
        getValue(form, "front"),
        T.micron
      );

      add(
        T.back,
        getValue(form, "back"),
        T.micron
      );

      add(
        T.color,
        getValue(form, "ral")
      );

    }


    add(
      T.quantity,
      getValue(form, "quantity"),
      T.ton
    );

    add(T.city, getValue(form, "city"));

    add(T.comments, getValue(form, "comments"));


    lines.push("------------------------------");

    lines.push(CONFIG.baseUrl);


    return lines.join("\n");

  }


  function validateRequest(form) {

    if (!form.reportValidity()) {
      return false;
    }

    const product = getValue(form, "product");

    const thickness =
      number(getValue(form, "thickness"));

    const width =
      number(getValue(form, "width"));

    const quantity =
      number(getValue(form, "quantity"));

    const city =
      getValue(form, "city");


    if (
      !PRODUCTS[product] ||
      thickness <= 0 ||
      width <= 0 ||
      quantity <= 0 ||
      !city
    ) {

      alert(T.invalid);

      return false;

    }

    return true;

  }


  function initRequestForms() {

    document.querySelectorAll("[data-steel-rfq]")
      .forEach(function (form) {

        const productField =
          form.elements.namedItem("product");


        if (productField) {

          productField.addEventListener(
            "change",
            function () {

              updateProductFields(form);

            }
          );

        }


        updateProductFields(form);


        form.addEventListener("submit", function (event) {

          event.preventDefault();

          if (!validateRequest(form)) return;


          const message = buildRequest(form);

          const url =
            "https://wa.me/" +
            CONFIG.whatsapp +
            "?text=" +
            encodeURIComponent(message);


          analytics("steel_rfq_whatsapp", {

            product: getValue(form, "product")

          });


          window.location.href = url;

        });


        const copyButton =
          form.querySelector("[data-copy-request]");


        if (copyButton) {

          copyButton.addEventListener(
            "click",
            async function () {

              if (!validateRequest(form)) return;


              try {

                await navigator.clipboard.writeText(
                  buildRequest(form)
                );

                alert(T.copied);

                analytics("steel_rfq_copy");

              } catch (error) {

                alert(T.copyError);

              }

            }
          );

        }

      });

  }


  /* =====================================================
     09. PRODUCT CARD → REQUEST FORM
     ===================================================== */

  function initProductSelection() {

    document.querySelectorAll("[data-select-product]")
      .forEach(function (button) {

        button.addEventListener("click", function (event) {

          const product =
            button.dataset.selectProduct;

          const form =
            document.querySelector("[data-steel-rfq]");


          if (!form || !PRODUCTS[product]) return;

          event.preventDefault();


          const field =
            form.elements.namedItem("product");


          if (field) {

            field.value = product;

            updateProductFields(form);

          }


          form.scrollIntoView({

            behavior: "smooth",
            block: "start"

          });


          analytics("steel_product_select", {

            product: product

          });

        });

      });

  }


  /* =====================================================
     10. METAL CALCULATOR

     Steel density: 7850 kg/m³
     Aluminum reference density: 2700 kg/m³

     Thickness must be base metal thickness (BMT).
     Coating mass is excluded.
     ===================================================== */

  function calculateMetal(form) {

    const material =
      getValue(form, "material");

    const thickness =
      number(getValue(form, "thickness"));

    const width =
      number(getValue(form, "width"));

    const weight =
      number(getValue(form, "weight"));

    const length =
      number(getValue(form, "length"));

    const price =
      number(getValue(form, "price"));


    const density =
      material === "aluminum"
        ? CONFIG.aluminumDensity
        : CONFIG.steelDensity;


    const resultNames = [

      "density",
      "kg-per-square-meter",
      "kg-per-meter",
      "area",
      "length",
      "weight",
      "total-price"

    ];


    if (thickness <= 0 || width <= 0) {

      resultNames.forEach(function (name) {

        setOutput(form, name, "—");

      });

      return;

    }


    const thicknessMeters = thickness / 1000;

    const widthMeters = width / 1000;


    const kgPerSquareMeter =
      thicknessMeters * density;


    const kgPerMeter =
      kgPerSquareMeter * widthMeters;


    let totalWeight = 0;

    let totalLength = 0;

    let totalArea = 0;


    const mode =
      getValue(form, "mode") || "weight";


    if (mode === "length" && length > 0) {

      totalLength = length;

      totalWeight =
        totalLength * kgPerMeter;

    } else if (mode === "weight" && weight > 0) {

      totalWeight = weight * 1000;

      totalLength =
        totalWeight / kgPerMeter;

    }


    totalArea =
      totalLength * widthMeters;


    const totalPrice =
      (totalWeight / 1000) * price;


    setOutput(
      form,
      "density",
      format(density, 0) + " kg/m³"
    );

    setOutput(
      form,
      "kg-per-square-meter",
      format(kgPerSquareMeter, 3) +
      " " + T.kgArea
    );

    setOutput(
      form,
      "kg-per-meter",
      format(kgPerMeter, 3) +
      " " + T.kg + "/" + T.meter
    );

    setOutput(
      form,
      "area",
      totalArea > 0
        ? format(totalArea) + " " + T.area
        : "—"
    );

    setOutput(
      form,
      "length",
      totalLength > 0
        ? format(totalLength) + " " + T.meter
        : "—"
    );

    setOutput(
      form,
      "weight",
      totalWeight > 0
        ? format(totalWeight / 1000, 3) +
          " " + T.ton
        : "—"
    );

    setOutput(
      form,
      "total-price",
      totalPrice > 0
        ? format(totalPrice, 0) + " ₸"
        : "—"
    );

  }


  function initCalculators() {

    document.querySelectorAll("[data-steel-calculator]")
      .forEach(function (form) {

        form.addEventListener("input", function () {

          calculateMetal(form);

        });


        form.addEventListener("change", function () {

          calculateMetal(form);

        });


        form.addEventListener("submit", function (event) {

          event.preventDefault();

          calculateMetal(form);

          analytics("steel_calculator_use");

        });


        calculateMetal(form);

      });

  }


  /* =====================================================
     11. PUBLIC PRICE ENGINE

     Only public selling prices are allowed.
     No supplier purchase prices.
     No internal commission.
     ===================================================== */

  async function initPrices() {

    const elements =
      document.querySelectorAll("[data-price-key]");


    if (!elements.length) return;


    elements.forEach(function (element) {

      element.textContent = T.priceOnRequest;

    });


    try {

      const response = await fetch(

        new URL(
          CONFIG.priceFile,
          CONFIG.baseUrl
        ).href,

        { cache: "no-cache" }

      );


      if (!response.ok) return;


      const data = await response.json();


      if (
        !data ||
        data.published !== true ||
        !Array.isArray(data.prices)
      ) return;


      elements.forEach(function (element) {

        const key = element.dataset.priceKey;


        const item = data.prices.find(function (price) {

          return price.key === key &&
            price.active === true;

        });


        if (!item) return;


        const amount = number(item.price);


        if (amount <= 0) return;


        if (!item.validUntil) return;


        const expires =
          Date.parse(item.validUntil);


        if (
          !Number.isFinite(expires) ||
          expires <= Date.now()
        ) return;


        const currency =
          String(item.currency || "KZT")
            .toUpperCase();


        if (
          !["KZT", "USD", "CNY", "EUR"]
            .includes(currency)
        ) return;


        const formattedPrice =
          new Intl.NumberFormat(LOCALE, {

            style: "currency",

            currency: currency,

            maximumFractionDigits: 2

          }).format(amount);


        element.textContent =
          formattedPrice + " / " + T.ton;

      });

    } catch (error) {

      console.info(

        "PANEL MONTAGE: public prices unavailable."

      );

    }

  }


  /* =====================================================
     12. COMMERCIAL ANALYTICS

     No names, phone numbers, email addresses
     or customer specifications are sent to Analytics.
     ===================================================== */

  function initAnalytics() {

    document.querySelectorAll(
      'a[href*="wa.me/"],' +
      'a[href*="api.whatsapp.com/"]'
    ).forEach(function (link) {

      link.addEventListener("click", function () {

        analytics("steel_whatsapp_click");

      });

    });


    document.querySelectorAll('a[href^="tel:"]')
      .forEach(function (link) {

        link.addEventListener("click", function () {

          analytics("steel_phone_click");

        });

      });


    document.querySelectorAll('a[href^="mailto:"]')
      .forEach(function (link) {

        link.addEventListener("click", function () {

          analytics("steel_email_click");

        });

      });


    document.querySelectorAll(".languages a")
      .forEach(function (link) {

        link.addEventListener("click", function () {

          analytics("steel_language_switch", {

            target_language:
              link.getAttribute("hreflang") ||
              "unknown"

          });

        });

      });

  }


  /* =====================================================
     13. CURRENT YEAR
     ===================================================== */

  function initYear() {

    document.querySelectorAll("[data-current-year]")
      .forEach(function (element) {

        element.textContent =
          String(new Date().getFullYear());

      });

  }


  /* =====================================================
     14. INITIALIZATION
     ===================================================== */

  function init() {

    initNavigation();

    initDropdowns();

    initPhotos();

    initRequestForms();

    initProductSelection();

    initCalculators();

    initPrices();

    initAnalytics();

    initYear();

  }


  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      init
    );

  } else {

    init();

  }

})();
