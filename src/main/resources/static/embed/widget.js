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

  // STEP 1: Fetch config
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

  // STEP 2: Inject Tailwind CSS
  function injectCSS(onLoad) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `${baseUrl}/embed/tailwind.css?v=10`;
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

  // STEP 3: Load widget-bundle.js
  function loadBundle(config) {
    const script = document.createElement("script");
    script.src = `${baseUrl}/embed/widget-bundle.js?v=10`;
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

  // STEP 4: Mount widget (fixed structure + height)
  function mountWidget(config) {
    const iconConfig = JSON.parse(config.iconConfigJson);
    const widgetConfig = JSON.parse(config.widgetConfigJson);
    const platform = config.platform;

    console.log("[WidgetPro] Mounting widget...", { iconConfig, widgetConfig, platform });

    // Bubble mount
    const bubbleMount = document.createElement("div");
    document.body.appendChild(bubbleMount);

    // Panel container
    const panelContainer = document.createElement("div");
    panelContainer.style.position = "fixed";
    panelContainer.style.bottom = `${(iconConfig.size?.height || 60) + 24}px`;
    panelContainer.style.right = "25px";
    panelContainer.style.zIndex = 2147483647;
    panelContainer.style.display = "none";
    document.body.appendChild(panelContainer);

    // Inner panel (actual widget root)
    const panel = document.createElement("div");
    panel.style.width = `${widgetConfig.panel?.width || 320}px`;
    panel.style.height = `${widgetConfig.panel?.height || 420}px`;
    panel.style.overflow = "hidden";
    panel.style.borderRadius = "12px";
    panel.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
    panel.style.background = "#fff";
    panelContainer.appendChild(panel);

    // Toggle visibility
    window.WidgetPro.renderBubble(
      {
        iconConfig,
        platform,
        onClick: () => {
          panelContainer.style.display =
            panelContainer.style.display === "none" ? "block" : "none";
        },
      },
      bubbleMount
    );

    // Render widget
    window.WidgetPro.render({ iconConfig, widgetConfig, platform }, panel);
  }
})();
