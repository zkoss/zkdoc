---
author: hawk
date: 2027-01-18
# Unlisted preview: a page, not a post, so it stays out of the Small Talk list and the
# previous/next links. When ZK 11.0.0 is released, move this file to
# _posts/2027-01-18-new_features_of_zk_11_0_0.md, replace the lines from permalink to
# sidebar with "redirect_from: /small-talk/preview/new_features_of_zk_11_0_0", and delete
# this comment.
permalink: /small-talk/preview/new_features_of_zk_11_0_0
search: false
sitemap: false
noindex: true
sidebar:
  nav: "small_talk"
version: 11.0.0
category: small-talk
title: "New Features of ZK 11.0.0"
description: "ZK 11 brings the Marble theme with a dark color scheme, modern UI components, responsive Grid and Listbox layouts, WCAG 2.2 AA updates, stronger CSP support, SBOMs, and the ZK Theme Pack."
---

**Modern. Responsive. Secure.**

ZK 11 is now available. It introduces the Marble theme, now with a dark color scheme, along with new UI components, responsive Grid and Listbox layouts, updated accessibility support for WCAG 2.2 AA, stronger CSP support, and a Software Bill of Materials (SBOM) for dependency reviews. The ZK Theme Pack, which provides ready-made palettes, is now included in ZK Enterprise Edition (EE) for all EE customers.

<a class="btn btn--primary" href="https://www.zkoss.org/zkdemo11/" target="_blank" rel="noopener">Explore the Demo</a>
<a class="btn btn--inverse" href="https://www.zkoss.org/product/zk/releasenote/11.0.0" target="_blank" rel="noopener">View Release Notes</a>
<a class="btn btn--inverse" href="https://www.zkoss.org/download/zk" target="_blank" rel="noopener">Download ZK 11</a>

## Marble Theme: A Material Design 3 Look by Default
{: #marble-theme}

{% include edition-availability.html edition="ce" %}

Marble, the new default theme, gives ZK applications a Material Design 3 look. Set a primary brand color to update related component colors, choose comfortable or compact spacing, and use component-level CSS variables for targeted changes. Built-in utilities let you set margins, padding, gaps, colors, and flex or grid layouts directly in ZUL, reducing one-off CSS rules. Applications that need the previous look can keep the IceBlue theme. See [Marble customization and utility examples](/zk_dev_ref/theming_and_styling/marble_theme).

![A ZK inventory screen using Marble, alongside default blue, slate, and copper dashboard color examples.]({{site.baseurl}}/assets/images/small-talk/zk11-beta/marble_theme.png)

*Marble applied to an inventory interface, with default blue, slate, and copper color examples.*

## Dark Theme

{% include edition-availability.html edition="ce" %}

Marble has a light and a dark color scheme. Light stays the default. To use the dark scheme, set the `org.zkoss.theme.marble.colorScheme` library property in `zk.xml` to `dark`, or to `auto` to follow the operating system's preference:

```xml
<library-property>
    <name>org.zkoss.theme.marble.colorScheme</name>
    <value>auto</value>
</library-property>
```

The scheme is applied when the page is rendered, so the first paint already uses the chosen colors. To let users switch schemes at runtime, call `MarbleColorScheme.apply()` in an event listener or an MVVM command. ZK stores the choice in a cookie, so it survives a page reload:

```java
import org.zkoss.zul.theme.MarbleColorScheme;

MarbleColorScheme.apply(MarbleColorScheme.Scheme.DARK);
```

To fix the scheme of a single page, add `<?root-attributes data-color-scheme="dark"?>` to it. The dark scheme requires Chrome or Edge 123+, Safari 18+, or Firefox 128+; older browsers can show incorrect colors.

![The same order screen in Marble's light and dark color schemes, side by side.]({{site.baseurl}}/assets/images/small-talk/zk11/dark_theme.png)

*The same screen in Marble's light and dark color schemes.*

See [Dark Color Scheme](/zk_dev_ref/theming_and_styling/marble_theme#dark-color-scheme) for the precedence rules and the Java API.

The ZK Theme Pack also has six dark palettes. They are IceBlue-based themes with their own colors, not a Marble scheme; see [Theme Pack](#theme-pack).

## Theme Pack: Included in ZK EE for All EE Customers
{: #theme-pack}

{% include edition-availability.html edition="ee" %}

The ZK Theme Pack is now built into ZK EE, so every EE customer can use its ready-made palettes without a separate Theme Pack jar. You choose a palette by name and do not need to write color overrides. Each Theme Pack theme is an IceBlue theme with its own palette. Add the IceBlue dependency of the same ZK version to your project:

```xml
<dependency>
    <groupId>org.zkoss.theme</groupId>
    <artifactId>iceblue</artifactId>
    <version>${zk.version}</version>
</dependency>
```

Then select a palette in `zk.xml`:

```xml
<library-property>
    <name>org.zkoss.theme.preferred</name>
    <value>ruby</value>
</library-property>
```

Theme names are lowercase without spaces, for example `deepsea` for Deep Sea. The available palettes are:

- **Light:** Poppy, Marigold, Olive, Aurora, and Lavender
- **Dark:** Ruby, Amber, Emerald, Aquamarine, Montana, and Violet
- **Mix-and-match:** Cheese and Wine, Winter Spring, Blueberry and Raspberry, Macaron, Deep Sea, Garden Salad, Zen, Mysterious Green, Cardinal, Space Black, Office, and Material
- **Accessibility:** WCAG Blue (`wcag`), WCAG Navy (`wcag_navy`), and WCAG Purple (`wcag_purple`). For WCAG compliance, also add the za11y module.

Append `_c` to a name, for example `ruby_c`, to get the compact variant. It keeps the palette and uses smaller fonts, padding, and margins. Compact variants need the `iceblue_c` artifact instead of `iceblue`.

If the required IceBlue jar is missing, ZK logs a warning and falls back to the default theme.

![The same order screen in four Theme Pack themes: Olive, Ruby, Deep Sea, and WCAG Navy.]({{site.baseurl}}/assets/images/small-talk/zk11/theme_pack.png)

*The same screen in Olive, Ruby, Deep Sea, and WCAG Navy.*

## Modern UI Components

{% include edition-availability.html edition="ce" %}

[Avatar](/zk_component_ref/avatar) and [Avatargroup](/zk_component_ref/avatargroup) show team members or approvers; [Badge](/zk_component_ref/badge) highlights notifications; and [Chip](/zk_component_ref/chip) displays status or removable filters. [Breadcrumb](/zk_component_ref/breadcrumb) handles hierarchical navigation, [Confirmpopup](/zk_component_ref/confirmpopup) asks for confirmation beside an action, and [Carousel](/zk_component_ref/carousel) presents announcements or guided steps. All seven are included in Community Edition and work with standard ZUL, Java, and MVVM bindings. [Explore the new components and examples](/small-talk/2026/11/17/zk_11_sneak_peek_avatars_badges_and_more_for_modern_uis).

![Avatar, Avatargroup, Badge, Chip, Breadcrumb, Confirmpopup, and Carousel examples arranged in a two-column showcase.]({{site.baseurl}}/assets/images/small-talk/zk11/modern_components.png)

## Responsive Grid and Listbox

{% include edition-availability.html edition="ee" %}

Grid and Listbox can change table rows into labeled cards when their container becomes narrow, whether on a phone or inside a dashboard panel. Configure breakpoints, the number of cards per row, and which fields appear in the stacked view. Existing models, renderers, selection, paging, and MVVM bindings continue to work. [See responsive layouts in action](/small-talk/2026/10/24/zk_11_sneak_peek_responsive_grids_and_listboxes_for_mobile_friendly_data_views).

![The same Grid displayed as a table in a wide container and as labeled cards in a narrow container.]({{site.baseurl}}/assets/images/small-talk/zk11/responsive_grid.png)

*One Grid shown as a wide table and as cards in a narrow container.*

## Daterangebox for Start and End Dates

{% include edition-availability.html edition="ee" %}

Daterangebox selects and edits a complete date range in one control, reducing the work of coordinating two date inputs. It supports multiple calendar panels, calendar-day duration limits, optional endpoints, and time selection. Bind a `DateRange` or the corresponding Java Time range type, or bind the endpoints separately. [See date-range configuration and binding examples](/small-talk/2026/11/01/zk_11_sneak_peek_easier_date_range_selection_with_daterangebox).

![Daterangebox showing the input fields and complete February and March calendars, with February 15–19 selected.]({{site.baseurl}}/assets/images/small-talk/zk11/daterangebox.png){: width="604"}

*The date-range input and its complete two-month popup, with the selected period highlighted.*

## Codeeditor for Structured Text

{% include edition-availability.html edition="ce" %}

Codeeditor adds syntax highlighting and line numbers to applications for editing configuration files, SQL, JSON, templates, and source code. It supports light and dark color schemes and integrates with application logic through standard ZK value binding and input events. [See Codeeditor examples](/small-talk/2026/11/23/zk_11_sneak_peek_syntax_highlighting_with_the_new_codeeditor).

![Codeeditor displaying JavaScript in a dark color scheme and Markdown in a light color scheme.]({{site.baseurl}}/assets/images/small-talk/zk11-beta/codeeditor.png)

*Codeeditor showing JavaScript in a dark color scheme and Markdown in a light color scheme.*

See the [Codeeditor component reference](/zk_component_ref/codeeditor) for configuration details and usage examples.

## Accessibility Updates for WCAG 2.2 AA

{% include edition-availability.html edition="ee" %}

The za11y module updates ZK's accessibility support for WCAG 2.2 Level AA. Validation messages keep focused fields visible, PortalLayout panels can be moved without dragging, and selected compact controls have larger activation areas or safer spacing. Keyboard navigation, tooltip dismissal, and status announcements also improve. za11y is a separate module available with Enterprise Edition; application teams still need to review their labels, content, styling, and complete workflows. Read about [ZK accessibility support](/zk_dev_ref/accessibility/accessibility) and [PortalLayout's non-dragging alternative](/zk_component_ref/portallayout#accessibility).

![PortalLayout with Todo and Done columns, demonstrating panels that can be moved without dragging.]({{site.baseurl}}/assets/images/small-talk/zk11-beta/accessibility.png)

*PortalLayout panels can be rearranged through a destination and position menu.*

[See more examples of the WCAG 2.2 AA updates](/small-talk/2026/11/29/zk_11_sneak_peek_enhanced_accessibility_for_wcag_2_2_aa).

## Improved CSP Support

{% include edition-availability.html edition="ce" %}

ZK 11 builds on the CSP configuration introduced in ZK 10.3. In strict-dynamic mode, the generated `script-src` omits `unsafe-inline` unless a custom policy includes it. ZK-generated scripts receive the response nonce automatically, and application-owned scripts can use `cspNonce`. The default policy still includes `unsafe-eval`, because ZK's client code needs `eval()`, and inline styles still require `unsafe-inline` in `style-src`. Start in report-only mode to check application compatibility. [See CSP configuration and nonce handling](/small-talk/2026/11/10/zk_11_sneak_peek_better_csp_support_for_secure_apps).

![A request receives a response nonce that connects authorized scripts with the browser's CSP enforcement.]({{site.baseurl}}/assets/images/small-talk/zk11-beta/csp_nonce_flow.png)

*A response nonce connects the CSP header with authorized scripts.*

## Software Bill of Materials

{% include edition-availability.html edition="ce" %}

ZK 11 provides a CycloneDX JSON Software Bill of Materials (SBOM) for dependency and license reviews. Each binary archive includes it at `doc/sbom.cdx.json`. See [Software Bill of Materials](/zk_installation_guide/software_bill_of_materials) for how to obtain and use it.

## Additional Enhancements

<ul>
  <li>{% include edition-availability.html edition="ce" inline=true %} <strong>Smooth Frozen scrolling</strong>, previously an EE feature, is now available in all editions. It keeps contextual columns visible while navigating wide Grids. <a href="/zk_component_ref/frozen">Frozen reference</a>.</li>
  <li>{% include edition-availability.html edition="pe" inline=true %} <strong>Skeleton loading</strong> shows <code>rect</code>, <code>circle</code>, or <code>text</code> placeholders while component data is being prepared. Clear the <code>skeleton</code> property when content is ready. <a href="/zk_component_ref/htmlbasedcomponent#skeleton">Skeleton reference</a>.</li>
  <li>{% include edition-availability.html edition="ce" inline=true %} <strong>Borderlayout keyboard shortcuts</strong> use <code>ctrlKeys</code> and <code>onCtrlKey</code> to handle key combinations directly on the layout. <a href="/zk_component_ref/borderlayout">Borderlayout reference</a>.</li>
  <li>{% include edition-availability.html edition="ee" inline=true %} <strong>Chosenbox</strong> now supports contains-based filtering, allowing users to find options by matching text anywhere in their labels. Applications using <code>ListSubModel</code> can implement the corresponding filtering logic. <a href="/zk_component_ref/chosenbox#contains-filtering">Chosenbox reference</a>.</li>
  <li>{% include edition-availability.html edition="ce" inline=true %} The new <strong><code>stubonlyDescendants</code></strong> property selects eligible descendants by ZUL component name, reducing retained server-side state for static content. <a href="/zk_dev_ref/performance_tips/specify_stubonly_for_client_only_components#selecting-descendants-by-component-name">Stubonly reference</a>.</li>
  <li>{% include edition-availability.html edition="ce" inline=true %} <strong>Classpath label-resource locations</strong> support the <code>~./</code> prefix for label bundles packaged under <code>/web</code> in an addon or application JAR. <a href="/zk_config_ref/the_label_location_element#classpath-label-resources">Label-location reference</a>.</li>
  <li>{% include edition-availability.html edition="ce" inline=true %} <strong>Root HTML language</strong> is resolved automatically from the locale and can be overridden with <code>root-attributes</code>. CSP configuration elements are also declared in <code>zk.xsd</code>. <a href="/zuml_ref/processing_instructions/root_attributes#automatic-html-language">HTML language reference</a> and <a href="/zk_config_ref/the_csp-enabled_element">CSP configuration reference</a>.</li>
</ul>

## Before Upgrading

ZK 11 requires Java 17 or later, but upgrading the JDK does not by itself require migrating from `javax.servlet` to `jakarta.servlet`. Marble becomes the default theme, so review custom styling and choose whether to adopt Marble or keep IceBlue. Custom themes also need a review of theme-source imports and renamed CSS variables. If you used the Theme Pack or WCAG themes, remove the `org.zkoss.themepack` jars and add the IceBlue dependency shown above. Test a representative application before rollout. Review the [ZK 11 upgrade guidance](/zk_dev_ref/upgrade_tips/version_upgrade#breaking-changes-in-zk-110) and the [CSS variable migration guide](/zk_style_customization_guide/migration_guides/css_variables_10_3_to_11).

## Summary

ZK 11 brings a modern default theme with a dark color scheme, new UI components, responsive data views, accessibility updates, and stronger security and dependency-review support to the familiar server-side Java programming model.

## Try ZK 11

Download ZK 11 and try the features on a representative form, dashboard, or data view. Keep all ZK dependencies on the same version.

- [Download ZK](https://www.zkoss.org/download/zk){:target="_blank"}
- [Maven setup](/zk_installation_guide/maven_setup)
- [ZK 11.0.0 release notes](https://www.zkoss.org/product/zk/releasenote/11.0.0){:target="_blank"}
