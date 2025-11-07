(function () {
  console.log("[WidgetPro] widget.js loaded ✅");

  const scriptTag = document.currentScript;
  if (!scriptTag) { console.error("[WidgetPro] No currentScript found ❌"); return; }

  const widgetId = scriptTag.dataset.widgetId;
  const baseUrl  = scriptTag.src.split('/embed/widget.js')[0];

  if (!widgetId) { console.error("[WidgetPro] Missing data-widget-id ❌"); return; }

  console.log("[WidgetPro] Fetching config for widget:", widgetId);

  fetch(`${baseUrl}/api/public/widgets/${widgetId}`)
    .then(res => { if (!res.ok) throw new Error("Config fetch failed"); return res.json(); })
    .then(config => loadBundleAndMount(config))
    .catch(err => console.error("[WidgetPro] Failed to load config ❌", err));

  function loadBundleAndMount(config) {
    // Load React bundle
    const script = document.createElement("script");
    script.src = `${baseUrl}/embed/widget-bundle.js`;
    script.onload = () => {
      console.log("[WidgetPro] widget-bundle.js loaded ✅");
      if (!window.WidgetPro || typeof window.WidgetPro.render !== "function") {
        console.error("[WidgetPro] window.WidgetPro.render is missing ❌"); return;
      }
      mountReactWidget(config);
    };
    script.onerror = (err) => console.error("[WidgetPro] Failed to load widget-bundle.js ❌", err);
    document.body.appendChild(script);
  }

  function mountReactWidget(config) {
    const iconConfig   = JSON.parse(config.iconConfigJson);
    const widgetConfig = JSON.parse(config.widgetConfigJson);
    const platform     = config.platform;

    console.log("[WidgetPro] Mounting React widget...", { iconConfig, widgetConfig, platform });

    // --- PANEL (uses Shadow DOM) ---
    const panel = document.createElement("div");
    panel.style.position = "fixed";
    panel.style.bottom   = `${(iconConfig.size?.height || 60) + 20}px`;
    panel.style.right    = "20px";
    panel.style.zIndex   = 2147483647;
    panel.style.display  = "none";

    const shadowRoot = panel.attachShadow({ mode: "open" });

    // Inject Tailwind CSS into Shadow DOM by fetching as text
    fetch(`${baseUrl}/embed/tailwind.css`)
      .then(r => r.text())
      .then(cssText => {
        const styleTag = document.createElement("style");
        styleTag.textContent = cssText;
        shadowRoot.appendChild(styleTag);
      })
      .catch(err => console.error("[WidgetPro] Failed to load tailwind.css ❌", err));

    const mountPoint = document.createElement("div");
    shadowRoot.appendChild(mountPoint);
    document.body.appendChild(panel);

	console.log("[WidgetPro] iconConfig in embed:", iconConfig);

    // Render the React widget inside shadow root
    window.WidgetPro.render({ iconConfig, widgetConfig, platform }, mountPoint);

    // --- BUBBLE (kept in normal DOM) ---
    const bubbleMount = document.createElement("div");
    document.body.appendChild(bubbleMount);

    const toggleWidget = () => {
      panel.style.display = panel.style.display === "none" ? "block" : "none";
    };

    if (window.WidgetPro.renderBubble) {
      window.WidgetPro.renderBubble({ iconConfig, platform, onClick: toggleWidget }, bubbleMount);
    } else {
      // Minimal fallback bubble (shouldn’t happen)
      const fallback = document.createElement("div");
      Object.assign(fallback.style, {
        position: "fixed", bottom: "20px", right: "20px",
        width: `${iconConfig.size?.width || 60}px`,
        height: `${iconConfig.size?.height || 60}px`,
        background: iconConfig.bgColor || "#25D366",
        borderRadius: "50%", color: iconConfig.iconColor || "#fff",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: `${iconConfig.iconSize || 30}px`, cursor: "pointer",
        boxShadow: "0 4px 8px rgba(0,0,0,0.15)", zIndex: 2147483647,
      });
      fallback.textContent = "💬";
      fallback.onclick = toggleWidget;
      bubbleMount.appendChild(fallback);
    }

    console.log("[WidgetPro] ✅ React bubble and widget mounted with Shadow DOM + Tailwind");
  }
})();
