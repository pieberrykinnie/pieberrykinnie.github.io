/* @ds-bundle: {"format":4,"namespace":"GrimoireDesignSystem_ffa386","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Field","sourcePath":"components/core/Field.jsx"},{"name":"TagChip","sourcePath":"components/core/TagChip.jsx"},{"name":"RadialGauge","sourcePath":"components/data/RadialGauge.jsx"},{"name":"ResourceBar","sourcePath":"components/data/ResourceBar.jsx"},{"name":"StatRow","sourcePath":"components/data/StatRow.jsx"},{"name":"TriRadar","sourcePath":"components/data/TriRadar.jsx"},{"name":"Keycap","sourcePath":"components/feedback/Keycap.jsx"},{"name":"NameTag","sourcePath":"components/feedback/NameTag.jsx"},{"name":"GLYPHS","sourcePath":"components/icons/Icon.jsx"},{"name":"Icon","sourcePath":"components/icons/Icon.jsx"},{"name":"Medallion","sourcePath":"components/items/Medallion.jsx"},{"name":"Slot","sourcePath":"components/items/Slot.jsx"},{"name":"SlotGrid","sourcePath":"components/items/SlotGrid.jsx"},{"name":"Cluster","sourcePath":"components/layout/Cluster.jsx"},{"name":"Container","sourcePath":"components/layout/Container.jsx"},{"name":"Grid","sourcePath":"components/layout/Grid.jsx"},{"name":"Shell","sourcePath":"components/layout/Shell.jsx"},{"name":"Split","sourcePath":"components/layout/Split.jsx"},{"name":"Stack","sourcePath":"components/layout/Stack.jsx"},{"name":"ActionBar","sourcePath":"components/navigation/ActionBar.jsx"},{"name":"MenuItem","sourcePath":"components/navigation/MenuItem.jsx"},{"name":"MenuList","sourcePath":"components/navigation/MenuList.jsx"},{"name":"MenuSection","sourcePath":"components/navigation/MenuList.jsx"},{"name":"TabStrip","sourcePath":"components/navigation/TabStrip.jsx"},{"name":"Divider","sourcePath":"components/surfaces/Divider.jsx"},{"name":"Panel","sourcePath":"components/surfaces/Panel.jsx"},{"name":"RibbonHeading","sourcePath":"components/surfaces/RibbonHeading.jsx"},{"name":"TitleBanner","sourcePath":"components/surfaces/TitleBanner.jsx"}],"sourceHashes":{"components/core/Button.jsx":"998c1e06e070","components/core/Field.jsx":"09fcd53f1e90","components/core/TagChip.jsx":"445099ba4f6e","components/data/RadialGauge.jsx":"797db18c5ff2","components/data/ResourceBar.jsx":"28110f9689a4","components/data/StatRow.jsx":"3bbead71c65d","components/data/TriRadar.jsx":"958cb6e73cac","components/feedback/Keycap.jsx":"d0154c0a5294","components/feedback/NameTag.jsx":"0d5f3fad8b7e","components/icons/Icon.jsx":"aa21948b9024","components/items/Medallion.jsx":"fff9110ad375","components/items/Slot.jsx":"832e3a6409fc","components/items/SlotGrid.jsx":"2d3d19e39463","components/layout/Cluster.jsx":"0d9325702012","components/layout/Container.jsx":"6e05450a1cad","components/layout/Grid.jsx":"e753b92d1629","components/layout/Shell.jsx":"70ab05abacb4","components/layout/Split.jsx":"fe31a514d2fd","components/layout/Stack.jsx":"e654c1616feb","components/navigation/ActionBar.jsx":"850ade6c6b63","components/navigation/MenuItem.jsx":"ba1bb1245d1e","components/navigation/MenuList.jsx":"259f6f52fca9","components/navigation/TabStrip.jsx":"1d16d44a9862","components/surfaces/Divider.jsx":"ecebce142030","components/surfaces/Panel.jsx":"0ad7f1288865","components/surfaces/RibbonHeading.jsx":"ec27acf06a44","components/surfaces/TitleBanner.jsx":"83c734ad40f5","ui_kits/portfolio/App.jsx":"2160a7bd1a85","ui_kits/portfolio/CraftScreen.jsx":"8aad4dd6191d","ui_kits/portfolio/LetterScreen.jsx":"93fd7c18ff21","ui_kits/portfolio/RoomScreen.jsx":"f153569e7fd8","ui_kits/portfolio/ToolboxScreen.jsx":"0f8bc51918e7","ui_kits/portfolio/WorksScreen.jsx":"4cffe4ee7a76"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.GrimoireDesignSystem_ffa386 = window.GrimoireDesignSystem_ffa386 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Labelled input or textarea in a chamfered gold-hairline shell. */
function Field({
  label,
  hint,
  invalid = false,
  multiline = false,
  id,
  className = "",
  style,
  ...rest
}) {
  const fid = id || `gr-f-${label ? String(label).replace(/\W+/g, "-").toLowerCase() : "input"}`;
  const Tag = multiline ? "textarea" : "input";
  return /*#__PURE__*/React.createElement("div", {
    className: `gr-field ${invalid ? "gr-field--invalid" : ""} ${className}`,
    style: style
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: "gr-field__label",
    htmlFor: fid
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    className: "gr-field__shell"
  }, /*#__PURE__*/React.createElement(Tag, _extends({
    id: fid,
    className: "gr-field__input",
    "aria-invalid": invalid || undefined
  }, rest))), hint ? /*#__PURE__*/React.createElement("span", {
    className: "gr-field__hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Field.jsx", error: String((e && e.message) || e) }); }

// components/data/RadialGauge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Gold tick-ring gauge with a big centred percentage — the reference's
 * "100.1% · 100100 / 100000" dial. Ticks are drawn with a repeating conic
 * gradient, masked into a ring; no SVG.
 */
function RadialGauge({
  value = 0,
  size = 190,
  sub,
  unit = "%",
  ticks = 64,
  tone = "gold",
  className = "",
  style,
  ...rest
}) {
  const pct = Math.max(0, Math.min(100, value));
  const lit = tone === "aqua" ? "var(--aqua-200)" : "var(--gold-200)";
  const dim = tone === "aqua" ? "rgba(58,151,171,.28)" : "rgba(107,82,40,.42)";
  const band = 100 / ticks;
  const ring = `${100 - 18}%`;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `gr-gauge ${className}`,
    style: {
      width: size,
      height: size,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "gr-gauge__ticks",
    "aria-hidden": "true",
    style: {
      background: `repeating-conic-gradient(from -90deg, ${lit} 0 ${band * 0.55}%, transparent ${band * 0.55}% ${band}%)`,
      WebkitMaskImage: `radial-gradient(circle, transparent ${ring}, #000 ${ring})`,
      maskImage: `radial-gradient(circle, transparent ${ring}, #000 ${ring})`,
      filter: "drop-shadow(0 0 6px rgba(228,206,156,.35))"
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "gr-gauge__ticks",
    "aria-hidden": "true",
    style: {
      background: `conic-gradient(from -90deg, transparent 0 ${pct}%, rgba(22,18,29,.72) ${pct}% 100%)`,
      WebkitMaskImage: `radial-gradient(circle, transparent ${ring}, #000 ${ring})`,
      maskImage: `radial-gradient(circle, transparent ${ring}, #000 ${ring})`
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "gr-gauge__ticks",
    "aria-hidden": "true",
    style: {
      boxShadow: `inset 0 0 0 1px ${dim}`
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "gr-gauge__inner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "gr-gauge__value"
  }, value, /*#__PURE__*/React.createElement("span", {
    className: "gr-gauge__unit"
  }, unit)), sub ? /*#__PURE__*/React.createElement("span", {
    className: "gr-gauge__sub"
  }, sub) : null));
}
Object.assign(__ds_scope, { RadialGauge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/RadialGauge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Keycap.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Key hint: a white keycap paired with the action it performs. */
function Keycap({
  children,
  label,
  reverse = false,
  wide = false,
  className = "",
  ...rest
}) {
  const cap = /*#__PURE__*/React.createElement("kbd", {
    className: `gr-key ${wide ? "gr-key--wide" : ""}`
  }, children);
  if (!label) return React.cloneElement(cap, {
    className: `gr-key ${wide ? "gr-key--wide" : ""} ${className}`,
    ...rest
  });
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `gr-keyhint ${reverse ? "gr-keyhint--reverse" : ""} ${className}`
  }, rest), cap, /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Keycap });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Keycap.jsx", error: String((e && e.message) || e) }); }

// components/feedback/NameTag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** White capsule with a downward notch — names the thing directly under it. */
function NameTag({
  children,
  tone = "light",
  flat = false,
  point = "down",
  className = "",
  ...rest
}) {
  const cls = ["gr-nametag", tone === "dark" && "gr-nametag--dark", flat && "gr-nametag--flat", point === "up" && "gr-nametag--up", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { NameTag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/NameTag.jsx", error: String((e && e.message) || e) }); }

// components/icons/Icon.jsx
try { (() => {
/**
 * Curated glyph map. The reference UI uses filled, organic fantasy silhouettes,
 * so Grimoire standardises on game-icons.net (CC BY 3.0) served from the Iconify
 * CDN. Names below are verified to resolve. Use `Icon` with a key from GLYPHS —
 * never inline a hand-drawn SVG.
 */
const GLYPHS = {
  vital: "game-icons:hearts",
  mana: "game-icons:crystal-growth",
  arcane: "game-icons:dragon-head",
  might: "game-icons:strong",
  ward: "game-icons:shield",
  swift: "game-icons:boots",
  spellbook: "game-icons:spell-book",
  book: "game-icons:book-cover",
  scroll: "game-icons:scroll-unfurled",
  potion: "game-icons:round-potion",
  cauldron: "game-icons:cauldron",
  circle: "game-icons:pentagram-rose",
  swirl: "game-icons:magic-swirl",
  quill: "game-icons:quill-ink",
  feather: "game-icons:feather",
  gears: "game-icons:gears",
  door: "game-icons:wooden-door",
  swords: "game-icons:crossed-swords",
  coins: "game-icons:coins",
  sparkles: "game-icons:sparkles",
  star: "game-icons:star-formation",
  pie: "game-icons:pie-slice",
  witch: "game-icons:witch-flight",
  owl: "game-icons:owl",
  branch: "game-icons:tree-branch",
  candle: "game-icons:candle-light",
  flame: "game-icons:fluffy-flame",
  wingfoot: "game-icons:wingfoot",
  leaf: "game-icons:leaf-swirl",
  seed: "game-icons:plant-seed",
  slab: "game-icons:stone-tablet",
  gate: "game-icons:triple-gate",
  key: "game-icons:key",
  hourglass: "game-icons:hourglass",
  orb: "game-icons:orb-direction"
};
const GR_ICON_BASE = "https://api.iconify.design";
const grIconUrl = (id, color) => `${GR_ICON_BASE}/${id.replace(":", "/")}.svg?color=${encodeURIComponent(color)}`;

/* Iconify tints server-side, which needs a literal colour. `currentColor` and CSS
   variables only exist in the DOM, so we mount a zero-size probe, let the cascade
   resolve the colour, then request the glyph in it. One extra paint, total
   reliability — CSS masking is not dependable across the engines this ships to. */
function grResolve(node, tint) {
  if (!node) return null;
  if (/^#|^rgb|^hsl/.test(tint)) return tint;
  const probe = document.createElement("span");
  probe.style.cssText = "position:absolute;width:0;height:0;visibility:hidden";
  probe.style.color = tint === "currentColor" ? "inherit" : tint;
  node.appendChild(probe);
  const c = getComputedStyle(probe).color;
  node.removeChild(probe);
  return c || null;
}
function Icon({
  name,
  size = 24,
  tint = "currentColor",
  title,
  className = "",
  style
}) {
  const id = GLYPHS[name] || name;
  const ref = React.useRef(null);
  const [color, setColor] = React.useState(null);
  React.useLayoutEffect(() => {
    const c = grResolve(ref.current, tint);
    if (c) setColor(c);
  }, [tint]);
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    className: `gr-icon ${className}`,
    role: "img",
    "aria-label": title || name,
    style: {
      width: size,
      height: size,
      lineHeight: 0,
      ...style
    }
  }, color ? /*#__PURE__*/React.createElement("img", {
    src: grIconUrl(id, color),
    alt: "",
    width: size,
    height: size,
    style: {
      display: "block",
      width: "100%",
      height: "100%",
      objectFit: "contain"
    }
  }) : null);
}
Object.assign(__ds_scope, { GLYPHS, Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Chamfered gold-framed button. Primary = the steel plate; ghost = hairline glass. */
function Button({
  children,
  variant = "secondary",
  size = "md",
  glyph,
  glyphAfter,
  block = false,
  disabled = false,
  type = "button",
  className = "",
  ...rest
}) {
  const cls = ["gr-btn", `gr-btn--${variant}`, size === "sm" && "gr-btn--sm", block && "gr-btn--block", className].filter(Boolean).join(" ");
  const px = size === "sm" ? 16 : 20;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    className: cls,
    disabled: disabled
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "gr-btn__face"
  }, glyph ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: glyph,
    size: px
  }) : null, /*#__PURE__*/React.createElement("span", null, children), glyphAfter ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: glyphAfter,
    size: px
  }) : null));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/TagChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Small pill for a tag, tech, medium or status. */
function TagChip({
  children,
  glyph,
  tone = "default",
  plain = false,
  className = "",
  ...rest
}) {
  const cls = ["gr-chip", tone !== "default" && `gr-chip--${tone}`, plain && "gr-chip--plain", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), glyph ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: glyph,
    size: 13
  }) : null, children);
}
Object.assign(__ds_scope, { TagChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/TagChip.jsx", error: String((e && e.message) || e) }); }

// components/data/TriRadar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Three-axis wireframe radar — the reference's evolution triangle. Data
 * visualisation, so it is genuinely vector: concentric rings, spokes, and a
 * filled value polygon with a bright node at each vertex.
 */
function TriRadar({
  axes = [],
  size = 260,
  rings = 3,
  tone = "aqua",
  showValues = true,
  className = "",
  style,
  ...rest
}) {
  const stroke = tone === "gold" ? "var(--gold-400)" : "var(--aqua-400)";
  const fill = tone === "gold" ? "rgba(228,206,156,.14)" : "rgba(143,227,240,.16)";
  const cx = size / 2;
  const cy = size / 2 + size * 0.05;
  const r = size * 0.38;
  const pt = (i, k) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / 3;
    return [cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k];
  };
  const poly = k => [0, 1, 2].map(i => pt(i, k).join(",")).join(" ");
  const valuePoly = axes.length === 3 ? axes.map((a, i) => pt(i, Math.max(0.04, Math.min(1, (a.value || 0) / 100))).join(",")).join(" ") : poly(0.04);
  return /*#__PURE__*/React.createElement("div", _extends({
    className: className,
    style: {
      width: size,
      position: "relative",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: `0 0 ${size} ${size}`,
    role: "img",
    "aria-label": "Three-axis balance"
  }, Array.from({
    length: rings
  }, (_, i) => /*#__PURE__*/React.createElement("polygon", {
    key: i,
    points: poly((i + 1) / rings),
    fill: "none",
    stroke: stroke,
    strokeWidth: "1",
    opacity: 0.28 + i * 0.14
  })), [0, 1, 2].map(i => {
    const [x, y] = pt(i, 1);
    return /*#__PURE__*/React.createElement("line", {
      key: i,
      x1: cx,
      y1: cy,
      x2: x,
      y2: y,
      stroke: stroke,
      strokeWidth: "1",
      opacity: "0.24"
    });
  }), /*#__PURE__*/React.createElement("polygon", {
    points: valuePoly,
    fill: fill,
    stroke: stroke,
    strokeWidth: "1.5"
  }), axes.length === 3 && axes.map((a, i) => {
    const [x, y] = pt(i, Math.max(0.04, Math.min(1, (a.value || 0) / 100)));
    return /*#__PURE__*/React.createElement("circle", {
      key: i,
      cx: x,
      cy: y,
      r: "4",
      fill: "var(--parchment-50)",
      stroke: stroke,
      strokeWidth: "1.5"
    });
  })), axes.map((a, i) => {
    const [x, y] = pt(i, 1.24);
    return /*#__PURE__*/React.createElement("div", {
      key: a.label || i,
      style: {
        position: "absolute",
        left: x,
        top: y,
        transform: "translate(-50%,-50%)",
        display: "grid",
        justifyItems: "center",
        gap: 2
      }
    }, a.glyph ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: a.glyph,
      size: 26,
      tint: a.tint || "var(--parchment-100)"
    }) : null, showValues ? /*#__PURE__*/React.createElement("span", {
      style: {
        font: "var(--type-caption)",
        fontFamily: "var(--font-numeral)",
        color: a.tint || "var(--text-muted)",
        letterSpacing: "var(--ls-numeral)"
      }
    }, a.value, "%") : null);
  }));
}
Object.assign(__ds_scope, { TriRadar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/TriRadar.jsx", error: String((e && e.message) || e) }); }

// components/items/Medallion.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const GR_STAT_TINT = {
  vital: "var(--stat-vital)",
  mana: "var(--stat-mana)",
  arcane: "var(--stat-arcane)",
  might: "var(--stat-might)",
  ward: "var(--stat-ward)",
  swift: "var(--stat-swift)"
};

/** Gold-ringed round icon holder. Optionally carries a rank/level badge. */
function Medallion({
  glyph,
  size = "md",
  rank,
  tint,
  children,
  className = "",
  style,
  ...rest
}) {
  const cls = ["gr-medallion", size === "sm" && "gr-medallion--sm", size === "lg" && "gr-medallion--lg", className].filter(Boolean).join(" ");
  const px = size === "sm" ? 20 : size === "lg" ? 40 : 28;
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls,
    style: style
  }, rest), glyph ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: glyph,
    size: px,
    tint: tint || GR_STAT_TINT[glyph] || "var(--parchment-100)"
  }) : children, rank != null ? /*#__PURE__*/React.createElement("span", {
    className: "gr-medallion__rank"
  }, rank) : null);
}
Object.assign(__ds_scope, { Medallion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/items/Medallion.jsx", error: String((e && e.message) || e) }); }

// components/data/ResourceBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** HUD resource meter: medallion, current/max readout, gradient track. */
function ResourceBar({
  kind = "vital",
  value = 0,
  max = 100,
  label,
  showNumbers = true,
  width,
  className = "",
  style,
  ...rest
}) {
  const pct = max > 0 ? Math.max(0, Math.min(100, value / max * 100)) : 0;
  const glyph = kind === "mana" ? "mana" : kind === "xp" ? "star" : "vital";
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `gr-resource gr-resource--${kind} ${className}`,
    style: {
      width,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Medallion, {
    glyph: glyph,
    size: "md"
  }), /*#__PURE__*/React.createElement("span", {
    className: "gr-resource__stack"
  }, showNumbers ? /*#__PURE__*/React.createElement("span", {
    className: "gr-resource__head"
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-label)",
      letterSpacing: "var(--ls-caps)",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, label) : null, /*#__PURE__*/React.createElement("span", null, value), /*#__PURE__*/React.createElement("span", {
    className: "gr-resource__max"
  }, "/", max)) : null, /*#__PURE__*/React.createElement("span", {
    className: "gr-resource__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "gr-resource__fill",
    style: {
      width: `${pct}%`
    }
  }))));
}
Object.assign(__ds_scope, { ResourceBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ResourceBar.jsx", error: String((e && e.message) || e) }); }

// components/data/StatRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Medallion + label + right-aligned value, on a hairline row. */
function StatRow({
  glyph,
  label,
  value,
  delta,
  tone = "default",
  size = "md",
  className = "",
  ...rest
}) {
  const cls = ["gr-statrow", tone === "info" && "gr-statrow--info", size === "sm" && "gr-statrow--sm", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), glyph ? /*#__PURE__*/React.createElement(__ds_scope.Medallion, {
    glyph: glyph,
    size: size === "sm" ? "sm" : "md"
  }) : null, label ? /*#__PURE__*/React.createElement("span", {
    className: "gr-statrow__label"
  }, label) : null, /*#__PURE__*/React.createElement("span", {
    className: "gr-statrow__value"
  }, value), delta ? /*#__PURE__*/React.createElement("span", {
    className: "gr-statrow__delta"
  }, delta) : null);
}
Object.assign(__ds_scope, { StatRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatRow.jsx", error: String((e && e.message) || e) }); }

// components/items/Slot.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Inventory slot: squircle well, glyph or art, count, aqua selection glow. */
function Slot({
  glyph,
  art,
  count,
  badge,
  size = "md",
  selected = false,
  empty = false,
  ornate = false,
  label,
  onClick,
  className = "",
  ...rest
}) {
  const cls = ["gr-slot", size === "sm" && "gr-slot--sm", size === "lg" && "gr-slot--lg", empty && "gr-slot--empty", className].filter(Boolean).join(" ");
  const px = size === "sm" ? 30 : size === "lg" ? 52 : 40;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: cls,
    role: "option",
    "aria-selected": selected || undefined,
    "aria-label": label || undefined,
    title: label,
    onClick: empty ? undefined : onClick
  }, rest), ornate ? /*#__PURE__*/React.createElement("span", {
    className: "gr-slot__filigree",
    "aria-hidden": "true"
  }) : null, art ? /*#__PURE__*/React.createElement("span", {
    className: "gr-slot__art"
  }, art) : glyph ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: glyph,
    size: px
  }) : null, count != null ? /*#__PURE__*/React.createElement("span", {
    className: "gr-slot__count"
  }, count) : null, badge ? /*#__PURE__*/React.createElement("span", {
    className: "gr-slot__badge"
  }, badge) : null);
}
Object.assign(__ds_scope, { Slot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/items/Slot.jsx", error: String((e && e.message) || e) }); }

// components/items/SlotGrid.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Fixed-column grid of Slots. Pads out to `minCells` with empty wells. */
function SlotGrid({
  columns = 6,
  minCells,
  children,
  className = "",
  style,
  ...rest
}) {
  const kids = React.Children.toArray(children);
  const pad = minCells && minCells > kids.length ? minCells - kids.length : 0;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `gr-slotgrid ${className}`,
    role: "listbox",
    style: {
      gridTemplateColumns: `repeat(${columns}, max-content)`,
      ...style
    }
  }, rest), kids, Array.from({
    length: pad
  }, (_, i) => /*#__PURE__*/React.createElement("span", {
    key: `e${i}`,
    className: "gr-slot gr-slot--empty",
    "aria-hidden": "true"
  })));
}
Object.assign(__ds_scope, { SlotGrid });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/items/SlotGrid.jsx", error: String((e && e.message) || e) }); }

// components/layout/Cluster.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STEP = n => typeof n === "number" ? `var(--sp-${n})` : n;

/** Horizontal row that wraps by default — or scrolls sideways as a rail. */
function Cluster({
  gap = 5,
  align = "center",
  justify,
  fill = false,
  rail = false,
  as: Tag = "div",
  className = "",
  style,
  children,
  ...rest
}) {
  const cls = ["gr-cluster", align !== "center" && `gr-cluster--${align}`, justify && `gr-cluster--${justify}`, fill && "gr-cluster--fill", rail && "gr-cluster--rail", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls,
    style: {
      gap: STEP(gap),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Cluster });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Cluster.jsx", error: String((e && e.message) || e) }); }

// components/layout/Container.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Centres content, caps its width, and pads the page edge with a fluid gutter. */
function Container({
  size = "lg",
  gutter = "normal",
  as: Tag = "div",
  className = "",
  style,
  children,
  ...rest
}) {
  const cls = ["gr-container", `gr-container--${size}`, gutter === "tight" && "gr-container--tight", gutter === "none" && "gr-container--flush", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls,
    style: style
  }, rest), children);
}
Object.assign(__ds_scope, { Container });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Container.jsx", error: String((e && e.message) || e) }); }

// components/layout/Grid.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STEP = n => typeof n === "number" ? `var(--sp-${n})` : n;
const LEN = n => typeof n === "number" ? `${n}px` : n;

/** Auto-fitting grid. Column count follows the container, with no breakpoints. */
function Grid({
  min = 240,
  gap = 6,
  cols,
  mode = "fit",
  as: Tag = "div",
  className = "",
  style,
  children,
  ...rest
}) {
  const cls = ["gr-grid", cols ? "gr-grid--fixed" : mode === "fill" && "gr-grid--fill", className].filter(Boolean).join(" ");
  const vars = cols ? {
    "--gr-grid-cols": cols
  } : {
    "--gr-grid-min": LEN(min)
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls,
    style: {
      gap: STEP(gap),
      ...vars,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Grid });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Grid.jsx", error: String((e && e.message) || e) }); }

// components/layout/Shell.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * App frame: a persistent gold sidebar from 1024px up, a sticky top bar with a
 * slide-in drawer below it. Uncontrolled by default; pass open/onOpenChange to
 * drive it yourself.
 */
function Shell({
  aside,
  brand,
  barEnd,
  open,
  onOpenChange,
  defaultOpen = false,
  flush = false,
  className = "",
  style,
  asideStyle,
  mainStyle,
  children,
  ...rest
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const isOpen = open === undefined ? uncontrolled : open;
  const setOpen = React.useCallback(v => {
    if (open === undefined) setUncontrolled(v);
    if (onOpenChange) onOpenChange(v);
  }, [open, onOpenChange]);
  React.useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = e => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, setOpen]);
  const cls = ["gr-shell", flush && "gr-shell--flush", isOpen && "is-open", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    style: style
  }, rest), aside ? /*#__PURE__*/React.createElement("div", {
    className: "gr-shell__bar"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "gr-shell__trigger",
    "aria-label": isOpen ? "Close menu" : "Open menu",
    "aria-expanded": isOpen,
    onClick: () => setOpen(!isOpen)
  }, /*#__PURE__*/React.createElement("span", {
    className: "gr-shell__bars",
    "aria-hidden": "true"
  })), brand ? /*#__PURE__*/React.createElement("div", {
    className: "gr-shell__brand"
  }, brand) : null, barEnd ? /*#__PURE__*/React.createElement("div", {
    className: "gr-shell__barend"
  }, barEnd) : null) : null, aside && isOpen ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "gr-shell__scrim",
    "aria-label": "Close menu",
    tabIndex: -1,
    onClick: () => setOpen(false)
  }) : null, aside ? /*#__PURE__*/React.createElement("aside", {
    className: "gr-shell__aside",
    style: asideStyle,
    onClick: e => {
      if (e.target.closest && e.target.closest("a,button,[role=menuitem]")) setOpen(false);
    }
  }, aside) : null, /*#__PURE__*/React.createElement("main", {
    className: "gr-shell__main",
    style: mainStyle
  }, children));
}
Object.assign(__ds_scope, { Shell });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Shell.jsx", error: String((e && e.message) || e) }); }

// components/layout/Split.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STEP = n => typeof n === "number" ? `var(--sp-${n})` : n;
const LEN = n => typeof n === "number" ? `${n}px` : n;

/** Two tracks side by side, stacked once the CONTAINER falls under `at`. */
function Split({
  at = "md",
  aside,
  asideWidth,
  gap = "var(--gap-section)",
  stretch = false,
  as: Tag = "div",
  className = "",
  style,
  rowStyle,
  children,
  ...rest
}) {
  const cls = ["gr-split", `gr-split--at-${at}`, aside && `gr-split--aside-${aside}`, stretch && "gr-split--stretch", className].filter(Boolean).join(" ");
  const vars = {
    "--gr-split-gap": STEP(gap)
  };
  if (asideWidth) vars["--gr-split-aside"] = LEN(asideWidth);
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls,
    style: {
      ...vars,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "gr-split__row",
    style: rowStyle
  }, children));
}
Object.assign(__ds_scope, { Split });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Split.jsx", error: String((e && e.message) || e) }); }

// components/layout/Stack.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STEP = n => typeof n === "number" ? `var(--sp-${n})` : n;

/** Vertical flow with token-stepped gaps. The system's default layout tool. */
function Stack({
  gap = 6,
  align,
  grow = false,
  divided = false,
  as: Tag = "div",
  className = "",
  style,
  children,
  ...rest
}) {
  const g = STEP(gap);
  const cls = ["gr-stack", align && `gr-stack--${align}`, grow && "gr-stack--grow", divided && "gr-stack--divided", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls,
    style: {
      gap: g,
      "--gr-stack-gap": g,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Stack });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Stack.jsx", error: String((e && e.message) || e) }); }

// components/navigation/ActionBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** The bottom-of-screen row of beveled shield buttons. Primary navigation. */
function ActionBar({
  items = [],
  value,
  onChange,
  showLabel = true,
  className = "",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `gr-actionbar ${className}`,
    style: style
  }, rest), items.map(it => {
    const on = value === it.id;
    return /*#__PURE__*/React.createElement("div", {
      key: it.id,
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--sp-4)"
      }
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "gr-action",
      "aria-current": on || undefined,
      title: it.label,
      onClick: () => onChange && onChange(it.id)
    }, /*#__PURE__*/React.createElement("span", {
      className: "gr-action__face"
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: it.glyph,
      size: 34
    })), /*#__PURE__*/React.createElement("span", {
      className: "gr-action__pattern",
      "aria-hidden": "true"
    })), showLabel && on ? /*#__PURE__*/React.createElement(__ds_scope.NameTag, {
      flat: true
    }, it.label) : /*#__PURE__*/React.createElement("span", {
      style: {
        height: 34
      }
    }));
  }));
}
Object.assign(__ds_scope, { ActionBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/ActionBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/MenuItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** One menu plate. Selected plates flip to the steel gradient with dark text. */
function MenuItem({
  children,
  glyph,
  meta,
  active = false,
  disabled = false,
  onClick,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: `gr-item ${active ? "is-active" : ""} ${className}`,
    "aria-current": active || undefined,
    "aria-disabled": disabled || undefined,
    disabled: disabled,
    onClick: disabled ? undefined : onClick
  }, rest), glyph ? /*#__PURE__*/React.createElement("span", {
    className: "gr-item__lead"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: glyph,
    size: 20
  })) : null, /*#__PURE__*/React.createElement("span", null, children), meta ? /*#__PURE__*/React.createElement("span", {
    className: "gr-item__meta"
  }, meta) : null);
}
Object.assign(__ds_scope, { MenuItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/MenuItem.jsx", error: String((e && e.message) || e) }); }

// components/navigation/MenuList.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Vertical stack of menu plates, with optional gold serif section labels. */
function MenuList({
  children,
  width,
  className = "",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    className: `gr-menu ${className}`,
    style: {
      width,
      ...style
    }
  }, rest), children);
}

/** A non-interactive gold serif label that titles a run of plates. */
function MenuSection({
  children,
  className = ""
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: `gr-menu__label ${className}`
  }, children);
}
Object.assign(__ds_scope, { MenuList, MenuSection });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/MenuList.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TabStrip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Row of icon tabs with an optional paged label strip beneath (Toolbox pattern). */
function TabStrip({
  tabs = [],
  value,
  onChange,
  pageLabel,
  pageKeys,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: className
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "gr-tabs",
    role: "tablist"
  }, tabs.map(t => /*#__PURE__*/React.createElement("button", {
    key: t.id,
    type: "button",
    role: "tab",
    className: "gr-tab",
    "aria-selected": value === t.id,
    title: t.label,
    onClick: () => onChange && onChange(t.id)
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.glyph,
    size: 26
  })))), pageLabel ? /*#__PURE__*/React.createElement("div", {
    className: "gr-tabs__nav"
  }, pageKeys ? /*#__PURE__*/React.createElement(__ds_scope.Keycap, {
    label: ""
  }, pageKeys[0]) : /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null, pageLabel), pageKeys ? /*#__PURE__*/React.createElement(__ds_scope.Keycap, {
    label: ""
  }, pageKeys[1]) : /*#__PURE__*/React.createElement("span", null)) : null);
}
Object.assign(__ds_scope, { TabStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TabStrip.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Divider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Tapered gold hairline with a centre lozenge. Separates groups inside a panel. */
function Divider({
  orientation = "horizontal",
  ornament = true,
  plain = false,
  className = "",
  ...rest
}) {
  const cls = ["gr-divider", orientation === "vertical" && "gr-divider--vertical", plain && "gr-divider--plain", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    role: "separator"
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "gr-divider__rule"
  }), ornament ? /*#__PURE__*/React.createElement("span", {
    className: "gr-divider__mark"
  }) : null, /*#__PURE__*/React.createElement("span", {
    className: "gr-divider__rule"
  }));
}
Object.assign(__ds_scope, { Divider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Divider.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Panel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Ornate chamfered panel with a gold frame and inner corner brackets. */
function Panel({
  title,
  variant = "glass",
  padding = "normal",
  corners = true,
  quiet = false,
  as: Tag = "section",
  className = "",
  style,
  bodyStyle,
  children,
  ...rest
}) {
  const cls = ["gr-panel", variant === "solid" && "gr-panel--solid", variant === "inset" && "gr-panel--inset", padding === "tight" && "gr-panel--tight", quiet && "gr-panel--quiet", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls,
    style: style
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "gr-panel__body",
    style: bodyStyle
  }, corners ? /*#__PURE__*/React.createElement("span", {
    className: "gr-panel__corners",
    "aria-hidden": "true"
  }) : null, title ? /*#__PURE__*/React.createElement("h3", {
    className: "gr-panel__title"
  }, title) : null, children));
}
Object.assign(__ds_scope, { Panel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Panel.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/RibbonHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Left-anchored angled ribbon heading. Optionally raises the first letter into a
 * drop-cap, the way the reference titles "Weapon Evolution".
 */
function RibbonHeading({
  children,
  dropCap = false,
  tone = "plum",
  className = "",
  ...rest
}) {
  const text = typeof children === "string" ? children : "";
  const cls = `gr-ribbon ${tone === "night" ? "gr-ribbon--night" : ""} ${className}`;
  if (dropCap && text) {
    return /*#__PURE__*/React.createElement("h2", _extends({
      className: cls
    }, rest), /*#__PURE__*/React.createElement("span", {
      className: "gr-ribbon__drop"
    }, text.slice(0, 1)), /*#__PURE__*/React.createElement("span", null, text.slice(1)));
  }
  return /*#__PURE__*/React.createElement("h2", _extends({
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { RibbonHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/RibbonHeading.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/TitleBanner.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Centred gold capsule that titles a screen or a modal flow. */
function TitleBanner({
  children,
  count,
  size = "md",
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `gr-banner ${size === "sm" ? "gr-banner--sm" : ""} ${className}`
  }, rest), /*#__PURE__*/React.createElement("span", null, children), count ? /*#__PURE__*/React.createElement("span", {
    className: "gr-banner__count"
  }, count) : null);
}
Object.assign(__ds_scope, { TitleBanner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/TitleBanner.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/App.jsx
try { (() => {
const {
  ActionBar
} = window.GrimoireDesignSystem_ffa386;
const PF_PROJECTS = [{
  id: "orrery",
  name: "Orrery",
  glyph: "orb-direction",
  role: "Lead designer · 2025",
  blurb: "A planetarium for personal data. Orrery turns a decade of journals, walks and playlists into an orbiting model you can spin, slice and sit inside.",
  highlights: ["Custom WebGL renderer at 60fps on a five-year-old laptop", "Ten years of entries reduced to nine legible dimensions", "Shipped with a printed companion atlas"],
  tags: ["React", "WebGL", "Design system"],
  spec: [{
    k: "Surface",
    v: "Desktop web"
  }, {
    k: "Duration",
    v: "9 months"
  }, {
    k: "Team",
    v: "3"
  }, {
    k: "Status",
    v: "Live"
  }]
}, {
  id: "kettle",
  name: "Kettle",
  glyph: "cauldron",
  role: "Design + front-end · 2024",
  blurb: "A recipe keeper that behaves like a kitchen notebook. No ads, no life story before the ingredients — just what you cooked, and what you'd change next time.",
  highlights: ["Offline-first; the whole library fits in 4MB", "Handwriting-style annotation layer", "42k monthly cooks in year one"],
  tags: ["SwiftUI", "Local-first", "Illustration"],
  spec: [{
    k: "Surface",
    v: "iOS"
  }, {
    k: "Duration",
    v: "5 months"
  }, {
    k: "Team",
    v: "2"
  }, {
    k: "Status",
    v: "Live"
  }]
}, {
  id: "lantern",
  name: "Lantern",
  glyph: "candle-light",
  role: "Sole designer · 2023",
  blurb: "Reading light for long documents. Lantern re-typesets anything you throw at it into one calm column, then remembers where your attention went.",
  highlights: ["Typographic engine with 14 tuned presets", "Attention map replaces the progress bar", "Chosen for a national library pilot"],
  tags: ["TypeScript", "Typography", "Accessibility"],
  spec: [{
    k: "Surface",
    v: "Web · extension"
  }, {
    k: "Duration",
    v: "7 months"
  }, {
    k: "Team",
    v: "1"
  }, {
    k: "Status",
    v: "Maintained"
  }]
}, {
  id: "aviary",
  name: "Aviary",
  glyph: "owl",
  role: "Design systems lead · 2022",
  blurb: "The component library behind four products and thirty designers. Aviary made the shared vocabulary visible enough that people stopped inventing their own.",
  highlights: ["120 components, one token pipeline", "Adoption went 18% → 91% in two quarters", "Documentation written as short field notes"],
  tags: ["Design system", "Tokens", "Docs"],
  spec: [{
    k: "Surface",
    v: "Library"
  }, {
    k: "Duration",
    v: "14 months"
  }, {
    k: "Team",
    v: "5"
  }, {
    k: "Status",
    v: "Handed over"
  }]
}, {
  id: "thicket",
  name: "Thicket",
  glyph: "tree-branch",
  role: "Designer · 2021",
  blurb: "A field guide to a single hedgerow, made over one year. Part website, part risograph zine, entirely an excuse to learn botanical illustration.",
  highlights: ["148 hand-inked plates", "Seasonal colour system that shifts with the date", "Sold out two print runs"],
  tags: ["Illustration", "Editorial", "Print"],
  spec: [{
    k: "Surface",
    v: "Web · print"
  }, {
    k: "Duration",
    v: "12 months"
  }, {
    k: "Team",
    v: "1"
  }, {
    k: "Status",
    v: "Archived"
  }]
}];
const PF_NAV = [{
  id: "room",
  glyph: "pie",
  label: "Studio"
}, {
  id: "works",
  glyph: "spellbook",
  label: "Works"
}, {
  id: "craft",
  glyph: "cauldron",
  label: "Craft"
}, {
  id: "tools",
  glyph: "gears",
  label: "Toolbox"
}, {
  id: "letter",
  glyph: "quill",
  label: "Letter"
}];
function PortfolioApp() {
  const [screen, setScreen] = React.useState("room");
  const [work, setWork] = React.useState("orrery");
  const project = PF_PROJECTS.find(p => p.id === work);
  const go = id => setScreen(id === "about" ? "letter" : id);
  return /*#__PURE__*/React.createElement("div", {
    className: "pf-stage"
  }, screen === "room" && /*#__PURE__*/React.createElement(RoomScreen, {
    onGo: go
  }), screen === "works" && /*#__PURE__*/React.createElement(WorksScreen, {
    project: project,
    projects: PF_PROJECTS,
    onSelect: setWork
  }), screen === "craft" && /*#__PURE__*/React.createElement(CraftScreen, null), screen === "tools" && /*#__PURE__*/React.createElement(ToolboxScreen, null), screen === "letter" && /*#__PURE__*/React.createElement(LetterScreen, null), /*#__PURE__*/React.createElement("div", {
    className: "pf-nav"
  }, /*#__PURE__*/React.createElement(ActionBar, {
    items: PF_NAV,
    value: screen,
    onChange: setScreen
  })), /*#__PURE__*/React.createElement("div", {
    className: "pf-letterbox"
  }));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(PortfolioApp, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/CraftScreen.jsx
try { (() => {
const {
  Panel,
  TitleBanner,
  Divider,
  MenuList,
  MenuSection,
  MenuItem,
  StatRow,
  RadialGauge,
  TriRadar,
  Keycap
} = window.GrimoireDesignSystem_ffa386;

/**
 * Craft & Process — the reference's Training Schedule: a title banner, a queue of
 * circle slots, a plate menu on the left and an outcome panel on the right.
 */
function CraftScreen() {
  const [mode, setMode] = React.useState("add");
  const [queue, setQueue] = React.useState([]);
  const steps = ["Research", "Sketch", "Prototype", "Ship", "Reflect"];
  const add = () => setQueue(q => q.length >= 5 ? [] : [...q, steps[q.length]]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "pf-scene"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-motes"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-scrim-t"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-vignette"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-title-slot"
  }, /*#__PURE__*/React.createElement(TitleBanner, {
    count: `(${queue.length}/5)`
  }, "How I Work")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 150,
      left: 0,
      right: 0,
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "pf-circleq"
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: s,
    className: `pf-circleq__cell${i < queue.length ? " pf-circleq__cell--on" : ""}`,
    title: s
  }, i < queue.length ? String(i + 1) : "?"))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "pf-caps"
  }, queue.length ? queue[queue.length - 1] : "Nothing scheduled"))), /*#__PURE__*/React.createElement("div", {
    className: "pf-menu"
  }, /*#__PURE__*/React.createElement(MenuList, {
    width: 296
  }, /*#__PURE__*/React.createElement(MenuItem, {
    active: mode === "add",
    onClick: () => {
      setMode("add");
      add();
    }
  }, "Add Step"), /*#__PURE__*/React.createElement(MenuItem, {
    active: mode === "start",
    onClick: () => setMode("start")
  }, "Start"), /*#__PURE__*/React.createElement(MenuSection, null, "Growth Info"), /*#__PURE__*/React.createElement(MenuItem, {
    active: mode === "stats",
    onClick: () => setMode("stats")
  }, "Stats"), /*#__PURE__*/React.createElement(MenuItem, {
    active: mode === "train",
    onClick: () => setMode("train")
  }, "Practice Log"), /*#__PURE__*/React.createElement(MenuItem, {
    disabled: true
  }, "Unlearn"))), /*#__PURE__*/React.createElement("div", {
    className: "pf-right",
    style: {
      top: 168
    }
  }, /*#__PURE__*/React.createElement(Panel, {
    title: "Expected Results",
    padding: "tight"
  }, /*#__PURE__*/React.createElement(Divider, {
    plain: true,
    ornament: false
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(StatRow, {
    glyph: "vital",
    label: "Care",
    value: 4079,
    size: "sm"
  }), /*#__PURE__*/React.createElement(StatRow, {
    glyph: "mana",
    label: "Craft",
    value: 4006,
    size: "sm"
  }), /*#__PURE__*/React.createElement(StatRow, {
    glyph: "arcane",
    label: "Taste",
    value: 1880,
    size: "sm"
  }), /*#__PURE__*/React.createElement(StatRow, {
    glyph: "might",
    label: "Speed",
    value: 2204,
    size: "sm",
    tone: "info",
    delta: queue.length ? `+${queue.length * 12}` : null
  }), /*#__PURE__*/React.createElement(StatRow, {
    glyph: "ward",
    label: "Rigour",
    value: 278,
    size: "sm"
  }), /*#__PURE__*/React.createElement(StatRow, {
    glyph: "swift",
    label: "Range",
    value: 652,
    size: "sm"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 96,
      bottom: 56,
      zIndex: 20,
      display: "flex",
      gap: 36,
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement(RadialGauge, {
    value: queue.length * 20,
    sub: `${queue.length * 20} / 100 scheduled`,
    size: 156
  }), /*#__PURE__*/React.createElement(TriRadar, {
    size: 200,
    axes: [{
      label: "Craft",
      value: 92,
      glyph: "mana",
      tint: "var(--aqua-200)"
    }, {
      label: "Taste",
      value: 74,
      glyph: "arcane",
      tint: "var(--stat-arcane)"
    }, {
      label: "Care",
      value: 88,
      glyph: "leaf",
      tint: "var(--stat-vital)"
    }]
  })), /*#__PURE__*/React.createElement("div", {
    className: "pf-keys"
  }, /*#__PURE__*/React.createElement(Keycap, {
    label: "Confirm",
    reverse: true,
    wide: true
  }, "Space")));
}
Object.assign(window, {
  CraftScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/CraftScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/LetterScreen.jsx
try { (() => {
const {
  Panel,
  RibbonHeading,
  Divider,
  MenuList,
  MenuItem,
  Field,
  Button,
  StatRow,
  Medallion,
  TagChip,
  Keycap
} = window.GrimoireDesignSystem_ffa386;

/**
 * About & Contact — the reference's character sheet: tabbed plate menu on the
 * left, stats in the middle, full-height portrait on the right. The "Letter" tab
 * carries the only form in the system.
 */
function LetterScreen() {
  const [tab, setTab] = React.useState("letter");
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "pf-scene pf-scene--night"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-motes"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-vignette"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-ribbon"
  }, /*#__PURE__*/React.createElement(RibbonHeading, {
    dropCap: true,
    tone: "night"
  }, "About Pieberry")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 96,
      top: 236,
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement(MenuList, {
    width: 250
  }, /*#__PURE__*/React.createElement(MenuItem, {
    active: tab === "letter",
    onClick: () => setTab("letter")
  }, "Letter"), /*#__PURE__*/React.createElement(MenuItem, {
    active: tab === "story",
    onClick: () => setTab("story")
  }, "Story"), /*#__PURE__*/React.createElement(MenuItem, {
    active: tab === "stats",
    onClick: () => setTab("stats")
  }, "Stats"), /*#__PURE__*/React.createElement(MenuItem, {
    active: tab === "elsewhere",
    onClick: () => setTab("elsewhere")
  }, "Elsewhere"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 400,
      top: 168,
      width: 470,
      zIndex: 20
    }
  }, tab === "letter" && /*#__PURE__*/React.createElement(Panel, {
    title: "Send a Letter",
    key: "letter",
    className: "pf-rise"
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gap: 14,
      padding: "18px 0"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-heading)",
      fontFamily: "var(--font-display)",
      color: "var(--text-title)"
    }
  }, "The owl has left."), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-body)",
      color: "var(--text-muted)"
    }
  }, "I answer within a week \u2014 usually sooner."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    onClick: () => setSent(false)
  }, "Write another"))) : /*#__PURE__*/React.createElement("form", {
    style: {
      display: "grid",
      gap: 16
    },
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Name",
    placeholder: "Who's writing?"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Email",
    type: "email",
    placeholder: "where should the owl land?"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Letter",
    multiline: true,
    placeholder: "Say hello\u2026",
    hint: "No brief is too small."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    variant: "primary",
    glyph: "quill"
  }, "Send Letter"), /*#__PURE__*/React.createElement(Button, {
    type: "button",
    variant: "ghost"
  }, "Clear")))), tab === "story" && /*#__PURE__*/React.createElement(Panel, {
    title: "Story",
    key: "story",
    className: "pf-rise"
  }, /*#__PURE__*/React.createElement("p", {
    className: "pf-prose",
    style: {
      margin: 0
    }
  }, "I make small, careful interfaces \u2014 the kind that feel like a room someone lives in rather than a form someone fills out. Ten years across product design, front-end and illustration."), /*#__PURE__*/React.createElement(Divider, null), /*#__PURE__*/React.createElement("p", {
    className: "pf-prose",
    style: {
      margin: "16px 0 0",
      color: "var(--text-muted)"
    }
  }, "Currently building design systems and slow tools. Previously: two startups, one studio, a great many sketchbooks.")), tab === "stats" && /*#__PURE__*/React.createElement(Panel, {
    title: "Stats",
    key: "stats",
    className: "pf-rise"
  }, /*#__PURE__*/React.createElement(StatRow, {
    glyph: "vital",
    label: "Years",
    value: 10
  }), /*#__PURE__*/React.createElement(StatRow, {
    glyph: "mana",
    label: "Shipped",
    value: 38
  }), /*#__PURE__*/React.createElement(StatRow, {
    glyph: "arcane",
    label: "Systems",
    value: 6,
    tone: "info"
  }), /*#__PURE__*/React.createElement(StatRow, {
    glyph: "might",
    label: "Talks",
    value: 12
  })), tab === "elsewhere" && /*#__PURE__*/React.createElement(Panel, {
    title: "Elsewhere",
    key: "elsewhere",
    className: "pf-rise"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Read the journal"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Sketchbook archive"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Code, mostly unfinished")), /*#__PURE__*/React.createElement(Divider, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--sp-3)",
      flexWrap: "wrap",
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(TagChip, {
    tone: "gold",
    plain: true
  }, "Open to work"), /*#__PURE__*/React.createElement(TagChip, {
    plain: true
  }, "Remote \xB7 CET")))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: 84,
      top: 150,
      zIndex: 15
    }
  }, /*#__PURE__*/React.createElement(ArtPlate, {
    note: "Full-height portrait",
    w: 300,
    h: 460,
    radius: "var(--r-lg)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 96,
      bottom: 66,
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement(Keycap, {
    label: "Back"
  }, "Esc")));
}
Object.assign(window, {
  LetterScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/LetterScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/RoomScreen.jsx
try { (() => {
const {
  NameTag,
  Keycap,
  ResourceBar,
  Icon
} = window.GrimoireDesignSystem_ffa386;

/** Artwork placeholder. The kit ships no imagery — the portfolio owner drops theirs in. */
function ArtPlate({
  note = "Artwork",
  w = "100%",
  h = 200,
  radius = "var(--r-md)",
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "pf-plate",
    style: {
      width: w,
      height: h,
      borderRadius: radius,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "pf-plate__mark"
  }), /*#__PURE__*/React.createElement("span", {
    className: "pf-plate__note"
  }, note));
}

/**
 * Home. Portfolio sections are arranged geographically as objects in the studio —
 * the reference's room-as-menu. Hover names a spot; click enters it.
 */
function RoomScreen({
  onGo
}) {
  const [hover, setHover] = React.useState(null);
  const spots = [{
    id: "works",
    glyph: "spellbook",
    label: "Selected Works",
    x: 27,
    y: 44
  }, {
    id: "craft",
    glyph: "cauldron",
    label: "Craft & Process",
    x: 65,
    y: 60
  }, {
    id: "tools",
    glyph: "gears",
    label: "Toolbox",
    x: 80,
    y: 36
  }, {
    id: "about",
    glyph: "candle",
    label: "About Me",
    x: 45,
    y: 26
  }, {
    id: "letter",
    glyph: "quill",
    label: "Send a Letter",
    x: 14,
    y: 64
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "pf-scene"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-motes"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-scrim-t"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-scrim-b"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-vignette"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-place"
  }, "The Studio"), /*#__PURE__*/React.createElement("div", {
    className: "pf-layer"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: "46%",
      top: "58%",
      transform: "translate(-50%,-50%)"
    }
  }, /*#__PURE__*/React.createElement(ArtPlate, {
    note: "Portrait / avatar art",
    w: 220,
    h: 320,
    radius: "var(--r-lg)"
  })), spots.map(s => /*#__PURE__*/React.createElement("button", {
    key: s.id,
    className: "pf-hotspot",
    style: {
      left: `${s.x}%`,
      top: `${s.y}%`
    },
    "aria-current": hover === s.id || undefined,
    onMouseEnter: () => setHover(s.id),
    onMouseLeave: () => setHover(null),
    onClick: () => onGo(s.id)
  }, /*#__PURE__*/React.createElement("span", {
    className: "pf-hotspot__ring"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pf-hotspot__glow"
  }), /*#__PURE__*/React.createElement(Icon, {
    name: s.glyph,
    size: 36
  })), /*#__PURE__*/React.createElement("span", {
    className: "pf-hotspot__tag"
  }, /*#__PURE__*/React.createElement(NameTag, {
    point: "up"
  }, s.label))))), /*#__PURE__*/React.createElement("div", {
    className: "pf-hud"
  }, /*#__PURE__*/React.createElement(ResourceBar, {
    kind: "vital",
    value: 4079,
    max: 4079
  }), /*#__PURE__*/React.createElement(ResourceBar, {
    kind: "mana",
    value: 2410,
    max: 4006
  })), /*#__PURE__*/React.createElement("div", {
    className: "pf-hint"
  }, /*#__PURE__*/React.createElement(Keycap, {
    label: "View Hint"
  }, "Ctrl")));
}
Object.assign(window, {
  ArtPlate,
  RoomScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/RoomScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/ToolboxScreen.jsx
try { (() => {
const {
  Panel,
  TitleBanner,
  TabStrip,
  SlotGrid,
  Slot,
  StatRow,
  Medallion,
  NameTag,
  Keycap,
  Icon
} = window.GrimoireDesignSystem_ffa386;
const PF_TOOLS = [{
  id: "figma",
  name: "Figma",
  glyph: "pentagram-rose",
  tab: "design",
  count: 6,
  note: "Primary design surface — components, variants, prototypes."
}, {
  id: "react",
  name: "React",
  glyph: "magic-swirl",
  tab: "code",
  count: 9,
  note: "Component-driven interfaces; hooks and suspense."
}, {
  id: "css",
  name: "CSS",
  glyph: "leaf-swirl",
  tab: "code",
  count: 9,
  note: "Tokens, grid, container queries, view transitions."
}, {
  id: "ts",
  name: "TypeScript",
  glyph: "stone-tablet",
  tab: "code",
  count: 7,
  note: "Typed contracts across the whole stack."
}, {
  id: "blender",
  name: "Blender",
  glyph: "orb-direction",
  tab: "craft",
  count: 4,
  note: "Stylised props and lighting studies."
}, {
  id: "after",
  name: "Motion",
  glyph: "fluffy-flame",
  tab: "craft",
  count: 5,
  note: "Timeline work: easing, sequencing, transitions."
}, {
  id: "ink",
  name: "Illustration",
  glyph: "quill-ink",
  tab: "craft",
  count: 6,
  note: "Ink and gouache; character and prop sketches."
}, {
  id: "words",
  name: "Writing",
  glyph: "scroll-unfurled",
  tab: "words",
  count: 8,
  note: "Case studies, release notes, documentation."
}, {
  id: "research",
  name: "Research",
  glyph: "owl",
  tab: "words",
  count: 5,
  note: "Interviews, diary studies, synthesis."
}, {
  id: "sqlite",
  name: "Data",
  glyph: "coins",
  tab: "code",
  count: 3,
  note: "Queries, dashboards, small pipelines."
}, {
  id: "sound",
  name: "Sound",
  glyph: "candle-light",
  tab: "craft",
  count: 2,
  note: "UI sound design and short loops."
}, {
  id: "teach",
  name: "Mentoring",
  glyph: "book-cover",
  tab: "words",
  count: 4,
  note: "Crit sessions, pairing, workshops."
}];

/** Toolbox — the reference's tabbed inventory: tab strip, padded slot grid, summary panel. */
function ToolboxScreen() {
  const [tab, setTab] = React.useState("all");
  const [sel, setSel] = React.useState("figma");
  const tabs = [{
    id: "all",
    glyph: "slab",
    label: "All Tools"
  }, {
    id: "design",
    glyph: "circle",
    label: "Design"
  }, {
    id: "code",
    glyph: "swirl",
    label: "Code"
  }, {
    id: "craft",
    glyph: "cauldron",
    label: "Craft"
  }, {
    id: "words",
    glyph: "quill",
    label: "Words"
  }];
  const shown = PF_TOOLS.filter(t => tab === "all" || t.tab === tab);
  const cur = PF_TOOLS.find(t => t.id === sel) || PF_TOOLS[0];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "pf-scene"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-vignette"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "var(--scrim-full)",
      backdropFilter: "var(--blur-scrim)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-title-slot"
  }, /*#__PURE__*/React.createElement(TitleBanner, {
    size: "sm"
  }, "Toolbox")), /*#__PURE__*/React.createElement("div", {
    className: "pf-left",
    style: {
      top: 150
    }
  }, /*#__PURE__*/React.createElement(Panel, {
    padding: "tight",
    corners: false,
    quiet: true,
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "coins",
    size: 26,
    tint: "var(--gold-200)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-stat-sm)",
      fontFamily: "var(--font-numeral)",
      color: "var(--gold-100)",
      letterSpacing: "var(--ls-numeral)"
    }
  }, "653400"))), /*#__PURE__*/React.createElement(Panel, {
    padding: "tight"
  }, /*#__PURE__*/React.createElement(StatRow, {
    glyph: "vital",
    label: "Care",
    value: 4079,
    size: "sm"
  }), /*#__PURE__*/React.createElement(StatRow, {
    glyph: "mana",
    label: "Craft",
    value: 4006,
    size: "sm"
  }), /*#__PURE__*/React.createElement(StatRow, {
    glyph: "arcane",
    label: "Taste",
    value: 5701,
    size: "sm"
  }), /*#__PURE__*/React.createElement(StatRow, {
    glyph: "might",
    label: "Speed",
    value: 9447,
    size: "sm"
  }), /*#__PURE__*/React.createElement(StatRow, {
    glyph: "ward",
    label: "Rigour",
    value: 440,
    size: "sm"
  }), /*#__PURE__*/React.createElement(StatRow, {
    glyph: "swift",
    label: "Range",
    value: 1041,
    size: "sm"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 402,
      top: 150,
      width: 630,
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement(Panel, {
    padding: "tight"
  }, /*#__PURE__*/React.createElement(TabStrip, {
    tabs: tabs,
    value: tab,
    onChange: setTab,
    pageLabel: tabs.find(t => t.id === tab).label,
    pageKeys: ["Q", "E"]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      display: "grid",
      justifyItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12,
      minHeight: 34
    }
  }, /*#__PURE__*/React.createElement(NameTag, null, cur.name)), /*#__PURE__*/React.createElement(SlotGrid, {
    columns: 6,
    minCells: 18
  }, shown.map(t => /*#__PURE__*/React.createElement(Slot, {
    key: t.id,
    glyph: t.glyph,
    count: t.count,
    label: t.name,
    selected: t.id === sel,
    onClick: () => setSel(t.id)
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "pf-right",
    style: {
      top: 150,
      width: 300
    }
  }, /*#__PURE__*/React.createElement(Panel, {
    title: "Tool Summary",
    padding: "tight"
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: "var(--type-body)",
      color: "var(--text-info)"
    }
  }, cur.note), /*#__PURE__*/React.createElement("div", {
    className: "pf-caps",
    style: {
      marginTop: 20
    }
  }, "Years"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: "var(--type-stat)",
      fontFamily: "var(--font-numeral)",
      color: "var(--text-body)",
      marginTop: 4
    }
  }, cur.count))), /*#__PURE__*/React.createElement("div", {
    className: "pf-keys"
  }, /*#__PURE__*/React.createElement(Keycap, {
    label: "View Details",
    reverse: true,
    wide: true
  }, "Tab"), /*#__PURE__*/React.createElement(Keycap, {
    label: "Use Tool",
    reverse: true,
    wide: true
  }, "Space")));
}
Object.assign(window, {
  ToolboxScreen,
  PF_TOOLS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/ToolboxScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/WorksScreen.jsx
try { (() => {
const {
  Slot,
  Keycap,
  TagChip,
  Icon
} = window.GrimoireDesignSystem_ffa386;

/** Project detail — the reference's creature sheet: art, prose, spec column, filmstrip. */
function WorksScreen({
  project,
  projects,
  onSelect
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "pf-scene pf-scene--arcane"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-motes"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-vignette"
  }), /*#__PURE__*/React.createElement("h1", {
    key: project.id,
    className: "pf-rise",
    style: {
      position: "absolute",
      top: 84,
      left: 0,
      right: 0,
      textAlign: "center",
      font: "var(--type-display)",
      color: "var(--text-title)",
      textShadow: "var(--glow-text-gold)",
      zIndex: 20
    }
  }, project.name), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 84,
      top: 178,
      zIndex: 15
    }
  }, /*#__PURE__*/React.createElement(ArtPlate, {
    note: `${project.name} — cover art`,
    w: 320,
    h: 320,
    radius: "var(--r-lg)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 452,
      top: 184,
      width: 400,
      zIndex: 15
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "pf-prose",
    style: {
      margin: 0
    }
  }, project.blurb), /*#__PURE__*/React.createElement("div", {
    className: "pf-caps",
    style: {
      margin: "24px 0 10px"
    }
  }, "Highlights"), /*#__PURE__*/React.createElement("div", {
    className: "pf-prose",
    style: {
      color: "var(--text-muted)"
    }
  }, project.highlights.map(h => /*#__PURE__*/React.createElement("div", {
    key: h,
    style: {
      marginBottom: 4
    }
  }, "\u2013 ", h))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--sp-3)",
      flexWrap: "wrap",
      marginTop: 20
    }
  }, project.tags.map(t => /*#__PURE__*/React.createElement(TagChip, {
    key: t,
    plain: true
  }, t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: 84,
      top: 184,
      width: 296,
      zIndex: 15,
      paddingLeft: 26,
      borderLeft: "1px solid var(--border-quiet)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "pf-spec"
  }, project.spec.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.k
  }, /*#__PURE__*/React.createElement("b", null, s.k, " : "), s.v))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20,
      font: "var(--type-body)",
      color: "var(--text-title)"
    }
  }, project.role)), /*#__PURE__*/React.createElement("div", {
    className: "pf-scrim-b"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pf-filmstrip"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--sp-4)"
    }
  }, projects.map(p => /*#__PURE__*/React.createElement(Slot, {
    key: p.id,
    size: "lg",
    glyph: p.glyph,
    label: p.name,
    ornate: p.id === project.id,
    selected: p.id === project.id,
    onClick: () => onSelect(p.id)
  })))), /*#__PURE__*/React.createElement("div", {
    className: "pf-keys"
  }, /*#__PURE__*/React.createElement(Keycap, {
    label: "Select Work",
    reverse: true,
    wide: true
  }, "Space"), /*#__PURE__*/React.createElement(Keycap, {
    label: "Case Study",
    reverse: true,
    wide: true
  }, "Tab")));
}
Object.assign(window, {
  WorksScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/WorksScreen.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.TagChip = __ds_scope.TagChip;

__ds_ns.RadialGauge = __ds_scope.RadialGauge;

__ds_ns.ResourceBar = __ds_scope.ResourceBar;

__ds_ns.StatRow = __ds_scope.StatRow;

__ds_ns.TriRadar = __ds_scope.TriRadar;

__ds_ns.Keycap = __ds_scope.Keycap;

__ds_ns.NameTag = __ds_scope.NameTag;

__ds_ns.GLYPHS = __ds_scope.GLYPHS;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Medallion = __ds_scope.Medallion;

__ds_ns.Slot = __ds_scope.Slot;

__ds_ns.SlotGrid = __ds_scope.SlotGrid;

__ds_ns.Cluster = __ds_scope.Cluster;

__ds_ns.Container = __ds_scope.Container;

__ds_ns.Grid = __ds_scope.Grid;

__ds_ns.Shell = __ds_scope.Shell;

__ds_ns.Split = __ds_scope.Split;

__ds_ns.Stack = __ds_scope.Stack;

__ds_ns.ActionBar = __ds_scope.ActionBar;

__ds_ns.MenuItem = __ds_scope.MenuItem;

__ds_ns.MenuList = __ds_scope.MenuList;

__ds_ns.MenuSection = __ds_scope.MenuSection;

__ds_ns.TabStrip = __ds_scope.TabStrip;

__ds_ns.Divider = __ds_scope.Divider;

__ds_ns.Panel = __ds_scope.Panel;

__ds_ns.RibbonHeading = __ds_scope.RibbonHeading;

__ds_ns.TitleBanner = __ds_scope.TitleBanner;

})();
