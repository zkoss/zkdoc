---
title: Customizing Marble
description: "Customize Marble with CSS: override its brand color seed, tune the compact density values, and restyle single components with component theme variables."
permalink: /zk_style_customization_guide/marble_theme
toc: true
---

{% include supported-since.html version="11.0.0" %}

To set up Marble, including its brand color presets, density, dark color scheme and utility classes, see [Marble Theme](/zk_dev_ref/theming_and_styling/marble_theme). This page covers the CSS you write yourself.

# CSS Variables Compatibility Note

The [CSS Variables](/zk_style_customization_guide/css_variables) page (since 10.3.0) describes the variables of the IceBlue theme. Variable names used in its examples are not guaranteed to exist in Marble, so the overrides shown there may have no effect. For Marble, use the [Brand Color](#brand-color), [Density](#density) and [Component Theme Variables](#component-theme-variables) sections below.

---

# Brand Color

For the brand color settings, the built-in presets and the runtime API, see [Brand Color](/zk_dev_ref/theming_and_styling/marble_theme#brand-color). This page covers CSS overrides.

## Custom CSS (Loaded After the Theme)

Override the seed in a CSS file that is loaded after the theme CSS:

```css
/* custom-brand.css */
:root {
    --zk-color-primary: #6a1b9a;   /* your brand color; everything else derives */
}
```

Load it for the whole application in `zk.xml`:

```xml
<desktop-config>
    <theme-uri>/css/custom-brand.css</theme-uri>
</desktop-config>
```

Or on one page:

```xml
<?link rel="stylesheet" type="text/css" href="/css/custom-brand.css"?>
```

A [preset](/zk_dev_ref/theming_and_styling/marble_theme#precedence) (`data-brand`) overrides this rule, so use this option only when you do not also set a preset.

For a fuller rebrand, override the other seeds too. Each one re-derives its own container colors. Setting `--zk-color-secondary` stops it from being derived from the primary color:

```css
:root {
    --zk-color-primary:   #6a1b9a;   /* brand purple */
    --zk-color-secondary: #00897b;   /* independent second color */
    --zk-color-error:     #c62828;
    --zk-color-warning:   #ef6c00;
}
```

If one derived color is not quite right for your brand, set it directly. The others still derive from the seed:

```css
:root {
    --zk-color-primary: #6a1b9a;
    --zk-color-primary-container: #ede7f6;   /* pin just this one */
}
```

## What Is Not Re-tinted

- **Neutral surfaces:** the `--zk-color-surface*` colors keep Marble's own light, cool tint. They do not follow the brand color.
- **Status colors:** `--zk-color-status-success`, `-warning`, `-error`, `-info` and `-neutral` are a separate palette (success is always green, and so on). They do not follow the brand color.

Override them directly if you need to.

## Light Brand Colors

**⚠ Contrast Warning**

`--zk-color-on-primary` (the text color on filled primary surfaces, such as the default button) is always **white**, and the default button uses the brand color as is. If you set a light brand color, for example yellow `#ffd400`, the white text falls below the WCAG AA contrast ratio (4.5:1).

Choose one of these:

1. **Pick a medium or dark brand color.** The built-in presets (blue, slate, copper) all work.
2. **Override `--zk-color-on-primary` with a dark color** in your CSS:

   ```css
   :root {
       --zk-color-primary: #ffd400;      /* light yellow */
       --zk-color-on-primary: #1a1a1a;   /* dark text */
   }
   ```

3. **Paint the buttons with `z-bg-primary`**, which darkens a light brand color enough for white text (see [Filled Background Classes](/zk_dev_ref/theming_and_styling/marble_theme#filled-background-classes)).

ZK does not choose white or black text automatically. This is intentional.

---

# Density

For the density settings and the compact values, see [Density](/zk_dev_ref/theming_and_styling/marble_theme#density). This page covers how to tune those values and which sizes stay fixed.

## Tuning the Values

To change the compact values, write your own `html[data-density="compact"]` rule and set any token from the [Compact Values](/zk_dev_ref/theming_and_styling/marble_theme#compact-values) table. This selector is more specific than Marble's own rule, so it wins regardless of the loading order:

```css
html[data-density="compact"] {
    --zk-button-height: 28px;
}
```

You can also adjust a single size without touching the rest, for example `--zk-toolbar-height: 40px;`.

## Intentionally Not Scaled

The minimum height of a textarea (`textarea.z-textbox`) is a fixed `80px`, not a density token, so it stays the same in compact mode. Set it with your own rule on `textarea.z-textbox` if you need a different height.

---

# Component Theme Variables

To restyle one kind of component without forking the theme or adding `!important`, override that component's theme variables. Each themed component reads a small set of CSS custom properties named `--zk-<component>-*`, such as `--zk-button-bg` and `--zk-button-radius`.

## Whole Application

Set the variables on `:root` in a stylesheet that is loaded **after** the theme CSS (for example, through a `theme-uri` in `zk.xml`):

```css
:root {
    --zk-button-radius: 9999px;   /* every button becomes a pill */
    --zk-button-bg: #6750a4;
}
```

The theme declares its defaults on `:root` too, so a stylesheet loaded before the theme CSS loses. If you cannot control the loading order, use a more specific selector such as `html:root`.

## One Region

Variables inherit, so setting them on a container restyles only the components inside it. Loading order does not matter here:

```xml
<div style="--zk-button-radius:9999px; --zk-button-bg:#6750a4; --zk-button-fg:#fff">
    <button label="Pill"/>          <!-- restyled -->
</div>
<button label="Default"/>           <!-- not inside the div, unchanged -->
```

## Rules

- **Override the component variable, not a global token, for a region.** For example, to recolor the buttons in one region, set `--zk-button-bg` on the container. Setting `--zk-color-primary` on the container does not change them, because the component defaults are resolved once on `:root`.
- **Typography is global.** Font size, weight and line height come from the shared type scale, not from component variables.
- **Finding the variables:** the defaults are declared on `:root`, so you can see which `--zk-<component>-*` variables a component reads by inspecting it in your browser's developer tools.
