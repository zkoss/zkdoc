---
title: "Theme Pack Themes with IceBlue CSS Variables"
toc: true
---

{% include supported-since.html version="11.0.0" %}

ZK 11 uses Marble as its default theme. If your application keeps IceBlue and you want the look of a ZK Theme Pack theme, you can reproduce that look with IceBlue CSS variables instead of a LESS build. This page gives the values for the 23 Theme Pack themes that are based on IceBlue. Classic is not part of the Theme Pack and is not covered here.

# How the Themes Work

Each Theme Pack theme is IceBlue plus a `:root` block of `--zk-*` variables. The block overrides the IceBlue values for the variables it names, and every other variable keeps its IceBlue value. Load the block in a CSS file, and the page renders in that theme's colors.

Some palette variables are helper names that exist only inside the palette. For example, `--zk-primary2` is set by Cheese and Wine, Material, and Winter Spring, and other variables in the same block refer to it. Keep every line of a block, including these helper names.

# Apply a Theme

1. Keep IceBlue as the base theme. Add the `org.zkoss.theme:iceblue` dependency that matches your ZK version, and select it in `WEB-INF/zk.xml`. See [Keep IceBlue in ZK 11]({{site.baseurl}}/zk_dev_ref/upgrade_tips/version_upgrade#keep-iceblue-in-zk-11).

2. Create a CSS file that contains the `:root` block of the theme you want, for example `css/amber-theme.css`. Copy the block from the theme section below.

3. Register the file as an extra theme stylesheet, as described in [CSS Variables]({{site.baseurl}}/zk_style_customization_guide/css_variables):

   ```xml
   <desktop-config>
       <theme-uri>/css/amber-theme.css</theme-uri>
   </desktop-config>
   ```

4. Use one theme block per application. To let users switch between themes, see [Switching Themes]({{site.baseurl}}/zk_dev_ref/theming_and_styling/switching_themes).

5. (Optional) For a dark theme, such as Amber or Ruby, also register the dark image stylesheet. See [Dark Images for Dark Themes](#dark-images-for-dark-themes).

# Dark Images for Dark Themes

Ten dark themes also set three image paths in their palette `.less` source. The theme build writes these paths into IceBlue's compiled CSS as fixed URLs, so a CSS variable cannot switch them to the dark images. The color blocks on this page therefore use the light IceBlue images.

| Themes | Image in the Theme Pack | IceBlue image used with these blocks |
|---|---|---|
| Amber, Aquamarine, Cardinal, Emerald, Montana, Mysterious Green, Ruby, Space Black, Violet, Zen | Slider ticks: `zul/img/slider/scale-ticks-dark.png` | `zul/img/slider/scale-ticks.png` |
| Same themes | Loading indicator: `zul/img/misc/progress-dark-32.gif` and `progress-dark-72.gif` | `zul/img/misc/progress-32.gif` and `progress-72.gif` |

The progress meter animation is not part of the palette settings, so it stays the same in every theme.

## Restore the Dark Images

The IceBlue jar also contains the dark versions of these images. A second stylesheet with plain CSS rules points the same selectors to those files. Load it only for the dark themes, after the theme's color file:

```css
.z-slider-scale.z-slider-horizontal {
    background-image: url("../zkau/web/iceblue/zul/img/slider/scale-ticks-dark.png");
}
.z-apply-loading-icon,
.z-renderdefer {
    background-image: url("../zkau/web/iceblue/zul/img/misc/progress-dark-32.gif");
}
.z-loading-icon,
.z-listbox-loading,
.z-tree-loading,
.z-grid-loading {
    background-image: url("../zkau/web/iceblue/zul/img/misc/progress-dark-72.gif");
}
```

Register it as a second `<theme-uri>`, after the color file:

```xml
<desktop-config>
    <theme-uri>/css/amber-theme.css</theme-uri>
    <theme-uri>/css/dark-images.css</theme-uri>
</desktop-config>
```

These rules cover every IceBlue 11.0.0-Beta rule that references the three light images. The `url()` paths are relative to the CSS file. The example assumes that `dark-images.css` sits one folder below the web application root, for example `/css/dark-images.css`, and that ZK's update servlet is mapped to `/zkau`, the default. The paths resolve to the dark files of the IceBlue jar under `/zkau/web/iceblue/`. If your CSS file is in another folder, or the servlet is mapped to another path, change the `../zkau` prefix so that it reaches the servlet from the CSS file's location.

# Lite themes

## Poppy

```css
:root {
    --zk-text-color-active: #FB6161;
    --zk-color-primary: #FB6161;
    --zk-color-primary-dark: #A90404;
    --zk-color-primary-light: #FB8080;
    --zk-color-primary-lighter: #FFF2F2;
    --zk-color-accent: #50B7FF;
    --zk-color-accent3: #2F3B72;
    --zk-color-background-subtle: #F4F4F4;
}
```

## Marigold

```css
:root {
    --zk-text-color-active: #FFA706;
    --zk-color-primary: #FFA706;
    --zk-color-primary-dark: #D08700;
    --zk-color-primary-light: #FFB837;
    --zk-color-primary-lighter: #FFEFD1;
    --zk-color-accent: #13ACFF;
    --zk-color-accent3: #0B456A;
    --zk-color-background-subtle: #F4F4F4;
}
```

## Olive

```css
:root {
    --zk-text-color-active: #8AC73F;
    --zk-color-primary: #8AC73F;
    --zk-color-primary-dark: #6EA22F;
    --zk-color-primary-light: #A1D265;
    --zk-color-primary-lighter: #E6F8CF;
    --zk-color-accent: #3DC6E9;
    --zk-color-accent3: #1A4B52;
    --zk-color-background-subtle: #F6F9F2;
}
```

## Aurora

```css
:root {
    --zk-text-color-active: #15CAB4;
    --zk-color-primary: #15CAB4;
    --zk-color-primary-dark: #10A190;
    --zk-color-primary-light: #2FE9D2;
    --zk-color-primary-lighter: #D2FAF6;
    --zk-color-accent: #FF8A0A;
    --zk-color-accent3: #3C273B;
    --zk-color-background-subtle: #F4F4F4;
}
```

## Lavender

```css
:root {
    --zk-text-color-active: #9F1ABF;
    --zk-color-primary: #9F1ABF;
    --zk-color-primary-dark: #7F1498;
    --zk-color-primary-light: #C030E2;
    --zk-color-primary-lighter: #F5E7FB;
    --zk-color-accent: #F9B000;
    --zk-color-accent3: #254A5D;
    --zk-color-background-subtle: #F8F4F9;
}
```

# Dark themes

## Ruby

This is a dark theme. Its slider ticks and loading indicator use the light IceBlue images unless you also load the dark image stylesheet; see [Dark Images for Dark Themes](#dark-images-for-dark-themes).

```css
:root {
    --zk-text-color-default: rgba(255, 255, 255, 0.9);
    --zk-text-color-light: rgba(255, 255, 255, 0.68);
    --zk-text-color-lighter: rgba(255, 255, 255, 0.24);
    --zk-text-color-active: #FB6161;
    --zk-color-primary: #FB6161;
    --zk-color-primary-dark: #A90404;
    --zk-color-primary-light: #FB8080;
    --zk-color-primary-lighter: #512D2E;
    --zk-color-accent: #3DC6E9;
    --zk-color-accent3: #E8F1F6;
    --zk-color-background-subtle: #454545;
    --zk-color-background-base: #2F2F2F;
    --zk-color-grey-dark: #767676;
    --zk-color-grey-light: #4E4E4E;
    --zk-color-grey-lighter: #404040;
    --zk-input-background-color: #262626;
    --zk-mask-background-color: #151515;
    --zk-mesh-outer-background-color: #151515;
    --zk-popup-background-color: #454545;
    --zk-tooltip-color: #000000;
    --zk-notification-info-background-color: #34373B;
    --zk-notification-warning-background-color: #34373B;
    --zk-notification-error-background-color: #34373B;
}
```

## Amber

This is a dark theme. Its slider ticks and loading indicator use the light IceBlue images unless you also load the dark image stylesheet; see [Dark Images for Dark Themes](#dark-images-for-dark-themes).

```css
:root {
    --zk-text-color-default: rgba(255, 255, 255, 0.9);
    --zk-text-color-light: rgba(255, 255, 255, 0.68);
    --zk-text-color-lighter: rgba(255, 255, 255, 0.24);
    --zk-text-color-active: #FFA706;
    --zk-color-primary: #FFA706;
    --zk-color-primary-dark: #D08700;
    --zk-color-primary-light: #FFB837;
    --zk-color-primary-lighter: #58431B;
    --zk-color-accent: #13ACFF;
    --zk-color-accent3: #B8CBD7;
    --zk-color-background-subtle: #454545;
    --zk-color-background-base: #2F2F2F;
    --zk-color-grey-dark: #767676;
    --zk-color-grey-light: #4E4E4E;
    --zk-color-grey-lighter: #404040;
    --zk-input-background-color: #262626;
    --zk-mask-background-color: #151515;
    --zk-mesh-outer-background-color: #151515;
    --zk-popup-background-color: #454545;
    --zk-tooltip-color: #000000;
    --zk-notification-info-background-color: #34373B;
    --zk-notification-warning-background-color: #34373B;
    --zk-notification-error-background-color: #34373B;
}
```

## Emerald

This is a dark theme. Its slider ticks and loading indicator use the light IceBlue images unless you also load the dark image stylesheet; see [Dark Images for Dark Themes](#dark-images-for-dark-themes).

```css
:root {
    --zk-text-color-default: rgba(255, 255, 255, 0.9);
    --zk-text-color-light: rgba(255, 255, 255, 0.68);
    --zk-text-color-lighter: rgba(255, 255, 255, 0.24);
    --zk-text-color-active: #8AC73F;
    --zk-color-primary: #8AC73F;
    --zk-color-primary-dark: #6EA22F;
    --zk-color-primary-light: #A1D265;
    --zk-color-primary-lighter: #364225;
    --zk-color-accent: #13ACFF;
    --zk-color-accent3: #D6FAFF;
    --zk-color-background-subtle: #3C3E39;
    --zk-color-background-base: #2F2F2F;
    --zk-color-grey-dark: #767676;
    --zk-color-grey-light: #4E4E4E;
    --zk-color-grey-lighter: #404040;
    --zk-input-background-color: #262626;
    --zk-mask-background-color: #151515;
    --zk-mesh-outer-background-color: #151515;
    --zk-popup-background-color: #454545;
    --zk-tooltip-color: #000000;
    --zk-notification-info-background-color: #34373B;
    --zk-notification-warning-background-color: #34373B;
    --zk-notification-error-background-color: #34373B;
}
```

## Aquamarine

This is a dark theme. Its slider ticks and loading indicator use the light IceBlue images unless you also load the dark image stylesheet; see [Dark Images for Dark Themes](#dark-images-for-dark-themes).

```css
:root {
    --zk-text-color-default: rgba(255, 255, 255, 0.9);
    --zk-text-color-light: rgba(255, 255, 255, 0.68);
    --zk-text-color-lighter: rgba(255, 255, 255, 0.24);
    --zk-text-color-active: #15CAB4;
    --zk-color-primary: #15CAB4;
    --zk-color-primary-dark: #10A190;
    --zk-color-primary-light: #2FE9D2;
    --zk-color-primary-lighter: #3B514F;
    --zk-color-accent: #FF8A0A;
    --zk-color-accent3: #F1D5EF;
    --zk-color-background-subtle: #454545;
    --zk-color-background-base: #2F2F2F;
    --zk-color-grey-dark: #767676;
    --zk-color-grey-light: #4E4E4E;
    --zk-color-grey-lighter: #404040;
    --zk-input-background-color: #262626;
    --zk-mask-background-color: #151515;
    --zk-mesh-outer-background-color: #151515;
    --zk-popup-background-color: #454545;
    --zk-tooltip-color: #000000;
    --zk-notification-info-background-color: #34373B;
    --zk-notification-warning-background-color: #34373B;
    --zk-notification-error-background-color: #34373B;
}
```

## Montana

This is a dark theme. Its slider ticks and loading indicator use the light IceBlue images unless you also load the dark image stylesheet; see [Dark Images for Dark Themes](#dark-images-for-dark-themes).

```css
:root {
    --zk-text-color-default: rgba(255, 255, 255, 0.9);
    --zk-text-color-light: rgba(255, 255, 255, 0.68);
    --zk-text-color-lighter: rgba(255, 255, 255, 0.24);
    --zk-color-primary-lighter: #314758;
    --zk-color-accent3: #D2B3D7;
    --zk-color-background-subtle: #42464A;
    --zk-color-background-base: #2F2F2F;
    --zk-color-grey-dark: #767676;
    --zk-color-grey-light: #4E4E4E;
    --zk-color-grey-lighter: #404040;
    --zk-input-background-color: #262626;
    --zk-mask-background-color: #151515;
    --zk-mesh-outer-background-color: #151515;
    --zk-popup-background-color: #454545;
    --zk-tooltip-color: #000000;
    --zk-notification-info-background-color: #34373B;
    --zk-notification-warning-background-color: #34373B;
    --zk-notification-error-background-color: #34373B;
}
```

## Violet

This is a dark theme. Its slider ticks and loading indicator use the light IceBlue images unless you also load the dark image stylesheet; see [Dark Images for Dark Themes](#dark-images-for-dark-themes).

```css
:root {
    --zk-text-color-default: rgba(255, 255, 255, 0.9);
    --zk-text-color-light: rgba(255, 255, 255, 0.68);
    --zk-text-color-lighter: rgba(255, 255, 255, 0.24);
    --zk-text-color-active: #9F1ABF;
    --zk-color-primary: #9F1ABF;
    --zk-color-primary-dark: #7F1498;
    --zk-color-primary-light: #C030E2;
    --zk-color-primary-lighter: #4C3456;
    --zk-color-accent: #F9B000;
    --zk-color-accent3: #ADDFF8;
    --zk-color-background-subtle: #4F4C50;
    --zk-color-background-base: #2F2F2F;
    --zk-color-grey-dark: #767676;
    --zk-color-grey-light: #4E4E4E;
    --zk-color-grey-lighter: #404040;
    --zk-input-background-color: #262626;
    --zk-mask-background-color: #151515;
    --zk-mesh-outer-background-color: #151515;
    --zk-popup-background-color: #454545;
    --zk-tooltip-color: #000000;
    --zk-notification-info-background-color: #34373B;
    --zk-notification-warning-background-color: #34373B;
    --zk-notification-error-background-color: #34373B;
}
```

# Mix-and-match themes

## Cheese and Wine

```css
:root {
    --zk-text-color-active: #7E468D;
    --zk-color-primary: #7E468D;
    --zk-color-primary-dark: #643870;
    --zk-color-primary-light: #9E5FAF;
    --zk-color-primary-lighter: #F5E7FB;
    --zk-color-accent: #7E468D;
    --zk-color-accent3: #0A99A1;
    --zk-color-background-subtle: #54335D;
    --zk-container-header-color: #FFFFFF;
    --zk-container-button-color: #FFFFFF;
    --zk-container-button-hover-color: rgba(255, 255, 255, 0.9);
    --zk-input-focus-border-color: #7E468D;
    --zk-primary2: #F19110;
    --zk-primary-dark2: #C2740B;
    --zk-primary-light2: #F3A63F;
    --zk-checked-accent-color: var(--zk-primary2);
    --zk-checkbox-hover-border-color: var(--zk-primary2);
    --zk-chosenbox-item-border-color: var(--zk-primary-dark2);
    --zk-chosenbox-item-background-color: var(--zk-primary2);
    --zk-chosenbox-item-focus-background-color: var(--zk-primary-dark2);
    --zk-chosenbox-create-icon-color: var(--zk-primary2);
    --zk-button-background-color: var(--zk-primary2);
    --zk-button-hover-background-color: var(--zk-primary-light2);
    --zk-button-focus-background-color: var(--zk-primary2);
    --zk-button-active-background-color: var(--zk-primary-dark2);
    --zk-button-separator-border-color: var(--zk-primary-dark2);
    --zk-toolbar-button-checked-background-color: var(--zk-primary2);
    --zk-slider-area-background-color: var(--zk-primary2);
    --zk-progressmeter-background-color: var(--zk-primary2);
    --zk-calendar-selected-background-color: var(--zk-primary2);
    --zk-calendar-selected-hover-background-color: var(--zk-primary2);
    --zk-menu-item-active-background-color: var(--zk-primary2);
    --zk-menu-popup-item-active-background-color: var(--zk-primary2);
    --zk-borderlayout-collapsed-icon-color: rgba(255, 255, 255, 0.68);
    --zk-borderlayout-collapsed-icon-hover-color: var(--zk-text-color-light);
    --zk-splitter-button-text-color: rgba(255, 255, 255, 0.24);
    --zk-splitter-button-text-hover-color: var(--zk-text-color-lighter);
    --zk-container-border-color: #767676;
    --zk-splitter-border-color: #4E4E4E;
}
```

## Winter Spring

```css
:root {
    --zk-text-color-active: #A5BFCD;
    --zk-color-primary: #A5BFCD;
    --zk-color-primary-dark: #759DB2;
    --zk-color-primary-light: #B7CBD7;
    --zk-color-primary-lighter: #D6E9F5;
    --zk-color-accent: #A5BFCD;
    --zk-color-accent3: #7D8291;
    --zk-color-background-subtle: #7D8291;
    --zk-container-header-color: #FFFFFF;
    --zk-container-button-color: #FFFFFF;
    --zk-container-button-hover-color: rgba(255, 255, 255, 0.9);
    --zk-input-focus-border-color: #A5BFCD;
    --zk-primary2: #0CD17D;
    --zk-primary-dark2: #09A764;
    --zk-primary-light2: #3CE49C;
    --zk-checked-accent-color: var(--zk-primary2);
    --zk-checkbox-hover-border-color: var(--zk-primary2);
    --zk-chosenbox-item-border-color: var(--zk-primary-dark2);
    --zk-chosenbox-item-background-color: var(--zk-primary2);
    --zk-chosenbox-item-focus-background-color: var(--zk-primary-dark2);
    --zk-chosenbox-create-icon-color: var(--zk-primary2);
    --zk-button-background-color: var(--zk-primary2);
    --zk-button-hover-background-color: var(--zk-primary-light2);
    --zk-button-focus-background-color: var(--zk-primary2);
    --zk-button-active-background-color: var(--zk-primary-dark2);
    --zk-button-separator-border-color: var(--zk-primary-dark2);
    --zk-toolbar-button-checked-background-color: var(--zk-primary2);
    --zk-slider-area-background-color: var(--zk-primary2);
    --zk-progressmeter-background-color: var(--zk-primary2);
    --zk-calendar-selected-background-color: var(--zk-primary2);
    --zk-calendar-selected-hover-background-color: var(--zk-primary2);
    --zk-menu-item-active-background-color: var(--zk-primary2);
    --zk-menu-popup-item-active-background-color: var(--zk-primary2);
}
```

## Blueberry and Raspberry

```css
:root {
    --zk-text-color-active: #FF5F59;
    --zk-color-primary: #FF5F59;
    --zk-color-primary-dark: #FE1C14;
    --zk-color-primary-light: #FF7F7A;
    --zk-color-primary-lighter: #DEF4FD;
    --zk-color-accent: #1CA5B8;
    --zk-color-accent3: #005075;
    --zk-color-background-subtle: #F4F4F4;
    --zk-mesh-title-color: #FFFFFF;
    --zk-mesh-title-background-color: #1CA5B8;
    --zk-mesh-title-hover-background-color: #30CADF;
    --zk-mesh-title-active-background-color: #168393;
    --zk-mesh-title-border-color: #168393;
    --zk-tabbox-tabs-background-color: #1CA5B8;
    --zk-tabbox-tab-color: #FFFFFF;
    --zk-tabbox-tab-hover-color: rgba(255, 255, 255, 0.9);
    --zk-tabbox-tab-button-color: #FFFFFF;
    --zk-tabbox-tab-button-hover-color: #FFFFFF;
    --zk-tabbox-scroll-icon-color: #FFFFFF;
    --zk-tabbox-scroll-icon-hover-color: rgba(255, 255, 255, 0.9);
    --zk-tabbox-tab-background-color: #1CA5B8;
    --zk-tabbox-selected-background-color: #1CA5B8;
    --zk-tabbox-tab-hover-background-color: #30CADF;
    --zk-tabbox-selected-hover-background-color: #30CADF;
    --zk-tabbox-selected-color: #FFFFFF;
    --zk-borderlayout-header-color: #1CA5B8;
    --zk-menu-item-color: #1CA5B8;
    --zk-nav-color: #1CA5B8;
    --zk-nav-hover-color: #168393;
}
```

## Macaron

```css
:root {
    --zk-text-color-active: #F25C05;
    --zk-color-primary: #F25C05;
    --zk-color-primary-dark: #D74F00;
    --zk-color-primary-light: #FA7A30;
    --zk-color-primary-lighter: #DEF3F0;
    --zk-color-accent: #F2B705;
    --zk-color-accent3: #005075;
    --zk-color-background-subtle: #F4F4F4;
    --zk-mesh-title-color: rgba(0, 0, 0, 0.57);
    --zk-mesh-title-background-color: #D6F1ED;
    --zk-mesh-title-hover-background-color: #DEF3F0;
    --zk-mesh-title-active-background-color: #92D9CF;
    --zk-mesh-title-border-color: #92D9CF;
    --zk-tabbox-tabs-background-color: #D6F1ED;
    --zk-tabbox-tab-color: rgba(0, 0, 0, 0.57);
    --zk-tabbox-tab-button-color: rgba(0, 0, 0, 0.57);
    --zk-tabbox-scroll-icon-color: rgba(0, 0, 0, 0.57);
    --zk-tabbox-tab-background-color: #D6F1ED;
    --zk-tabbox-selected-background-color: #D6F1ED;
    --zk-tabbox-tab-hover-background-color: #DEF3F0;
    --zk-tabbox-selected-hover-background-color: #DEF3F0;
    --zk-tabbox-selected-color: rgba(0, 0, 0, 0.57);
    --zk-borderlayout-header-color: rgba(0, 0, 0, 0.57);
    --zk-groupbox-header-color: rgba(0, 0, 0, 0.57);
    --zk-menu-item-color: rgba(0, 0, 0, 0.57);
    --zk-nav-color: rgba(0, 0, 0, 0.57);
    --zk-toolbar-button-color: rgba(0, 0, 0, 0.57);
}
```

## Deep Sea

```css
:root {
    --zk-text-color-active: #0CAFAC;
    --zk-color-primary: #0CAFAC;
    --zk-color-primary-dark: #098C89;
    --zk-color-primary-light: #0FCDC9;
    --zk-color-primary-lighter: #CDEBF6;
    --zk-color-accent: #139FD4;
    --zk-color-accent3: #005075;
    --zk-color-background-subtle: #266787;
    --zk-container-header-color: #FFFFFF;
    --zk-container-button-color: #FFFFFF;
    --zk-container-button-hover-color: rgba(255, 255, 255, 0.9);
    --zk-mesh-title-color: rgba(0, 0, 0, 0.57);
    --zk-mesh-title-background-color: #ECECEC;
    --zk-mesh-title-hover-background-color: #EFEFEF;
    --zk-mesh-title-active-background-color: #BCBCBC;
    --zk-mesh-title-border-color: #BCBCBC;
    --zk-tabbox-tabs-background-color: #ECECEC;
    --zk-tabbox-tab-color: rgba(0, 0, 0, 0.57);
    --zk-tabbox-tab-button-color: rgba(0, 0, 0, 0.57);
    --zk-tabbox-scroll-icon-color: rgba(0, 0, 0, 0.57);
    --zk-tabbox-tab-background-color: #ECECEC;
    --zk-tabbox-selected-background-color: #ECECEC;
    --zk-tabbox-tab-hover-background-color: #EFEFEF;
    --zk-tabbox-selected-hover-background-color: #EFEFEF;
    --zk-tabbox-selected-color: rgba(0, 0, 0, 0.57);
    --zk-borderlayout-header-color: rgba(0, 0, 0, 0.57);
    --zk-groupbox-header-color: rgba(0, 0, 0, 0.57);
    --zk-menu-item-color: rgba(0, 0, 0, 0.57);
    --zk-nav-color: rgba(0, 0, 0, 0.57);
    --zk-toolbar-button-color: rgba(0, 0, 0, 0.57);
    --zk-borderlayout-collapsed-icon-color: rgba(255, 255, 255, 0.68);
    --zk-borderlayout-collapsed-icon-hover-color: var(--zk-text-color-light);
    --zk-splitter-button-text-color: rgba(255, 255, 255, 0.24);
    --zk-splitter-button-text-hover-color: var(--zk-text-color-lighter);
}
```

## Garden Salad

```css
:root {
    --zk-text-color-active: #F58700;
    --zk-color-primary: #F58700;
    --zk-color-primary-dark: #D97800;
    --zk-color-primary-light: #FF9F2B;
    --zk-color-primary-lighter: #EBF5D2;
    --zk-color-accent: #FFD900;
    --zk-color-accent3: #39570C;
    --zk-color-background-subtle: #6E901E;
    --zk-container-header-color: #FFFFFF;
    --zk-container-button-color: #FFFFFF;
    --zk-container-button-hover-color: rgba(255, 255, 255, 0.9);
    --zk-mesh-title-background-color: #D0320E;
    --zk-mesh-title-hover-background-color: #F04C27;
    --zk-mesh-title-active-background-color: #A6270B;
    --zk-mesh-title-border-color: #A6270B;
    --zk-splitter-button-text-color: rgba(255, 255, 255, 0.24);
    --zk-splitter-button-text-hover-color: var(--zk-text-color-lighter);
}
```

## Zen

This is a dark theme. Its slider ticks and loading indicator use the light IceBlue images unless you also load the dark image stylesheet; see [Dark Images for Dark Themes](#dark-images-for-dark-themes).

```css
:root {
    --zk-text-color-default: rgba(255, 255, 255, 0.9);
    --zk-text-color-light: rgba(255, 255, 255, 0.68);
    --zk-text-color-lighter: rgba(255, 255, 255, 0.24);
    --zk-text-color-active: #FFB529;
    --zk-color-primary: #FFB529;
    --zk-color-primary-dark: #EC9A00;
    --zk-color-primary-light: #FFC353;
    --zk-color-primary-lighter: #8096A6;
    --zk-color-accent: #33A6FF;
    --zk-color-accent3: #D9F3FF;
    --zk-color-background-subtle: #3C5568;
    --zk-color-background-base: #223C50;
    --zk-color-grey-dark: #6D7E8B;
    --zk-color-grey-light: #42596A;
    --zk-color-grey-lighter: #334B5D;
    --zk-input-background-color: #182E3F;
    --zk-mask-background-color: #151515;
    --zk-mesh-outer-background-color: #151515;
    --zk-popup-background-color: #3C5568;
    --zk-tooltip-color: #000000;
    --zk-notification-info-background-color: #34373B;
    --zk-notification-warning-background-color: #34373B;
    --zk-notification-error-background-color: #34373B;
    --zk-avatar-color: var(--zk-text-color-default);
}
```

## Mysterious Green

This is a dark theme. Its slider ticks and loading indicator use the light IceBlue images unless you also load the dark image stylesheet; see [Dark Images for Dark Themes](#dark-images-for-dark-themes).

```css
:root {
    --zk-text-color-default: rgba(255, 255, 255, 0.9);
    --zk-text-color-light: rgba(255, 255, 255, 0.68);
    --zk-text-color-lighter: rgba(255, 255, 255, 0.24);
    --zk-text-color-active: #96BFB6;
    --zk-color-primary: #96BFB6;
    --zk-color-primary-dark: #6BA598;
    --zk-color-primary-light: #ABCBC4;
    --zk-color-primary-lighter: #4C635E;
    --zk-color-accent: #F0EAD2;
    --zk-color-accent3: #EEF9F2;
    --zk-color-background-subtle: #263643;
    --zk-color-background-base: #0A1A27;
    --zk-color-grey-dark: #5D6870;
    --zk-color-grey-light: #2E3C47;
    --zk-color-grey-lighter: #1D2B37;
    --zk-input-background-color: #02070A;
    --zk-mask-background-color: #151515;
    --zk-mesh-outer-background-color: #151515;
    --zk-popup-background-color: #263643;
    --zk-tooltip-color: #000000;
    --zk-notification-info-background-color: #34373B;
    --zk-notification-warning-background-color: #34373B;
    --zk-notification-error-background-color: #34373B;
}
```

## Cardinal

This is a dark theme. Its slider ticks and loading indicator use the light IceBlue images unless you also load the dark image stylesheet; see [Dark Images for Dark Themes](#dark-images-for-dark-themes).

```css
:root {
    --zk-text-color-default: rgba(255, 255, 255, 0.9);
    --zk-text-color-light: rgba(255, 255, 255, 0.68);
    --zk-text-color-lighter: rgba(255, 255, 255, 0.24);
    --zk-text-color-active: #CE1E3E;
    --zk-color-primary: #CE1E3E;
    --zk-color-primary-dark: #A41831;
    --zk-color-primary-light: #E33F5D;
    --zk-color-primary-lighter: #59192A;
    --zk-color-accent: #B993C4;
    --zk-color-accent3: #FFF2F4;
    --zk-color-background-subtle: #40223E;
    --zk-color-background-base: #261425;
    --zk-color-grey-dark: #816D7F;
    --zk-color-grey-light: #463745;
    --zk-color-grey-lighter: #372636;
    --zk-input-background-color: #080308;
    --zk-mask-background-color: #151515;
    --zk-mesh-outer-background-color: #151515;
    --zk-popup-background-color: #40223E;
    --zk-tooltip-color: #000000;
    --zk-notification-info-background-color: #34373B;
    --zk-notification-warning-background-color: #34373B;
    --zk-notification-error-background-color: #34373B;
}
```

## Space Black

This is a dark theme. Its slider ticks and loading indicator use the light IceBlue images unless you also load the dark image stylesheet; see [Dark Images for Dark Themes](#dark-images-for-dark-themes).

```css
:root {
    --zk-text-color-default: rgba(255, 255, 255, 0.9);
    --zk-text-color-light: rgba(255, 255, 255, 0.68);
    --zk-text-color-lighter: rgba(255, 255, 255, 0.24);
    --zk-text-color-active: #9CA0A1;
    --zk-color-primary: #9CA0A1;
    --zk-color-primary-dark: #7B8082;
    --zk-color-primary-light: #AFB3B3;
    --zk-color-primary-lighter: #52585A;
    --zk-color-accent: #51CBF4;
    --zk-color-accent3: #FFFFFF;
    --zk-color-background-subtle: #636566;
    --zk-color-background-base: #2B2B2B;
    --zk-color-grey-dark: #767676;
    --zk-color-grey-light: #4E4E4E;
    --zk-color-grey-lighter: #404040;
    --zk-input-background-color: #191919;
    --zk-mask-background-color: #151515;
    --zk-mesh-outer-background-color: #151515;
    --zk-popup-background-color: #6E7476;
    --zk-tooltip-color: #000000;
    --zk-notification-info-background-color: #34373B;
    --zk-notification-warning-background-color: #34373B;
    --zk-notification-error-background-color: #34373B;
}
```

## Office

```css
:root {
    --zk-text-color-active: #0078D7;
    --zk-color-primary: #0078D7;
    --zk-color-primary-dark: #0060AC;
    --zk-color-primary-light: #1396FE;
    --zk-color-primary-lighter: #DEECF9;
    --zk-color-accent: #23A5FF;
    --zk-color-accent3: #F4F4F4;
    --zk-color-background-subtle: #E1E1E1;
    --zk-container-header-color: var(--zk-color-primary-dark);
    --zk-container-button-color: var(--zk-color-primary-dark);
    --zk-container-button-hover-color: var(--zk-color-primary);
    --zk-tooltip-color: rgba(0, 0, 0, 0.57);
    --zk-tabbox-tabs-background-color: var(--zk-color-primary);
    --zk-tabbox-tab-separator-border-color: transparent;
    --zk-tabbox-tab-color: #FFFFFF;
    --zk-tabbox-tab-button-color: #FFFFFF;
    --zk-tabbox-scroll-icon-color: #FFFFFF;
    --zk-tabbox-tab-background-color: var(--zk-color-primary);
    --zk-tabbox-tab-hover-background-color: var(--zk-color-primary-light);
    --zk-tabbox-selected-border-radius: 4px;
    --zk-tabbox-selected-hover-background-color: #FFFFFF;
    --zk-tabbox-selected-color: var(--zk-color-primary);
    --zk-tabbox-selected-border-color: transparent;
    --zk-tabbox-selected-background-color: #FFFFFF;
    --zk-tabbox-tab-hover-color: rgba(255, 255, 255, 0.9);
    --zk-tabbox-tab-button-hover-color: rgba(255, 255, 255, 0.9);
    --zk-tabbox-scroll-icon-hover-color: rgba(255, 255, 255, 0.9);
    --zk-mesh-title-border-color: #FFFFFF;
    --zk-mesh-group-open-color: rgba(0, 0, 0, 0.57);
    --zk-mesh-group-open-background-color: #F4F4F4;
    --zk-mesh-group-open-border: 1px solid var(--zk-mesh-group-border-color);
    --zk-menu-item-color: #FFFFFF;
    --zk-menu-item-background-color: var(--zk-color-primary);
    --zk-menu-item-active-color: var(--zk-text-color-light);
    --zk-menu-item-active-background-color: #FFFFFF;
    --zk-menu-background-color: var(--zk-color-primary);
    --zk-menu-scrollable-icon-color: rgba(255, 255, 255, 0.68);
    --zk-menu-scrollable-icon-hover-color: rgba(255, 255, 255, 0.90);
    --zk-nav-color: #FFFFFF;
    --zk-nav-hover-color: rgba(255, 255, 255, 0.9);
    --zk-nav-selected-background-color: #FFFFFF;
    --zk-nav-background-color: var(--zk-color-primary);
}
```

## Material

```css
:root {
    --zk-primary2: #3F51B5;
    --zk-primary-dark2: #283593;
    --zk-primary-light2: #8C9EFF;
    --zk-text-color-active: #FF4081;
    --zk-color-primary: #FF4081;
    --zk-color-primary-dark: #F50057;
    --zk-color-primary-light: #FF80AB;
    --zk-color-primary-lighter: #E1E1E1;
    --zk-color-accent: var(--zk-primary-light2);
    --zk-color-accent3: #F4F4F4;
    --zk-color-background-subtle: var(--zk-primary-dark2);
    --zk-container-header-color: #FFFFFF;
    --zk-container-button-color: #FFFFFF;
    --zk-container-button-hover-color: rgba(255, 255, 255, 0.9);
    --zk-tooltip-color: rgba(0, 0, 0, 0.57);
    --zk-tabbox-tabs-background-color: var(--zk-primary-light2);
    --zk-tabbox-tab-color: #FFFFFF;
    --zk-tabbox-tab-hover-color: rgba(255, 255, 255, 0.9);
    --zk-tabbox-tab-button-color: #FFFFFF;
    --zk-tabbox-tab-button-hover-color: #FFFFFF;
    --zk-tabbox-scroll-icon-color: #FFFFFF;
    --zk-tabbox-scroll-icon-hover-color: rgba(255, 255, 255, 0.9);
    --zk-tabbox-selected-border-color: #FF4081;
    --zk-tabbox-tab-background-color: var(--zk-primary-light2);
    --zk-tabbox-selected-background-color: var(--zk-primary-light2);
    --zk-tabbox-tab-hover-background-color: var(--zk-primary-light2);
    --zk-tabbox-selected-hover-background-color: var(--zk-primary-light2);
    --zk-tabbox-selected-color: #FFFFFF;
    --zk-mesh-title-background-color: var(--zk-primary2);
    --zk-mesh-title-hover-background-color: var(--zk-primary-light2);
    --zk-mesh-title-active-background-color: var(--zk-primary-dark2);
    --zk-mesh-title-border-color: var(--zk-primary-dark2);
    --zk-mesh-group-open-color: rgba(0, 0, 0, 0.9);
    --zk-mesh-group-open-border: 1px solid var(--zk-mesh-group-border-color);
    --zk-mesh-group-footer-open-color: rgba(0, 0, 0, 0.57);
    --zk-menu-item-color: #FFFFFF;
    --zk-menu-item-hover-color: #FFFFFF;
    --zk-menu-item-background-color: var(--zk-primary2);
    --zk-menu-item-hover-background-color: var(--zk-primary-light2);
    --zk-menu-item-active-background-color: var(--zk-primary-dark2);
    --zk-menu-background-color: var(--zk-primary2);
    --zk-menu-scrollable-icon-color: rgba(255, 255, 255, 0.68);
    --zk-menu-scrollable-icon-hover-color: rgba(255, 255, 255, 0.9);
    --zk-nav-color: #FFFFFF;
    --zk-nav-hover-color: rgba(255, 255, 255, 0.9);
    --zk-nav-background-color: var(--zk-primary2);
    --zk-nav-selected-background-color: transparent;
    --zk-borderlayout-collapsed-icon-color: rgba(255, 255, 255, 0.68);
    --zk-borderlayout-collapsed-icon-hover-color: var(--zk-text-color-light);
    --zk-splitter-button-text-color: rgba(255, 255, 255, 0.24);
    --zk-splitter-button-text-hover-color: var(--zk-text-color-lighter);
}
```
