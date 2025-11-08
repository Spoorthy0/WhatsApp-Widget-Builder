(function () {
  console.log("[WidgetPro] widget.js loaded ✅");

  const scriptTag = document.currentScript;
  const widgetId = scriptTag.dataset.widgetId;
  const baseUrl = scriptTag.src.split("/embed/widget.js")[0];

  if (!widgetId) {
    console.error("[WidgetPro] Missing data-widget-id attribute ❌");
    return;
  }

  console.log("[WidgetPro] Fetching config for widget:", widgetId);

  fetch(`${baseUrl}/api/public/widgets/${widgetId}`)
    .then((res) => {
      if (!res.ok) throw new Error("Config fetch failed");
      return res.json();
    })
    .then((config) => {
      console.log("[WidgetPro] Config fetched ✅", config);
      injectCSS(() => loadBundle(config));
    })
    .catch((err) => {
      console.error("[WidgetPro] Failed to load config ❌", err);
    });

  function injectCSS(onLoad) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `${baseUrl}/embed/tailwind.css`;
    link.onload = () => {
      console.log("[WidgetPro] tailwind.css loaded ✅");
      onLoad();
    };
    link.onerror = () => {
      console.error("[WidgetPro] Failed to load tailwind.css ❌");
      onLoad();
    };
    document.head.appendChild(link);
  }

  function loadBundle(config) {
    const script = document.createElement("script");
    script.src = `${baseUrl}/embed/widget-bundle.js`;
    script.onload = () => {
      console.log("[WidgetPro] widget-bundle.js loaded ✅");

      if (!window.WidgetPro || typeof window.WidgetPro.render !== "function") {
        console.error("[WidgetPro] window.WidgetPro.render is missing ❌");
        return;
      }
      mountWidget(config);
    };
    script.onerror = (err) => {
      console.error("[WidgetPro] Failed to load widget-bundle.js ❌", err);
    };
    document.body.appendChild(script);
  }

  function mountWidget(config) {
    const iconConfig = JSON.parse(config.iconConfigJson);
    const widgetConfig = JSON.parse(config.widgetConfigJson);
    const platform = config.platform;

    console.log("[WidgetPro] Mounting widget...", { iconConfig, widgetConfig, platform });

    // ✅ BUBBLE
    const bubbleMount = document.createElement("div");
    document.body.appendChild(bubbleMount);

    // ✅ PANEL (fixed height/width + correct offset)
    const panelMount = document.createElement("div");
    panelMount.style.position = "fixed";
    panelMount.style.bottom = `${(iconConfig.size?.height || 60) + 24}px`; // ✅ Always use icon height only
    panelMount.style.right = "24px";
    panelMount.style.zIndex = 2147483647;
    panelMount.style.display = "none";
    panelMount.style.width = `${widgetConfig.panel?.width || 300}px`;
    panelMount.style.height = `${widgetConfig.panel?.height || 240}px`;
    panelMount.style.overflow = "hidden"; // ✅ Keeps scroll inside widget
    panelMount.className = "rounded-xl shadow-xl"; // ✅ Let Tailwind style apply
    document.body.appendChild(panelMount);

    // ✅ Bubble + click handler
    window.WidgetPro.renderBubble(
      {
        iconConfig,
        platform,
        onClick: () => {
          panelMount.style.display = panelMount.style.display === "none" ? "block" : "none";
        },
      },
      bubbleMount
    );

    // ✅ Render widget content
    window.WidgetPro.render({ iconConfig, widgetConfig, platform }, panelMount);
  }
})();
